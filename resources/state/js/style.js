/* eslint-disable no-undef */

const {
  progressBarColor, redisInfoValColor, startColumn
} = Config.style
const { high, medium, low } = progressBarColor
// 进度条颜色
const documentElement = document.documentElement
documentElement.style.setProperty("--high-color", high)
documentElement.style.setProperty("--medium-color", medium)
if (low instanceof Array && low.length > 0) {
  documentElement.style.setProperty("--low-color", low[0])
} else {
  documentElement.style.setProperty("--low-color", low)
}

// 根据圆环数量调整宽度
const mainHardwareElement = document.querySelectorAll(".mainHardware li")
const containerElement = document.querySelector(".container")
let containerElementWidth = 750
if (mainHardwareElement.length === 5) {
  containerElementWidth += 50
}
containerElement.style.width = containerElementWidth + "px"

document.addEventListener("DOMContentLoaded", function() {
  // Measure after the whole status page has been parsed.
  const containerElementHeight = containerElement.offsetHeight
  const maxColumnHeight = 4000
  const maxColumnCount = 4
  const columnCount = Math.min(
    maxColumnCount,
    Math.max(1, Math.ceil(containerElementHeight / maxColumnHeight))
  )
  document.querySelector(".copyright").classList.add("abs")
  containerElement.style.paddingBottom = "70px"

  if (columnCount >= 2 && startColumn) {
    const columnGap = 20
    containerElement.style.columnCount = columnCount
    containerElement.style.columnGap = columnGap + "px"
    containerElement.style.columnFill = "balance"
    containerElementWidth = containerElementWidth * columnCount + columnGap * (columnCount - 1)
    document.querySelector(".box").style.marginTop = "0"
  }
  containerElement.style.width = containerElementWidth + "px"
  if (columnCount >= 2 && startColumn) {
    window.dispatchEvent(new Event("resize"))
  }
})

// 自定义redis颜色
document.addEventListener("DOMContentLoaded", function() {
  const redisValElement = document.querySelectorAll(".redisBox .number")
  redisValElement.forEach(element => {
    element.style.color = redisInfoValColor ?? "#485ab6"
  })
})
// 硬盘统一宽度
const hardDiskLieElements = document.querySelectorAll(".HardDisk_li .mount")
let maxWidth = -Infinity
if (hardDiskLieElements.length >= 2) {
  hardDiskLieElements.forEach(item => {
    const width = item.offsetWidth
    if (width > maxWidth) maxWidth = width
  })
  hardDiskLieElements.forEach(item => {
    item.style.width = maxWidth + 0.3 + "px"
  })
}
