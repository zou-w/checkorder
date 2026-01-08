import { groundTowerTests, otherTowerTests } from "./testData.js";
// 运行测试
function runTests() {
  console.log("=== 普通地面塔测试 ===");
  groundTowerTests.forEach((test, index) => {
    try {
      const result = calculateTowerValue("normal", test.sets, test.pairs);
      const passed = result === test.expected;
      console.log(
        `测试 ${index + 1}: ${passed ? "通过" : "失败"} - 套数: ${
          test.sets
        }, 副数: ${test.pairs}, 预期: ${test.expected}, 实际: ${result}`
      );
    } catch (error) {
      console.log(`测试 ${index + 1}: 错误 - ${error.message}`);
    }
  });

  console.log("\n=== 其他塔类测试 ===");
  otherTowerTests.forEach((test, index) => {
    try {
      const result = calculateTowerValue("other", test.sets, test.pairs);
      const passed = result === test.expected;
      console.log(
        `测试 ${index + 1}: ${passed ? "通过" : "失败"} - 套数: ${
          test.sets
        }, 副数: ${test.pairs}, 预期: ${test.expected}, 实际: ${result}`
      );
    } catch (error) {
      console.log(`测试 ${index + 1}: 错误 - ${error.message}`);
    }
  });
}

export { runTests };
