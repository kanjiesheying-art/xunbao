/* 「逐风计划」寻宝网站总配置 —— 部署时只需改这一个文件 */
window.SITE = {
  // 部署时改成你的真实域名（带 https://，末尾不要加斜杠），如 https://hunt.你的域名.com
  BASE_URL: "https://kanjiesheying-art.github.io/xunbao",
  // 终点开箱密码（改成图纸背面实际写的密码）
  FINAL_PASSWORD: "ZHUIFENG2027",
  // 每关 -> 下一关的通关口令（上一关线索得到的关键词）
  ANSWERS: {
    "level1": "四号楼413教室",
    "level2": "体育馆",
    "level3": "物理实验室",
    "level4": "体育馆",
    "level5": "天空之镜"
  },
  // 每关通关后获得的碎片卡页面（背面显示密码的一段）
  FRAGMENTS: {
    "level1": "frag1",
    "level2": "frag2",
    "level3": "frag3",
    "level4": "frag4",
    "level5": "frag5"
  }
};
