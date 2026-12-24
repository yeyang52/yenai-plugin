import { common } from "../../model/index.js"
import { Config, Log_Prefix } from "../../components/index.js"

export class GroupWhiteListCtrl extends plugin {
  constructor() {
    super({
      name: "椰奶群管-黑白名单",
      event: "message.group",
      priority: 500,
      rule: [
        {
          reg: "^#?群管(加|删)(白|黑)(名单)?",
          fnc: "addList"
        },
        {
          reg: "^#?(开启|关闭)白名单(自动)?解禁",
          fnc: "noBan"
        }
      ]
    })
  }

  accept(e) {
    if (!common.checkPermission(e, "all", "admin", { isReply: false })) return
    if (Config.groupAdmin.blackQQ.includes(e.user_id)) {
      e.group.kickMember(e.user_id)
      e.reply(`⚠ 已踢出黑名单用户${e.user_id}`)
    }
  }

  /**
   * 加黑白名单
   * @param e
   * @param custom
   * @param operation
   * @param model
   */
  async addList(e, custom, operation, model) {
    if (!common.checkPermission(e, "master")) return

    operation ||= /加/.test(e.msg) ? "add" : "del"
    model ||= /黑/.test(e.msg) ? "blackQQ" : "whiteQQ"
    let type = model === "blackQQ" ? "黑" : "白"
    let qq = custom || e.at || (e.msg.match(/\d+/)?.[0] || "")
    qq = Number(qq) || String(qq)

    if (!qq) return this.reply(`❎ 请艾特或输入需要加${type}的QQ`)

    const result = this.modifyList(qq, operation, model)
    if (!result.ok) return this.reply(`❎ 此人${result.already ? "已在" : "未在"}群管${type}名单${result.already ? "内" : "中"}`)

    e.reply(`✅ 群管${type}名单已${operation === "add" ? "加入" : "删除"}${qq}`)
  }

  /**
   * 修改全局黑白名单，供已授权的管理流程及自动处罚逻辑调用。
   * @param {number|string} qq
   * @param {"add"|"del"} operation
   * @param {"whiteQQ"|"blackQQ"} model
   */
  modifyList(qq, operation, model) {
    const list = Config.groupAdmin[model]
    if (!Array.isArray(list) || ![ "whiteQQ", "blackQQ" ].includes(model) || ![ "add", "del" ].includes(operation)) {
      return { ok: false, already: false }
    }

    const exists = list.includes(qq)
    if ((exists && operation === "add") || (!exists && operation === "del")) {
      return { ok: false, already: exists }
    }

    Config.modifyArr("groupAdmin", model, qq, operation)
    return { ok: true }
  }

  /**
   * 开关白名单自动解禁
   */
  async noBan() {
    if (!common.checkPermission(this.e, "master")) return
    let type = !!/开启/.test(this.e.msg)

    const { noBan } = Config.groupAdmin
    if (noBan && type) return this.reply("❎ 白名单自动解禁已处于开启状态")
    if (!noBan && !type) return this.reply("❎ 白名单自动解禁已处于关闭状态")

    Config.modify("groupAdmin", "noBan", type)
    this.reply(`✅ 已${type ? "开启" : "关闭"}白名单自动解禁`)
  }
}

Bot.on("notice.group.ban", async(e) => {
  const bot = e.bot ?? Bot
  /** 处理白名单禁言 */
  const { groupAdmin } = Config
  const isMaster = Config.masterQQ?.includes(e.operator_id) || e.operator_id === bot.uin
  const isWhiteUser = groupAdmin.whiteQQ.includes(e.user_id)

  if (
    isWhiteUser &&
        !isMaster &&
        groupAdmin.noBan &&
        (e.group.is_admin || e.group.is_owner) &&
        e.duration !== 0
  ) {
    await e.group.muteMember(e.user_id, 0)
    e.reply("已解除白名单用户的禁言")
  }
})

Bot.on("request.group.add", async(e) => {
  if (!common.checkPermission(e, "all", "admin", { isReply: false })) return
  if (Config.groupAdmin.blackQQ.includes(e.user_id)) {
    e.approve(false)
    logger.info(`${Log_Prefix} 已拒绝黑名单${e.user_id}的入群申请`)
  }
})

Bot.on("notice.group.increase", async(e) => {
  if (!common.checkPermission(e, "all", "admin", { isReply: false })) return
  if (Config.groupAdmin.blackQQ.includes(e.user_id)) {
    logger.info(`${Log_Prefix} 检测到黑名单${e.user_id}加入${e.group_id}，已踢出`)
    e.group.kickMember(e.user_id)
    e.group.sendMsg(`⚠ 检测到黑名单${e.user_id}入群，已自动踢出`)
  }
})
