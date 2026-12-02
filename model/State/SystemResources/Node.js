import os from "os"
import { getFileSize } from "../utils.js"

/** 获取nodejs内存情况 */
export default async function getNodeInfo() {
  let memory = process.memoryUsage()
  // 进程常驻内存
  let rss = getFileSize(memory.rss)
  // V8 堆内存总量
  let heapTotal = getFileSize(memory.heapTotal)
  // V8 堆内存已用
  let heapUsed = getFileSize(memory.heapUsed)
  // 占用率
  let occupy = (memory.rss / (os.totalmem() - os.freemem())).toFixed(2)
  return {
    percentage: occupy,
    inner: Math.round(occupy * 100) + "%",
    title: "Node",
    info: [
      { title: "Node.js 版本", value: process.version, icon: "node-version.svg" },
      {
        title: "进程内存（RSS / 堆总量 / 堆已用）",
        value: `${rss} / ${heapTotal} / ${heapUsed}`,
        icon: "node-memory.svg"
      }
    ]
  }
}
