import si from "systeminformation"
import { getFileSize } from "../utils.js"
import { Circle } from "./index.js"
let memLayout = null;
(async() => {
  memLayout = await si.memLayout()
})()

/** 获取当前内存占用 */
export default async function getMemUsage() {
  const { mem: { total, used, active, buffcache } } = await si.get({
    mem: "total,used,active,buffcache"
  })
  const usedPercentage = (used / total).toFixed(2)
  const activePercentage = (active / total).toFixed(2)
  // const buffcachePercentage = (buffcache / total).toFixed(2)

  const buffcacheMem = getFileSize(buffcache)
  const totalMem = getFileSize(total)
  const activeMem = getFileSize(active)

  const isBuff = buffcache && buffcache != 0
  // const buffcacheInner = isBuff ? `/${Math.round(buffcachePercentage * 100)}` : ""

  return {
    percentage: activePercentage,
    inner: `${Math.round(activePercentage * 100)}%`,
    title: "RAM",
    info: [
      { title: "内存频率", value: memLayout[0].clockSpeed ? `${memLayout[0].clockSpeed}MHz` : false },
      { title: "内存用量", value: `${activeMem} / ${totalMem}`, used: activeMem, total: totalMem },
      { title: "缓冲区 / 缓存", value: isBuff ? `缓冲区/缓存 ${buffcacheMem}` : "" }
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
