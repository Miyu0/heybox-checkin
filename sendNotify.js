/*
 * 通知桩（安全版）
 * ------------------------------------------------------------------
 * 核心库在收尾时会调用 sendNotify(title, content) 发送执行结果通知。
 * 这里默认只把结果标题打印到日志，不接入任何第三方推送，也不会输出 Cookie。
 *
 * 如果你想接企业微信 / Server 酱 / Telegram 等通知，只需在这个函数里
 * 加上自己的推送代码（content 为签到结果文本），然后重新推送仓库即可。
 */
async function sendNotify(title, content) {
  try {
    console.log(`[通知] ${title}`);
    // 需要推送时在这里接入，例如：
    // await fetch("https://你的机器人Webhook", { method: "POST", ... });
  } catch (e) {
    // 通知失败绝不影响签到主流程
    console.log(`[通知] 发送失败（已忽略）：${e && e.message}`);
  }
}

module.exports = sendNotify;
