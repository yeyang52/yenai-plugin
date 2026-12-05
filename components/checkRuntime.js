import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
const required = require("../package.json").dependencies.systeminformation
const upgrade = "请在 Yunzai 根目录运行 pnpm install，然后重启 Yunzai。"

if (Number(process.versions.node.split(".")[0]) < 20) {
  throw new Error(`[椰奶插件] Node.js ${process.versions.node} 不支持 systeminformation v6，请先升级到 Node.js 20 或以上。${upgrade}`)
}

let installed = "未安装"
try {
  installed = require("systeminformation/package.json").version
  // 只需识别 v6 正式版和 6.0.0 的编号 RC，最低 RC 沿用依赖声明。
  const [ base, minRc ] = required.slice(1).split("-rc.")
  const version = installed.split("+")[0]
  const stable = /^6\.\d+\.\d+$/.test(version)
  const rc = /^(\d+\.\d+\.\d+)-rc\.(\d+)$/.exec(version)
  if (!stable && !(rc && rc[1] === base && Number(rc[2]) >= Number(minRc))) throw new Error("版本不匹配")
} catch (cause) {
  throw new Error(`[椰奶插件] 依赖检查失败：需要 systeminformation ${required}，当前：${installed}。${upgrade}`, { cause })
}
