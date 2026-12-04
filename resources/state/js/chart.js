/* eslint-disable no-undef */
const chartBoxElement = document.querySelector(".chartBox")
if (chartData) {
  const uploadData = chartData.network?.upload ?? []
  const downloadData = chartData.network?.download ?? []
  const values = [ ...uploadData, ...downloadData ]
    .map(point => {
      const value = Array.isArray(point) ? point[1] : point?.value ?? point
      return Number(value)
    })
    .filter(Number.isFinite)
  const peak = values.reduce((max, value) => Math.max(max, value), 0)
  // 定义单位数组
  const units = [ "B", "KB", "MB", "GB", "TB" ]
  let unitIndex = 0
  let divisor = 1
  while (peak / divisor >= 1024 && unitIndex < units.length - 1) {
    divisor *= 1024
    unitIndex++
  }

  const getAxisValue = (value) => {
    const rate = Number(value?.value ?? value)
    if (!Number.isFinite(rate)) return ""
    return (rate / divisor).toFixed(unitIndex === 0 ? 0 : 1)
  }
  // 返回带有动态单位标签的字符串
  const getRateValue = (param) => {
    const value = param?.value ?? param
    const rate = Array.isArray(value) ? Number(value[1]) : Number(value)
    if (!Number.isFinite(rate)) return ""
    return `${getAxisValue(rate)} ${units[unitIndex]}/s`
  }

  const getRangeLabel = () => {
    const timestamps = [ ...uploadData, ...downloadData ]
      .map(point => {
        const value = Array.isArray(point) ? point[0] : point?.value?.[0]
        return Number(value)
      })
      .filter(Number.isFinite)
    const uniqueTimestamps = [ ...new Set(timestamps) ].sort((a, b) => a - b)
    if (uniqueTimestamps.length < 2) return "单次采样"

    const duration = uniqueTimestamps[uniqueTimestamps.length - 1] - uniqueTimestamps[0]
    if (duration < 60 * 1000) {
      return `采样跨度 ${Math.max(1, Math.round(duration / 1000))} 秒`
    }
    if (duration < 60 * 60 * 1000) {
      return `采样跨度 ${Math.round(duration / (60 * 1000))} 分钟`
    }
    if (duration < 24 * 60 * 60 * 1000) {
      return `采样跨度 ${(duration / (60 * 60 * 1000)).toFixed(1)} 小时`
    }
    return `采样跨度 ${(duration / (24 * 60 * 60 * 1000)).toFixed(1)} 天`
  }

  const chartRangeElement = document.getElementById("chartRange")
  const chartUnitElement = document.getElementById("chartUnit")
  if (chartRangeElement) chartRangeElement.textContent = getRangeLabel()
  if (chartUnitElement) chartUnitElement.textContent = `单位：${units[unitIndex]}/s`

  const peakMarkPoint = () => ({
    symbol: "circle",
    symbolSize: 8,
    label: {
      show: true,
      position: "top",
      distance: 8,
      formatter: ({ value }) => getRateValue(value),
      color: "#30343b",
      fontSize: 11,
      fontWeight: 700,
      backgroundColor: "rgba(255, 255, 255, 0.92)",
      borderColor: "rgba(95, 112, 135, 0.16)",
      borderWidth: 1,
      borderRadius: 6,
      padding: [ 4, 6 ]
    },
    data: [ { type: "max", name: "峰值" } ]
  })

  // 图表
  // echarts.registerTheme("westeros", chartCfg.echarts_theme)
  const { color } = Config.chartsCfg
  const chart = echarts.init(document.getElementById("Chart"), "westeros", {
    renderer: "svg"
  })
  window.addEventListener("resize", () => chart.resize())
  let option = {
    animation: false,
    textStyle: {
      fontFamily: "jnt , FZB, Number, \"汉仪文黑-65W\", YS, PingFangSC-Medium, \"PingFang SC\""
    },
    color,
    // title: {
    //   text: titleText,
    //   textStyle: {
    //     color: titleColor,
    //     textShadowBlur: 1,
    //     textShadowColor: "#000",
    //     textShadowOffsetX: 1,
    //     textShadowOffsetY: 1
    //   }
    // },
    legend: {},
    grid: {
      left: "2%",
      right: "2%",
      bottom: "0",
      containLabel: true
    },
    xAxis: [
      {
        type: "time"
      }
    ],
    yAxis: [
      {
        type: "value",
        axisLabel: {
          formatter: getAxisValue
        }
      }
    ],
    series: [
      {
        name: "上行",
        type: "line",
        areaStyle: {},
        showSymbol: false,
        markPoint: peakMarkPoint(),
        smooth: true,
        data: uploadData
      },
      {
        name: "下行",
        type: "line",
        areaStyle: {},
        showSymbol: false,
        markPoint: peakMarkPoint(),
        smooth: true,
        data: downloadData
      }
      // {
      //   name: "读",
      //   type: "line",
      //   // areaStyle: {},
      //   showSymbol: false,
      //   markPoint: {
      //     data: [ { type: "max", name: "Max", label: { formatter: getRateValue } } ]
      //   },
      //   data: chartData.disksIO.readSpeed
      // },
      // {
      //   name: "写",
      //   type: "line",
      //   // areaStyle: {},
      //   showSymbol: false,
      //   markPoint: {
      //     data: [ { type: "max", name: "Max", label: { formatter: getRateValue } } ]
      //   },
      //   data: chartData.disksIO.writeSpeed
      // }
    ]
  }
  option.legend.data = option.series
    .filter(item => item.data.length !== 0)
    .map(item => item.name)
  if (option.legend.data.length === 0) {
    chartBoxElement.remove()
  } else {
    chart.setOption(option)
  }
} else {
  chartBoxElement.remove()
}
