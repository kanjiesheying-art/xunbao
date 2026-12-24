/* ===== 散码积分 · 总配置（只改这里，其它文件不用动） ===== */
window.SANMA_CONFIG = {
  // 你部署后的访问域名，必须以 / 结尾。改完后 print.html 打印出的二维码会自动指向它。
  BASE_URL: "https://kanjiesheying-art.github.io/xunbao/sanma/",

  // 计数后端地址：解决“第N个发现者”与“同一人反复刷同一码”的全局判定。
  // 部署好 Cloudflare Worker（见 README 第六节）后把地址粘贴到这里；
  // 暂时不配后端、只想本机演示，就把 BACKEND_URL 留成空字符串 ""，会自动进入纯本地兜底模式。
  BACKEND_URL: "",

  // 模式：server = 用后端做全局计数与防刷（正式活动推荐）；local = 纯浏览器本地计数（仅演示/备份）。
  // 留空则按 BACKEND_URL 是否为空自动判断。
  MODE: "",

  // 散落校园的 20 个空码编号。每张二维码 = BASE_URL + scan.html?c=编号
  CODES: ["A01", "A02", "A03", "A04", "A05", "A06", "A07", "A08", "A09", "A10", "A11", "A12", "A13", "A14", "A15", "A16", "A17", "A18", "A19", "A20"],

  // 每个不同码的积分
  POINTS_PER_CODE: 1
};
