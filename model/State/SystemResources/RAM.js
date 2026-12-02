import si from "systeminformation"
import { getFileSize } from "../utils.js"
import { Log_Prefix } from "#yenai.components"

const memLayoutPromise = si.memLayout().catch(error => {
  logger.warn(`${Log_Prefix}[State] 获取内存布局失败`, error)
  return []
})

/** 获取当前内存占用 */
export default async function getMemUsage() {
  const [ memoryData, memLayout ] = await Promise.all([
    si.get({ mem: "total,active" }),
    memLayoutPromise
  ])
  const { total, active } = memoryData.mem
  const activePercentage = (active / total).toFixed(2)

  const totalMem = getFileSize(total)
  const activeMem = getFileSize(active)

  const memoryClockSpeed = memLayout[0]?.clockSpeed

  return {
    percentage: activePercentage,
    inner: `${Math.round(activePercentage * 100)}%`,
    title: "RAM",
    info: [
      { title: "内存频率", value: memoryClockSpeed ? `${memoryClockSpeed}MHz` : false, icon: "ram-frequency.svg" },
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
