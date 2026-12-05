import fs from "fs"
import si from "systeminformation"

const networkOptions = [ { label: "自动（系统默认网卡）", value: "" } ]
try {
  for (const { iface, ip4, ip6 } of await si.networkInterfaces()) {
    const ip = ip4 || ip6
    networkOptions.push({ label: ip ? `${iface} (${ip})` : iface, value: iface })
  }
} catch (err) {
  logger.warn("[椰奶状态] 无法列出监控网卡", err)
}

export default [
  {
    component: "SOFT_GROUP_BEGIN",
    label: "状态配置"
  },
  {
    field: "state.defaultState",
    label: "默认状态",
    bottomHelpMessage: "将椰奶状态作为Yunzai默认状态",
    component: "Switch"
  },
  {
    field: "state.noPro",
    label: "禁用pro状态",
    bottomHelpMessage: "关闭椰奶状态Pro",
    component: "Switch"
  },
  {
    field: "state.avatarDownloader",
    label: "启用头像预加载",
    bottomHelpMessage: "开启后使用内置下载器获取Bot头像，可配置代理使用",
    component: "Switch"
  },
  {
    field: "state.showFastFetch",
    label: "fastFetch显示模式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "pro显示", value: "pro" },
        { label: "默认显示", value: "default" }
      ]
    }
  },
  {
    field: "state.showRedisInfo",
    label: "redis信息显示模式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "pro显示", value: "pro" }
      ]
    }
  },
  {
    field: "state.hideIdleDiskIo",
    label: "隐藏空闲磁盘速率",
    bottomHelpMessage: "读写速率均为0的磁盘不显示在状态图片中",
    component: "Switch"
  },
  {
    field: "state.systemResources",
    label: "显示的系统资源",
    bottomHelpMessage: "注意如果gpu获取不到将不会显示",
    component: "Select",
    componentProps: {
      allowClear: true,
      mode: "tags",
      options: [
        { value: "CPU" },
        { value: "RAM" },
        { value: "GPU" },
        { value: "SWAP" },
        { value: "Node" }
      ]
    }
  },
  {
    component: "Divider",
    label: "网络测试配置"
  },
  {
    field: "state.psTestSites.show",
    label: "显示模式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "pro显示", value: "pro" }
      ]
    }
  },
  {
    field: "state.psTestSites.timeout",
    label: "超时时间",
    bottomHelpMessage: "单位：ms(毫秒)",
    component: "InputNumber"
  },
  {
    field: "state.psTestSites.list",
    label: "网络测试列表",
    bottomHelpMessage: "",
    component: "GSubForm",
    componentProps: {
      multiple: true,
      schemas: [
        {
          field: "name",
          label: "名称",
          bottomHelpMessage: "",
          component: "Input",
          required: true
        },
        {
          field: "url",
          label: "测试的链接",
          bottomHelpMessage: "",
          component: "Input",
          required: true
        },
        {
          field: "useProxy",
          label: "是否使用代理",
          bottomHelpMessage: "",
          component: "Switch"
        }
      ]
    }
  },
  {
    component: "Divider",
    label: "监控配置"
  },
  {
    field: "state.monitor.open",
    label: "开启监控任务",
    bottomHelpMessage: "网络 CPU RAM DiskIO",
    component: "Switch"
  },
  {
    field: "state.monitor.networkInterface",
    label: "监控网卡",
    bottomHelpMessage: "选择实际走流量的网卡，修改后重启生效。网卡不存在时使用系统默认网卡。",
    component: "Select",
    componentProps: { options: networkOptions }
  },
  {
    field: "state.monitor.getDataInterval",
    label: "获取数据间隔",
    bottomHelpMessage: "间隔多久获取一次数据 时间越短越精确 单位毫秒",
    component: "InputNumber"
  },
  {
    field: "state.monitor.saveDataNumber",
    label: "存储数据最大数",
    bottomHelpMessage: "当数据量超出此值时会将最旧的数据删除",
    component: "InputNumber"
  },
  {
    field: "state.monitor.statusPowerShellStart",
    label: "PowerShellStart",
    bottomHelpMessage: "如果win出现内存异常的情况可将此配置项开启，如果打开后报错请将监控任务关闭",
    component: "Switch"
  },
  {
    field: "state.monitor.openRedisSaveData",
    label: "redis存储监控数据",
    bottomHelpMessage: "使用redis存储监控数据 重启后数据会保留",
    component: "Switch"
  },
  {
    component: "Divider",
    label: "进程负载配置"
  },
  {
    field: "state.processLoad.show",
    label: "显示模式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "pro显示", value: "pro" },
        { label: "始终显示", value: true },
        { label: "不显示", value: false }
      ]
    }
  },
  {
    field: "state.processLoad.list",
    label: "自定义显示进程",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      showPrompt: true,
      promptProps: {
        content: "请输入进程名 支持$开头支持js：",
        placeholder: "请输入进程名",
        okText: "添加进程",
        rules: [ { required: true, message: "进程名得填上才行哦~" } ]
      }
    }
  },
  {
    field: "state.processLoad.filterList",
    label: "过滤的进程",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true,
      showPrompt: true,
      promptProps: {
        content: "请输入过滤进程名：",
        placeholder: "请输入过滤进程名",
        okText: "添加过滤进程",
        rules: [ { required: true, message: "进程名得填上才行哦~" } ]
      }
    }
  },
  {
    field: "state.processLoad.showCmd",
    label: "显示进程命令",
    component: "Switch"
  },
  {
    field: "state.processLoad.showMax.show",
    label: "显示最大占用进程",
    bottomHelpMessage: "是否使用redis存储监控数据 重启后数据会保留",
    component: "Switch"
  },
  {
    field: "state.processLoad.showMax.showNum",
    label: "显示最大占用进程数量",
    component: "InputNumber"
  },
  {
    field: "state.processLoad.showMax.order",
    label: "最大占用排序方式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "以cpu占用进行排序显示", value: "cpu" },
        { label: "以mem占用进行排序显示", value: "mem" },
        { label: "cpu占用和mem占用最多的各显示一半", value: "cpu_mem" }
      ]
    }
  },
  {
    component: "Divider",
    label: "图表配置"
  },
  {
    field: "state.chartsCfg.show",
    label: "显示模式",
    component: "RadioGroup",
    required: true,
    componentProps: {
      options: [
        { label: "始终显示", value: true },
        { label: "不显示", value: false },
        { label: "pro显示", value: "pro" }
      ]
    }
  },
  {
    field: "state.chartsCfg.titleColor",
    label: "标题颜色",
    component: "GColorPicker"
  },
  {
    field: "state.chartsCfg.titleText",
    label: "标题文字",
    component: "Input"
  },
  {
    field: "state.chartsCfg.color",
    label: "调色盘",
    bottomHelpMessage: "用于控制折线颜色",
    component: "GTags",
    componentProps: {
      allowAdd: true,
      allowDel: true
    }
  },
  {
    component: "Divider",
    label: "样式配置"
  },
  {
    field: "state.style.startColumn",
    label: "多列布局",
    bottomHelpMessage: "账号数过多时自动切换2.3.4列布局",
    component: "Switch"
  },
  {
    field: "state.style.backdrop",
    label: "远程图片Api",
    component: "Input"
  },
  {
    field: "state.style.backdropDefault",
    label: "本地背景图",
    bottomHelpMessage: "当api请求失败时使用的默认背景图，请放置在yenai-plguin/resources/state/img/bg目录下",
    component: "Select",
    componentProps: {
      options: [
        { label: "随机", value: "random" },
        ...getBackdropDirectory()
      ]
    }
  },
  {
    field: "state.style.progressBarColor.high",
    label: "进度条严重颜色",
    component: "GColorPicker"
  },
  {
    field: "state.style.progressBarColor.medium",
    label: "进度条中等颜色",
    component: "GColorPicker"
  },
  {
    field: "state.style.progressBarColor.low",
    label: "进度条正常颜色",
    component: "GTags",
    bottomHelpMessage: "支持多种颜色 从低到高依次使用 不足从头取 当只有一种颜色时所有进度条都使用同一种颜色",
    componentProps: {
      allowAdd: true,
      allowDel: true
    }
  },
  {
    field: "state.style.redisInfoValColor",
    label: "redis值颜色",
    component: "GColorPicker"
  }
]
function getBackdropDirectory() {
  const Bg_Path = "./plugins/yenai-plugin/resources/state/img/bg"
  return fs.readdirSync(Bg_Path).map(i => ({ label: i, value: i }))
}
