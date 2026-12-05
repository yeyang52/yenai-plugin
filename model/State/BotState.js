import { createRequire } from "module"
import moment from "moment"
import { Plugin_Path, Config, Log_Prefix } from "#yenai.components"
import request from "#yenai.request"
import { formatDuration } from "../../tools/index.js"
import { createAbortCont } from "./utils.js"
// import { getImgPalette } from "./utils.js"
const require = createRequire(import.meta.url)
let icqqVersion = "ICQQ"
try {
  icqqVersion += ` v${require("icqq/package.json").version}`
} catch (error) {
  if (error.code !== "MODULE_NOT_FOUND") logger.debug(`${Log_Prefix}[State] 获取 ICQQ 版本失败`, error)
}
const AVATAR_CACHE_TTL = 60 * 60 * 1000
const AVATAR_FAILURE_RETRY_DELAY = 30 * 1000
const avatarCache = new Map()

export default async function getBotState(e) {
  const botList = _getBotList(e)
  const dataPromises = botList.map(async(i) => {
    const bot = Bot[i]
    if (!bot?.uin) return false

    const { nickname = "未知", status = 11, apk, version } = bot

    // 头像
    const avatarUrl = bot.avatar ?? (Number(bot.uin) ? `https://q1.qlogo.cn/g?b=qq&s=0&nk=${bot.uin}` : "default")

    const verKey = e.isPro ? "version" : "ver"
    const platform = apk
      ? `${apk.display} v${apk[verKey]}`
      : version?.version ?? false

    const [ avatar, messageCount ] = await Promise.all([
      getAvatarColor(avatarUrl),
      getMessageCount(bot)
    ])

    const countContacts = getCountContacts(bot)

    const botRunTime = formatDuration(Date.now() / 1000 - bot.stat?.start_time, "dd天hh:mm:ss", true)

    const botVersion = version
      ? `${version.name}${apk ? ` ${version.version}` : ""}`
      : icqqVersion

    const testData = botVersion === "标准输入"
      ? {
          platform: "标准输入",
          botRunTime: formatDuration(process.uptime(), "dd天hh:mm:ss", true)
        }
      : {}

    return {
      avatar,
      nickname,
      botRunTime,
      status,
      platform,
      botVersion,
      messageCount,
      countContacts,
      ...testData
    }
  })

  return Promise.all(dataPromises).then(r => r.filter(Boolean))
}

async function getAvatarColor(url) {
  const defaultAvatar = `${Plugin_Path}/resources/state/img/default_avatar.jpg`
  if (url === "default") return { path: defaultAvatar }
  if (!Config.state.avatarDownloader) return { path: url }

  const cached = avatarCache.get(url)
  if (cached && Date.now() < cached.expiresAt) {
    return { path: cached.value ?? await cached.pending }
  }

  const pending = (async() => {
    let clearTimeout
    try {
      const abortController = await createAbortCont(5000)
      clearTimeout = abortController.clearTimeout
      const buffBase64 = await request.get(url, {
        responseType: "arrayBuffer",
        signal: abortController.controller.signal,
        origError: true,
        outErrorLog: false
      })
      return `data:image/jpeg;base64,${Buffer.from(buffBase64).toString("base64")}`
    } catch (error) {
      logger.debug(`${Log_Prefix}[State] 获取Bot头像失败 ${url}`, error)
      return url
    } finally {
      clearTimeout?.()
    }
  })()
  avatarCache.set(url, {
    value: null,
    pending,
    expiresAt: Date.now() + AVATAR_CACHE_TTL
  })

  const value = await pending
  avatarCache.set(url, {
    value,
    expiresAt: Date.now() + (value === url ? AVATAR_FAILURE_RETRY_DELAY : AVATAR_CACHE_TTL)
  })
  return { path: value }
}

const fmt = (n, suf) => (n ? `${n} <span class="suffix">${suf}</span>` : n)
async function getMessageCount(bot) {
  const nowDate = moment().format("MMDD")
  const keys = [
      `Yz:count:send:msg:bot:${bot.uin}:total`,
      `Yz:count:receive:msg:bot:${bot.uin}:total`,
      `Yz:count:send:image:bot:${bot.uin}:total`,
      `Yz:count:screenshot:day:${nowDate}`
  ]

  const values = await redis.mGet(keys) || []

  const sent = values[0] || bot.stat?.sent_msg_cnt || 0
  const recv = values[1] || bot.stat?.recv_msg_cnt || 0
  const screenshot = values[2] || values[3] || 0

  return {
    sent: fmt(sent, "发"),
    recv: fmt(recv, "收"),
    screenshot: fmt(screenshot, "图片")
  }
}

function getCountContacts(bot) {
  const friend = bot.fl?.size || 0
  const group = bot.gl?.size || 0
  const groupMember = Array.from(bot.gml?.values() || []).reduce((acc, curr) => acc + curr.size, 0)

  return {
    friend: fmt(friend, "好友"),
    group: fmt(group, "群组"),
    groupMember: fmt(groupMember, "群员")
  }
}

function _getBotList(e) {
  /** bot列表 */
  let BotList = [ e.self_id ]

  if (e.isPro) {
    if (Array.isArray(Bot?.uin)) {
      BotList = Bot.uin
    } else if (Bot?.adapter && Bot.adapter.includes(e.self_id)) {
      BotList = Bot.adapter
    }
  }
  return BotList
}
