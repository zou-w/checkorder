import path from "path";

const SEQUENCE_MAPPING = {
  12: "siteCode", // 序列1 → 站址编码
  4: "operator", // 序列2 → 运营商
  2: "orderStatus", // 序列3 → 订单状态
  38: "towerType", // 序列4 → 铁塔种类
  65: "antenna1", // 序列5 → 产品单元1_天线数量
  66: "system1", // 序列6 → 产品单元1_计费系统数
  71: "antenna2", // 序列7 → 产品单元2_天线数量
  72: "system2", // 序列8 → 产品单元2_计费系统数
  77: "antenna3", // 序列9 → 产品单元3_天线数量
  78: "system3", // 序列10 → 产品单元3_计费系统数
  100: "productUnit", // 序列11 → 产品单元数
};

// 文件路径配置
const FILE_CONFIG = {
  inputPath: path.resolve("./template/test.xlsx"), // 你的Excel路径
  outputPath: path.resolve("./template/tower-check-result.xlsx"), // 结果输出路径
};

export { FILE_CONFIG, SEQUENCE_MAPPING };
