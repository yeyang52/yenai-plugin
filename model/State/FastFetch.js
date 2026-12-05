import child_process from "child_process"
import util from "util"
import { Config, Log_Prefix } from "../../components/index.js"

const execAsync = util.promisify(child_process.exec)
const FASTFETCH_TIMEOUT = 5000
const FASTFETCH_CACHE_TTL = 15 * 1000
const FASTFETCH_FAILURE_TTL = 60 * 1000
let fastFetchCache
let fastFetchRequest

/**
 * 获取FastFetch
 * @param e
 */
export default async function getFastFetch(e) {
  if (!isFeatureVisible(e.isPro)) return false

  if (fastFetchCache && Date.now() < fastFetchCache.expiresAt) {
    return fastFetchCache.value
  }
  if (fastFetchRequest) return fastFetchCache?.value ?? fastFetchRequest

  fastFetchRequest = directlyGetFastFetch()
    .then(value => {
      fastFetchCache = {
        value,
        expiresAt: Date.now() + FASTFETCH_CACHE_TTL
      }
      return value
    })
    .catch(error => {
      logger.debug(`${Log_Prefix}[State][FastFetch] 跳过系统信息卡：${error.message}`)
      fastFetchCache = {
        value: false,
        expiresAt: Date.now() + FASTFETCH_FAILURE_TTL
      }
      return false
    })
    .finally(() => {
      fastFetchRequest = null
    })

  return fastFetchCache?.value ?? fastFetchRequest
}

function isFeatureVisible(isPro) {
  const { showFastFetch } = Config.state
  if (showFastFetch === true) return true
  if (showFastFetch === "pro" && isPro) return true
  if (showFastFetch === "default") {
    if (!isPlatformWin() || isPro) return true
  }
  return false
}
function isPlatformWin() {
  return process.platform === "win32"
}

async function directlyGetFastFetch() {
  let { stdout } = await execAsync("fastfetch --config ./plugins/yenai-plugin/resources/state/fastfetch/config.jsonc", {
    timeout: FASTFETCH_TIMEOUT
  })
  const regex = /^(.*)\s+\((#[0-9A-Fa-f]{6})\)(.*?): (.*)/
  const lines = stdout.split("\n").filter(i => i.includes(":")).map(line => {
    const match = line.match(regex)
    return {
      icon: {
        color: match[2],
        icon: match[1]
      },
      key: match[3],
      value: match[4]
    }
  })

  logger.debug(`${Log_Prefix}[State][FastFetch] fastfetch执行结果：`, lines)
  return lines
}
