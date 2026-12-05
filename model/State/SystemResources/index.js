import getGPU from "./GPU.js"
import getSWAP from "./SWAP.js"
import getRAM from "./RAM.js"
import getCPU from "./CPU.js"
import getNode from "./Node.js"
import { Config } from "../../../components/index.js"
import si from "systeminformation"
const SYSTEM_RESOURCE_MAP = {
  "CPU": getCPU,
  "RAM": getRAM,
  "SWAP": getSWAP,
  "GPU": getGPU,
  "Node": getNode
}

export default async function getSystemResources(debug) {
  const { systemResources, style } = Config.state
  let memory
  const cards = await Promise.all(systemResources.map(name => debug.measure(name === "GPU" ? "GPU（缓存）" : name, () => {
    if (name === "RAM" || name === "SWAP") return SYSTEM_RESOURCE_MAP[name](memory ??= si.mem())
    return SYSTEM_RESOURCE_MAP[name]()
  })))
  let n = 0
  return cards.map(i => {
    if (i.percentage !== undefined) {
      let userColor = null
      if (style.progressBarColor.low instanceof Array && style.progressBarColor.low.length > 0) {
        userColor = style.progressBarColor.low[n % style.progressBarColor.low.length]
        n++
      }
      i.percentage = Circle(i.percentage, userColor)
    }
    return i
  })
}

export function Circle(res, userColor) {
  let perimeter = 3.14 * 88
  let per = perimeter - perimeter * res
  let color = userColor ?? "var(--low-color)"
  if (res >= 0.9) {
    color = "var(--high-color)"
  } else if (res >= 0.8) {
    color = "var(--medium-color)"
  }
  return {
    per,
    color
  }
}
