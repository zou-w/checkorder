import { calculateTowerValue } from "./Tools/productUnits.js";
import { readExcel, writeNewExcel } from "./Tools/getExcel.js";
import {
  filterRentedOrders,
  groupAndAggregate,
  calculateAndCompare,
} from "./Tools/calculateTowerValues.js";
import { FILE_CONFIG, SEQUENCE_MAPPING } from "./Constant.js";

// 添加结果写入Excel函数
function writeResultExcel(data, outputPath) {
  const headers = [
    { header: "站址编码", key: "siteCode" },
    { header: "运营商", key: "operator" },
    { header: "系统计算值", key: "systemValue" },
    { header: "合同值", key: "contractValue" },
    { header: "差异", key: "difference" },
  ];

  writeExcel(data, headers, outputPath);
}

// ---------------------- 主流程 ----------------------
async function main() {
  try {
    console.log("1. 读取Excel（按序列编号映射字段）...");
    const rawData = readExcel(FILE_CONFIG.inputPath, SEQUENCE_MAPPING);
    console.log(`成功读取 ${rawData.length} 条有效数据`);

    console.log("2. 筛选已起租订单...");
    const filteredData = filterRentedOrders(rawData);

    console.log("3. 按站址+运营商分组聚合...");
    const groupedData = groupAndAggregate(filteredData);
    console.log(`聚合为 ${groupedData.length} 个分组`);

    console.log("4. 计算并比对结果...");
    const resultData = calculateAndCompare(groupedData, calculateTowerValue);

    console.log("5. 生成结果Excel...");
    writeNewExcel(resultData, FILE_CONFIG.outputPath);

    console.log("\n✅ 全部流程完成！");
  } catch (error) {
    console.error("\n❌ 处理失败：", error.message);
  }
}

// 执行主函数
main().catch(console.error);
