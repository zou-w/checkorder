import { calculateTowerValue } from "./Tools/productUnits.js";
import { readExcel, writeResultExcel } from "./Tools/getExcel.js";
import {
  filterRentedOrders,
  groupAndAggregate,
  calculateAndCompare,
} from "./Tools/calculateTowerValues.js";
import { FILE_CONFIG, SEQUENCE_MAPPING } from "./Constant.js";

// ---------------------- 主流程 ----------------------
async function main() {
  try {
    console.log("1. 读取Excel（按序列编号映射字段）...");
    // 调用readExcel时，传入序列映射配置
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
    writeResultExcel(resultData, FILE_CONFIG.outputPath);

    console.log("\n✅ 全部流程完成！");
  } catch (error) {
    console.error("\n❌ 处理失败：", error.message);
  }
}

main();
