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
  const { speed, cores, physicalCores, manufacturer, brand } = cpu ?? {}
  if (currentLoad == null || currentLoad == undefined) return false
  const modelName = (brand || "")
    .replace(/\(R\)|\(TM\)/gi, "")
    .replace(/\s+CPU\s+@\s+[\d.]+\s*GHz.*$/i, "")
    .replace(/\s+\d+-Core\s+Processor$/i, "")
    .replace(/\s+Processor$/i, "")
    .trim()
  const vendor = typeof manufacturer === "string" ? manufacturer.trim() : ""
  const modelWithoutVendor = vendor && modelName.toLowerCase().startsWith(vendor.toLowerCase())
    ? modelName.slice(vendor.length).trim()
    : modelName
  const model = [ vendor, modelWithoutVendor ].filter(Boolean).join(" ")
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
      { title: "处理器型号", value: model || false, icon: "cpu-model.svg" },
      {
        title: "核心 / 线程 / 频率",
        value: coreDetails,
        icon: "cpu-core.svg"
      }
    ]
  }
}
