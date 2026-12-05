import { getFileSize } from "../utils.js"
export default async function getSwapInfo(memory) {
  const { swaptotal, swapused, swapfree } = await memory
  if (!(swaptotal > 0)) return false

  const swapUsagePercentage = (swapused / swaptotal) * 100
  const formatSwaptotal = getFileSize(swaptotal)
  const formatSwapused = getFileSize(swapused)
  const formatSwapfree = getFileSize(swapfree)

  return {
    percentage: swapUsagePercentage / 100,
    inner: `${Math.round(swapUsagePercentage)}%`,
    title: "SWAP",
    info: [
      { title: "可用空间", value: formatSwapfree, icon: "swap-free.svg" },
      {
        title: "交换空间用量",
        value: `${formatSwapused} / ${formatSwaptotal}`,
        used: formatSwapused,
        total: formatSwaptotal,
        icon: "swap-usage.svg"
      }
    ]
  }
}
