import si from "systeminformation"
import { Log_Prefix } from "#yenai.components"

let pendingGpu
let gpuUnavailable = false
const GPU_CACHE_TTL = 15 * 1000
let cachedCard = false
let expiresAt = 0

/** 获取GPU占用 */
export default function getGPU() {
  if (gpuUnavailable) return false
  if (!pendingGpu && Date.now() >= expiresAt) {
    pendingGpu = refreshGPU().finally(() => { pendingGpu = null })
  }
  // 渲染层会改写 percentage，不能直接返回缓存对象。
  return cachedCard && { ...cachedCard }
}

async function refreshGPU() {
  try {
    const controllers = await si.gpu()

    const graphics = controllers.find(item => Number.isFinite(item.utilizationGpu))
    if (!graphics) {
      gpuUnavailable = true
      logger.debug(`${Log_Prefix}[State] 未读到 GPU 利用率，重启前不再采集`)
      return false
    }
    const { model, utilizationGpu, memoryTotal, memoryUsed } = graphics
    const usedMemory = Number.isFinite(memoryUsed) && `${(memoryUsed / 1024).toFixed(2)} GB`
    const totalMemory = memoryTotal > 0 && `${(memoryTotal / 1024).toFixed(2)} GB`

    cachedCard = {
      percentage: utilizationGpu / 100,
      inner: Math.round(utilizationGpu) + "%",
      title: "GPU",
      info: [
        { title: "显卡型号", value: model, icon: "gpu-model.svg" },
        {
          title: "显存占用",
          value: usedMemory && totalMemory && `${usedMemory} / ${totalMemory}`,
          used: usedMemory,
          total: totalMemory,
          icon: "gpu-memory.svg"
        }
      ]
    }
    expiresAt = Date.now() + GPU_CACHE_TTL
  } catch (e) {
    cachedCard = false
    expiresAt = Date.now() + GPU_CACHE_TTL
    logger.warn(`${Log_Prefix}[State] 获取 GPU 失败，稍后重试`, e)
    return false
  }
}
