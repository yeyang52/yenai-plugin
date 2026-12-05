import si from "systeminformation"
import { getFileSize } from "../utils.js"
import { Log_Prefix } from "#yenai.components"

const memoryFrequency = si.memLayout().then(([ slot ]) => slot?.clockSpeed ? `${slot.clockSpeed}MHz` : false).catch(error => {
  logger.warn(`${Log_Prefix}[State] 获取内存布局失败`, error)
  return false
})

// 内存快照由当前状态请求提供，与 SWAP 共用。
export default async function getMemUsage(memory) {
  const [ { total, active }, frequency ] = await Promise.all([
    memory,
    memoryFrequency
  ])
  if (!(total > 0) || !Number.isFinite(active)) return false
  const activePercentage = (active / total).toFixed(2)

  const totalMem = getFileSize(total)
  const activeMem = getFileSize(active)

  return {
    percentage: activePercentage,
    inner: `${Math.round(activePercentage * 100)}%`,
    title: "RAM",
    info: [
      { title: "内存频率", value: frequency, icon: "ram-frequency.svg" },
      {
        title: "内存用量",
        value: `${activeMem} / ${totalMem}`,
        used: activeMem,
        total: totalMem,
        icon: "ram-usage.svg"
      }
    ]
  }
}
