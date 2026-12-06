import plugin from "../../../lib/plugins/plugin.js"
import _ from "lodash"
import { Data } from "../components/index.js"
import { puppeteer } from "../model/index.js"
import { helpArtwork } from "../components/HelpArtwork.js"
const helpType = {
  群管: "gpAdmin",
  娱乐: "fun"
}
const helpReg = new RegExp(
  `^#?椰奶(插件)?(${Object.keys(helpType).join("|")})?(帮助|菜单|功能)$`
)
export class YenaiHelp extends plugin {
  constructor() {
    super({
      name: "椰奶帮助",
      event: "message",
      priority: 2000,
      rule: [
        {
          reg: helpReg,
          fnc: "message"
        }
      ]
    })
  }

  async message() {
    return await help(this.e)
  }
}

/**
 *
 * @param e
 */
async function help(e) {
  let custom = {}
  // let help = {}
  const special = e.msg.match(helpReg)[2]

  let diyCfg, sysCfg
  if (special) {
    let gpAdminHelp = await Data.importCfg(helpType[special])
    diyCfg = gpAdminHelp.diyCfg
    sysCfg = gpAdminHelp.sysCfg
  } else {
    let indexHelp = await Data.importCfg("help")
    diyCfg = indexHelp.diyCfg
    sysCfg = indexHelp.sysCfg
  }

  // custom = help

  let helpConfig = _.defaults(diyCfg.helpCfg || {}, custom.helpCfg, sysCfg.helpCfg)
  let helpList = diyCfg.helpList || custom.helpList || sysCfg.helpList
  let helpGroup = []

  _.forEach(helpList, (group) => {
    if (group.auth && group.auth === "master" && !e.isMaster) {
      return true
    }

    const artwork = helpArtwork[group.artwork] || helpArtwork.default
    helpGroup.push({ ...group, artwork })
  })
  const helpNav = [
    { title: "全部功能", command: "#椰奶帮助", active: !special },
    { title: "群管专区", command: "#椰奶群管帮助", active: special === "群管" },
    { title: "娱乐专区", command: "#椰奶娱乐帮助", active: special === "娱乐" }
  ]

  return await puppeteer.render("help/index", {
    helpCfg: helpConfig,
    helpGroup,
    helpNav,
    element: "default"
  }, {
    e,
    scale: 1.2
  })
}
