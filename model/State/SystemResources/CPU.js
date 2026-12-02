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
  const { speed, cores, physicalCores, brand } = cpu ?? {}
  if (currentLoad == null || currentLoad == undefined) return false
  const coreDetails = [
    Number.isFinite(physicalCores) && physicalCores > 0 ? `${physicalCores}核` : "",
    Number.isFinite(cores) && cores > 0 ? `${cores}线程` : "",
    Number.isFinite(speed) && speed > 0 ? `${speed}GHz` : ""
  ].filter(Boolean).join(" ")
  return {
    percentage: currentLoad / 100,
    inner: Math.round(currentLoad) + "%",
    title: "CPU",
    info: [
      { title: "处理器型号", value: brand || false, icon: "cpu-model.svg" },
      {
        title: "核心 / 线程 / 主频",
        value: coreDetails,
        icon: "cpu-core.svg"
      }
    ]
  }
}
