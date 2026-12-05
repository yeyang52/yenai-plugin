import fs from "fs"
import os from "os"
import path from "path"
import si from "systeminformation"
import { Version } from "../../components/index.js"
import { formatDuration } from "../../tools/index.js"
import moment from "moment"

const bootTime = moment().subtract(os.uptime(), "seconds").format("MM/DD HH:mm:ss")
const hostInfo = si.osInfo().catch(error => {
  logger.debug("获取状态系统信息失败", error)
  return {}
}).then(({ platform, distro, hostname }) => ({
  osInfo: { main: platform || os.platform(), secondary: distro },
  hostname: { main: hostname || os.hostname() }
}))
const pluginsDir = "./plugins"
const packageCount = countPluginPackages()

export default async function otherInfo() {
  return {
    ...await hostInfo,
    sysTime: {
      main: formatDuration(os.uptime(), "dd天 hh:mm:ss"),
      secondary: bootTime
    },
    pluginNum: { main: `${packageCount} plugins`, secondary: `${countExampleScripts()} js` }
  }
}

function countPluginPackages() {
  try {
    return fs.readdirSync(pluginsDir, { withFileTypes: true }).filter(entry =>
      entry.isDirectory() && entry.name !== "example" && fs.existsSync(path.join(pluginsDir, entry.name, "package.json"))
    ).length
  } catch (error) {
    logger.debug(error)
    return 0
  }
}

function countExampleScripts() {
  try {
    return fs.readdirSync(path.join(pluginsDir, "example")).filter(name => name.endsWith(".js")).length
  } catch (error) {
    logger.debug(error)
    return 0
  }
}

export const copyrightInfo = si.versions("git").catch(error => {
  logger.debug("获取 Git 版本失败", error)
  return {}
}).then(({ git }) => {
  const { node, v8 } = process.versions
  let v = `Created By ${Version.name}<span class="version">${Version.yunzai}</span> & Yenai-Plugin<span class="version">v${Version.ver}</span>`
  v += "<br>"
  v += `Node <span class="version">v${node}</span> & V8 <span class="version">v${v8}</span>`
  if (git) {
    v += ` & Git <span class="version">v${git}</span>`
  }
  return v
})
