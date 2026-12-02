import si from "systeminformation"
import { Log_Prefix } from "#yenai.components"

const cpuInfoPromise = si.cpu().catch(error => {
  logger.warn(`${Log_Prefix}[State] 获取CPU信息失败`, error)
  return null
})

export default async function getCpuInfo() {
  const [ cpu, load ] = await Promise.all([
    cpuInfoPromise,
    si.get({ currentLoad: "currentLoad" })
  ])
  const currentLoad = load.currentLoad?.currentLoad
  let { manufacturer, speed, cores, brand } = cpu ?? {}
  if (currentLoad == null || currentLoad == undefined) return false
  manufacturer = manufacturer?.split(" ")?.[0] ?? "unknown"
  return {
    percentage: currentLoad / 100,
    inner: Math.round(currentLoad) + "%",
    title: "CPU",
    info: [
      { title: "处理器型号", value: brand || false, icon: "cpu-model.svg" },
      {
        title: "核心与主频",
        value: `${manufacturer} ${cores}核 ${speed ? `${speed}GHz` : ""}`,
        icon: "cpu-core.svg"
      }
    ]
  }
}
