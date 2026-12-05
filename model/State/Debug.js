import { performance } from "node:perf_hooks"
import { getFileSize } from "./utils.js"
import si from "systeminformation"

global.yenai_debug ||= {}
global.yenai_debug.si = si

export class BuildDebug {
  constructor(e) {
    this.e = e
    if (!e.isDebug) return
    this.timings = []
    this.start = performance.now()
    this.cpu = process.cpuUsage()
    this.rss = process.memoryUsage.rss()
  }

  async measure(name, collect) {
    if (!this.timings) return collect()
    const start = performance.now()
    try {
      return await collect()
    } finally {
      this.timings.push({ name, ms: performance.now() - start })
    }
  }

  send() {
    const total = performance.now() - this.start
    const cpu = process.cpuUsage(this.cpu)
    const rss = process.memoryUsage.rss()
    const delta = rss - this.rss
    const lines = this.timings.sort((a, b) => b.ms - a.ms)
      .map(({ name, ms }) => name + ": " + ms.toFixed(1) + " ms")
    return this.e.reply([
      "椰奶状态 debug",
      "采集总耗时（不含渲染）：" + total.toFixed(1) + " ms",
      "模块等待时间（并行，不累加）：",
      ...lines,
      "进程 CPU 用时：用户 " + (cpu.user / 1000).toFixed(1) + " ms，系统 " + (cpu.system / 1000).toFixed(1) + " ms",
      "进程 RSS：" + getFileSize(rss) + "（变化 " + (delta < 0 ? "-" : "+") + getFileSize(Math.abs(delta)) + "）"
    ].join("\n"))
  }
}
