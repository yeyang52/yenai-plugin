import si from "systeminformation"
import { Config, Log_Prefix } from "../../components/index.js"
const CHART_DATA_KEY = "yenai:state:chartData"
const DEFAULT_INTERVAL = 60 * 1000
const DEFAULT_SAVE_DATA_NUMBER = 60
const NETWORK_INTERFACE_TTL = 5 * 60 * 1000
const FAILURE_LIMIT = 3
const RETRY_DELAY = 5 * 60 * 1000
const isMetric = value => Number.isFinite(value) && value >= 0

export default new class monitor {
  constructor() {
    this.network = null
    this.fsStats = null
    this.chartData = {
      network: {
        upload: [], // 上行
        download: [] // 下行
      },
      disksIO: {
        readSpeed: [], // 读
        writeSpeed: [] // 写
      },
      cpu: [], // cpu
      ram: [] // 内存
    }
    this.collectors = {
      cpuCurrentLoad: () => si.cpuCurrentLoad(),
      mem: () => si.mem(),
      fsStats: () => si.fsStats(),
      networkStats: () => this.networkInterface ? this.readSelectedNetwork() : si.networkStats()
    }
    this.health = new Map()

    this.config = Config.state.monitor
    this.networkInterface = this.config.networkInterface || ""
    this.networkMissing = false
    this.adapterExpiresAt = 0
    this.getDataInterval = Math.min(Math.max(Number(this.config.getDataInterval) || DEFAULT_INTERVAL, 500), 2147483647)
    this.saveDataNumber = Math.max(1, Math.trunc(Number(this.config.saveDataNumber) || DEFAULT_SAVE_DATA_NUMBER))
    this.init().catch(err => logger.error(`${Log_Prefix}[Monitor] 初始化失败`, err))
  }

  async init() {
    await this.getRedisChartData()
    if (!this.config?.open) return

    let busy = false
    const sample = async() => {
      // 慢查询跨过下一个采样点时直接跳过该轮，不排队补采。
      if (busy) return
      busy = true
      try {
        await this.sample()
      } catch (err) {
        logger.debug(`${Log_Prefix}[Monitor] 采样失败`, err)
      } finally {
        busy = false
      }
    }
    this.timer = setInterval(sample, this.getDataInterval)
    await sample()
  }

  async sample() {
    const now = Date.now()
    const results = await Promise.all(Object.entries(this.collectors).map(async([ key, collect ]) => {
      const state = this.health.get(key)
      if (state?.retryAt > now) return false
      let value
      try {
        value = await collect()
      } catch (err) {
        logger.debug(`${Log_Prefix}[Monitor] ${key} 采样失败`, err)
      }
      if (this.recordMetric(key, value, now)) {
        if (state?.retryAt) logger.info(`${Log_Prefix}[Monitor] ${key} 已恢复采样`)
        this.health.set(key, { failures: 0, retryAt: 0 })
        return true
      }
      // 速率依赖两次读数，首次返回 null 是正常预热，不计为失败。
      const warmingUp = !state && ((key === "fsStats" && value?.rx_sec === null && value.wx_sec === null) ||
        (key === "networkStats" && value?.[0]?.rx_sec === null && value[0].tx_sec === null))
      const failures = warmingUp ? 0 : (state?.failures ?? 0) + 1
      const retryAt = failures >= FAILURE_LIMIT ? now + RETRY_DELAY : 0
      if (failures === FAILURE_LIMIT) logger.warn(`${Log_Prefix}[Monitor] ${key} 连续 ${failures} 次无有效数据，5 分钟后重试`)
      this.health.set(key, { failures, retryAt })
      return false
    }))
    if (results.some(Boolean)) await this.setRedisChartData()
  }

  reportMissingNetwork(missing) {
    if (missing && !this.networkMissing) {
      logger.warn(`${Log_Prefix}[Monitor] 找不到监控网卡 ${this.networkInterface}，使用系统默认网卡`)
    }
    this.networkMissing = missing
  }

  async readSelectedNetwork() {
    try {
      if (Date.now() >= this.adapterExpiresAt) {
        const list = await si.networkInterfaces()
        const adapter = list.find(i => i.iface === this.networkInterface)
        this.reportMissingNetwork(!adapter)
        // Windows 采样库会清理名称中的空格和括号；MAC 同样可作为查询标识。
        this.adapterId = process.platform === "win32" && adapter?.mac && !/^00(:00){5}$/.test(adapter.mac) ? adapter.mac : adapter?.iface
        // 找不到网卡时缩短缓存时间，以便重新接入后尽快切回。
        this.adapterExpiresAt = Date.now() + (adapter ? NETWORK_INTERFACE_TTL : Math.min(this.getDataInterval, NETWORK_INTERFACE_TTL))
      }
      const stats = await si.networkStats(this.adapterId)
      // 无采样结果或接口名不符时重新枚举；零速率只表示网卡空闲。
      if (!stats.length || (this.adapterId && stats[0].iface !== this.networkInterface)) {
        this.adapterExpiresAt = 0
        return []
      }
      if (!isMetric(stats[0].rx_sec) || !isMetric(stats[0].tx_sec)) this.adapterExpiresAt = 0
      return stats
    } catch (err) {
      this.adapterExpiresAt = 0
      logger.debug(`${Log_Prefix}[Monitor] 网卡采样失败`, err)
      return []
    }
  }

  recordMetric(key, value, now) {
    const add = (chart, n) => this._addData(chart, [ now, n ])
    switch (key) {
      case "cpuCurrentLoad":
        if (!isMetric(value?.currentLoad) || value.currentLoad > 100) return false
        add(this.chartData.cpu, value.currentLoad)
        break
      case "mem":
        if (!isMetric(value?.active)) return false
        add(this.chartData.ram, value.active)
        break
      case "fsStats":
        this.fsStats = isMetric(value?.rx_sec) && isMetric(value.wx_sec) ? value : null
        if (!this.fsStats) return false
        add(this.chartData.disksIO.writeSpeed, value.wx_sec)
        add(this.chartData.disksIO.readSpeed, value.rx_sec)
        break
      case "networkStats":
        this.network = isMetric(value?.[0]?.tx_sec) && isMetric(value[0].rx_sec) ? value : null
        if (!this.network) return false
        add(this.chartData.network.upload, value[0].tx_sec)
        add(this.chartData.network.download, value[0].rx_sec)
        break
      default: return false
    }
    return true
  }

  async getRedisChartData() {
    if (!this.config.openRedisSaveData) return false
    try {
      const raw = await redis.get(CHART_DATA_KEY)
      if (!raw) return false
      const cached = JSON.parse(raw)
      const restore = series => Array.isArray(series)
        ? series.filter(p => Array.isArray(p) && p.length === 2 && isMetric(p[0]) && isMetric(p[1])).slice(-this.saveDataNumber)
        : []
      for (const [ key, series ] of Object.entries(this.chartData)) {
        if (Array.isArray(series)) this.chartData[key] = restore(cached?.[key])
        else for (const name of Object.keys(series)) series[name] = restore(cached?.[key]?.[name])
      }
      return true
    } catch (err) {
      logger.warn(`${Log_Prefix}[Monitor] 无法读取历史曲线，继续实时采样`, err)
      return false
    }
  }

  async setRedisChartData() {
    if (!this.config.openRedisSaveData) return false
    try {
      await redis.set(CHART_DATA_KEY, JSON.stringify(this.chartData), { EX: 60 * 60 * 12 })
    } catch (error) {
      logger.error(`${Log_Prefix}[Monitor] 存储监控信息出错，错误信息，如一直报错可进入配置文件将 ${logger.red("state.yaml > monitor.openRedisSaveData")} 设置为false即可消除报错`, error)
    }
  }

  /**
   * 向数组中添加数据，如果数组长度超过允许的最大值，则删除最早添加的数据
   * @param {Array} arr - 要添加数据的数组
   * @param {*} data - 要添加的新数据
   * @param {number} [maxLen] - 数组允许的最大长度，默认值为60
   * @returns {void}
   */
  _addData(arr, data, maxLen = this.saveDataNumber) {
    if (data === null || data === undefined) return
    // 如果数组长度超过允许的最大值，删除第一个元素
    if (arr.length >= maxLen) {
      arr.shift()
    }
    // 添加新数据
    arr.push(data)
  }
}()
