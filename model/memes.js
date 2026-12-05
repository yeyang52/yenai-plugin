import fs from "fs"
import _ from "lodash"
import { createJimp } from "@jimp/core"
// eslint-disable-next-line import/no-unresolved -- The package exposes only an ESM exports entry.
import webp from "@jimp/wasm-webp"
import { defaultFormats, defaultPlugins, JimpMime } from "jimp"
import { Plugin_Path, Log_Prefix } from "../constants/path.js"

const Jimp = createJimp({ formats: [ ...defaultFormats, webp ], plugins: defaultPlugins })

export default new class {
  constructor() {
    this.folderPath = `${Plugin_Path}/resources/memes`
  }

  /**
   * 比心/赞
   * @param image
   */
  async zan(image) {
    try {
      let background = await Jimp.read(this.getRandomImagePath(`${this.folderPath}/bixin`))
      let image2 = await Jimp.read(image)
      image2.resize({ w: 100, h: 100 }).circle()
      background.composite(image2, 30, 300)
      const buff = await background.getBuffer(JimpMime.jpeg)
      // debug
      let kb = (buff.length / 1024).toFixed(2) + "kb"
      logger.debug(`${Log_Prefix}[memes]生成zan ${kb}`)
      return buff
    } catch (err) {
      logger.debug(`${Log_Prefix}[memes]生成zan失败: ${err?.message || err}`)
      return false
    }
  }

  /**
   * 爬
   * @param image
   */
  async crawl(image) {
    try {
      let background = await Jimp.read(this.getRandomImagePath(`${this.folderPath}/crawl`))
      let image2 = await Jimp.read(image)
      image2.resize({ w: 100, h: 100 }).circle()
      background.composite(image2, 0, 400)
      const buff = await background.getBuffer(JimpMime.jpeg)
      // debug
      let kb = (buff.length / 1024).toFixed(2) + "kb"
      logger.debug(`${Log_Prefix}[memes]生成crawl ${kb}`)
      return buff
    } catch (err) {
      logger.debug(`${Log_Prefix}[memes]生成crawl失败: ${err?.message || err}`)
      return false
    }
  }

  async ganyu(image) {
    try {
      let images = new Jimp({ width: 700, height: 598 })
      let avatar = await Jimp.read(image)
      avatar.resize({ w: 235, h: 235 })
      images.composite(avatar, 425, 327)
      let backgrounp = await Jimp.read(this.getRandomImagePath(`${this.folderPath}/ganyu`))
      images.composite(backgrounp, 0, 0)
      const buff = await images.getBuffer(JimpMime.jpeg)
      // debug
      let kb = (buff.length / 1024).toFixed(2) + "kb"
      logger.debug(`${Log_Prefix}[memes]生成ganyu ${kb}`)
      return buff
    } catch (err) {
      logger.debug(`${Log_Prefix}[memes]生成ganyu失败: ${err?.message || err}`)
      return false
    }
  }

  /**
   * 获取文件夹中随机的一张图片路径
   * @param {string} folderPath - 文件夹路径
   * @returns {string} - 图片路径
   */
  getRandomImagePath(folderPath) {
  // 读取文件夹里的所有文件
    const files = fs.readdirSync(folderPath)

    // 过滤出图片文件
    const images = _.filter(files, file => {
      return /\.(gif|jpe?g|png)$/i.test(file)
    })

    // 随机选择一张图片
    const randomImage = _.sample(images)

    // 图片路径
    const imagePath = `${folderPath}/${randomImage}`

    return imagePath
  }
}()
