import si from "systeminformation"
import { getFileSize } from "../utils.js"
import { Circle } from "./index.js"
import { Log_Prefix } from "#yenai.components"

const memLayoutPromise = si.memLayout().catch(error => {
  logger.warn(`${Log_Prefix}[State] 获取内存布局失败`, error)
  return []
})

/** 获取当前内存占用 */
export default async function getMemUsage() {
  const [ memoryData, memLayout ] = await Promise.all([
    si.get({ mem: "total,used,active,buffcache" }),
    memLayoutPromise
  ])
  const { total, used, active, buffcache } = memoryData.mem
  const usedPercentage = (used / total).toFixed(2)
  const activePercentage = (active / total).toFixed(2)
  // const buffcachePercentage = (buffcache / total).toFixed(2)

  const buffcacheMem = getFileSize(buffcache)
  const totalMem = getFileSize(total)
  const activeMem = getFileSize(active)

  const isBuff = buffcache && buffcache != 0
  const memoryClockSpeed = memLayout[0]?.clockSpeed
  // const buffcacheInner = isBuff ? `/${Math.round(buffcachePercentage * 100)}` : ""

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
      },
      {
        title: "缓冲区 / 缓存",
        value: isBuff ? `缓冲区/缓存 ${buffcacheMem}` : "",
        icon: "ram-cache.svg"
      }
    ],
    buffcache: {
      percentage: {
        ...Circle(usedPercentage),
        color: "#bcbbbbb0"
      },
      isBuff
    }
  }
}
