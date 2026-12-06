import { Config } from "../../components/index.js"
import { getStatus, sendImg } from "./_utils.js"
import { setu, common } from "#yenai.model"

const funCfgTypeMap = {
  sese: "other.sese",
  sesepro: "other.sesepro",
  涩涩: "other.sese",
  涩涩pro: "other.sesepro"
}

const funCfgReg = new RegExp(`^#椰奶娱乐设置(${Object.keys(funCfgTypeMap).join("|")})(开启|关闭|(\\d+)秒)$`)

export class Admin_Fun extends plugin {
  constructor() {
    super({
      name: "椰奶配置-index",
      event: "message",
      priority: 100,
      rule: [
        {
          reg: funCfgReg,
          fnc: "indexSet"
        },
        {
          reg: "^#椰奶娱乐设置$",
          fnc: "sendImg"
        }
      ]
    })
  }

  async indexSet(e) {
    if (!common.checkPermission(e, "master")) return
    let regRet = funCfgReg.exec(e.msg)
    const rawkey = regRet[1]
    let value = regRet[2] == "开启"
    let _key = funCfgTypeMap[rawkey]
    let [ file, ...key ] = _key.toString().split(".")
    key = key.join(".")

    Config.modify(file, key, value)
    this.sendImg(e)
  }

  async sendImg(e) {
    let data = this.getFunSetData(e)
    return sendImg(e, data)
  }

  getFunSetData(e) {
    const data = setu.getSeSeConfig(e)
    return {
      label: "#椰奶娱乐设置",
      list: {
        权限相关: [
          {
            key: "普通娱乐权限",
            value: getStatus(Config.other.sese),
            hint: "#椰奶娱乐设置sese + 开启/关闭",
            desc: "允许普通用户使用基础娱乐功能；开启 Pro 权限也会放行基础功能。"
          },
          {
            key: "Pro 娱乐权限",
            value: getStatus(Config.other.sesepro),
            hint: "#椰奶娱乐设置sesepro + 开启/关闭",
            desc: "允许普通用户使用 Pro 和基础娱乐功能。主人账号不受这两个权限开关限制。"
          }
        ],
        限制相关: [
          {
            key: "允许成人内容",
            value: getStatus(!!data.r18),
            hint: "#开启涩涩 / #关闭涩涩",
            desc: "控制当前群聊或私聊的成人内容模式；关闭后使用全年龄模式。"
          },
          {
            key: "取图冷却（秒）",
            value: getStatus(data.cd),
            hint: e.isGroup ? "#群CD30秒" : "#设置cd QQ号 30秒",
            desc: "两次取图请求之间的等待时间，单位为秒。此处显示当前会话采用的配置。"
          },
          {
            key: "自动撤回延时",
            value: getStatus(data.recall ?? 0),
            hint: e.isGroup ? "#撤回间隔30秒" : "请在群聊中设置",
            desc: "支持撤回的娱乐消息发出后，等待指定秒数再撤回。设为 0 则不自动撤回。"
          }
        ],
        代理相关: [
          {
            key: "插件默认网络代理",
            value: getStatus(Config.proxy.switchProxy),
            hint: "在锅巴「代理配置」中修改",
            desc: "控制插件请求是否默认走网络代理；黑白名单和单独配置仍可覆盖。"
          },
          {
            key: "Pixiv 图片直连",
            value: getStatus(Config.pixiv.pixivDirectConnection),
            hint: "#pixiv开启直连 / #pixiv关闭直连",
            desc: "开启后使用 Pixiv 原图地址；关闭后使用下方的图片反代。"
          },
          {
            key: "哔咔图片直连",
            value: getStatus(Config.bika.bikaDirectConnection),
            hint: "#bika开启直连 / #bika关闭直连",
            desc: "开启后使用哔咔原图地址；关闭后使用下方的图片反代。"
          },
          {
            key: "Pixiv 图片反代",
            value: getStatus(Config.pixiv.pixivImageProxy),
            hint: "#pixiv更换代理 i.pixiv.re",
            desc: "Pixiv 图片直连关闭时使用的反代域名，不是插件默认网络代理。"
          },
          {
            key: "哔咔图片反代",
            value: getStatus(Config.bika.bikaImageProxy),
            hint: "在锅巴「哔咔配置」中修改",
            desc: "哔咔图片直连关闭时使用的反代域名，不是插件默认网络代理。"
          }
        ],
        其他设置: [
          {
            key: "哔咔图片质量",
            value: getStatus(Config.bika.imageQuality),
            hint: "#bika修改图片质量原图",
            desc: "支持低质量、中等质量、高质量和原图。清晰度越高，图片通常越大。"
          }
        ]
      }
    }
  }
}
