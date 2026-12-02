import si from "systeminformation"
import { Log_Prefix } from "#yenai.components"

let initialGraphicsPromise = si.graphics().catch(error => {
  logger.warn(`${Log_Prefix}[State] 初始化GPU信息失败`, error)
  return null
})
let hasGPU = null

/** 获取GPU占用 */
export default async function getGPU() {
  if (hasGPU === false) return false
  try {
    const pending = initialGraphicsPromise
    const result = pending ? await pending : await si.graphics()
    if (initialGraphicsPromise === pending) initialGraphicsPromise = null

    const controllers = result?.controllers
    const graphics = controllers?.find(item =>
      item.memoryUsed != null && item.memoryFree != null && item.utilizationGpu != null
    )
    if (!graphics) {
      hasGPU = false
      logger.warn(`${Log_Prefix}[State]状态GPU数据异常：\n`, controllers)
      return false
    }
    hasGPU = true
    let {
      model, temperatureGpu, utilizationGpu,
      memoryTotal, memoryUsed /* powerDraw */
    } = graphics
    temperatureGpu && (temperatureGpu = temperatureGpu + "℃")
    // powerDraw && (powerDraw = powerDraw + "W")
    const usedMemory = `${(memoryUsed / 1024).toFixed(2)} GB`
    const totalMemory = `${(memoryTotal / 1024).toFixed(2)} GB`

    return {
      percentage: utilizationGpu / 100,
      inner: Math.round(utilizationGpu) + "%",
      title: "GPU",
      info: [
        { title: "显卡型号", value: model, icon: "gpu-model.svg" },
        {
          title: "显存占用",
          value: `${usedMemory} / ${totalMemory}`,
          used: usedMemory,
          total: totalMemory,
          icon: "gpu-memory.svg"
        }
      ]
    }
  } catch (e) {
    logger.warn(`${Log_Prefix}[State] 获取GPU失败`, e)
    return false
  }
}
