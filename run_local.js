/*
本地测试入口：读取同目录 heybox_auth.txt 里的登录态，然后跑一次签到。
heybox_auth.txt 每行一个账号的 Cookie，格式：
  pkey=xxx;x_xhh_tokenid=xxx;imei=xxx;device_info=xxx;os_version=16;dw=411;channel=xxx;
这个文件已被 .gitignore 排除，不会上传。
*/
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const AUTH_FILE = path.join(__dirname, "heybox_auth.txt");

if (!fs.existsSync(AUTH_FILE)) {
  console.error("[错误] 未找到 heybox_auth.txt");
  console.error("请把从手机上抓到的 Cookie 整行粘贴进这个文件，保存后再运行。");
  process.exit(1);
}

const lines = fs
  .readFileSync(AUTH_FILE, "utf8")
  .split(/\r?\n/)
  .map((s) => s.trim())
  .filter((s) => s && !s.startsWith("#"));

if (!lines.length) {
  console.error("[错误] heybox_auth.txt 是空的，请粘贴 Cookie。");
  process.exit(1);
}

const joined = lines.join("\n");
if (!/pkey=/.test(joined) || !/x_xhh_tokenid=/.test(joined)) {
  console.error("[错误] Cookie 缺少 pkey 或 x_xhh_tokenid，请重新抓取完整 Cookie。");
  console.error("提示：只把 Cookie 这一整段粘进来，不要带 'Cookie:' 前缀，也不要带引号。");
  process.exit(1);
}

console.log(`[信息] 检测到 ${lines.length} 个账号配置，开始执行签到...\n`);

const child = spawn(process.execPath, [path.join(__dirname, "heybox_sign.js")], {
  stdio: "inherit",
  env: { ...process.env, heybox_ck: joined },
});

child.on("exit", (code) => {
  console.log(`\n[信息] 脚本退出码 = ${code}`);
  if (code !== 0) {
    console.log("如果日志里出现 relogin / 登录态失效，说明 pkey 过期，需要重新抓包。");
    console.log("如果是某个分享任务超时，签到通常已经成功，看日志里的「签到」那一行即可。");
  }
  process.exit(code === 0 ? 0 : 1);
});
