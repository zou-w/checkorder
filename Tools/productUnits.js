/**
 * 计算塔类数值
 * @param {string} type - 塔类型，可选值：'ground'（普通地面塔）、'other'（其他塔类）
 * @param {number} sets - 套数
 * @param {number} pairs - 副数
 * @returns {number} 计算结果，保留1位小数
 */
export function calculateTowerValue(type, sets, pairs) {
  try {
    // 参数校验
    if (typeof sets !== "number" || sets < 0 || !Number.isInteger(sets)) {
      throw new Error("套数必须是大于等于0的整数");
    }
    if (typeof pairs !== "number" || pairs < 0 || !Number.isInteger(pairs)) {
      throw new Error("副数必须是大于等于0的整数");
    }

    // 0副场景处理
    if (pairs === 0) {
      if (type === "other") {
        return { result: parseFloat((0.1 * sets).toFixed(1)), error: null };
      } else if (type === "normal") {
        return {
          result:
            sets <= 2 ? 0.1 : parseFloat((0.1 + 0.1 * (sets - 2)).toFixed(1)),
          error: null,
        };
      }
    }

    // 非0副场景基础配置
    let baseValue, baseSets, basePairs;
    if (type === "normal") {
      baseValue = 1;
      baseSets = 2;
      basePairs = 6;
    } else if (type === "other") {
      baseValue = 1;
      baseSets = 1;
      basePairs = 3;
    } else {
      throw new Error("铁塔类型仅支持 'normal'（普通地面塔）、'other'（其他）");
    }

    // 计算逻辑
    const extraPairs = Math.max(0, pairs - basePairs);
    const adjustedPairs = Math.ceil(extraPairs / 3);
    const pairsAddition = adjustedPairs * 0.3;
    const extraSets = Math.max(0, sets - adjustedPairs - baseSets);
    const setsAddition = extraSets > 0 ? extraSets * 0.1 : 0;
    const result =
      Math.round((baseValue + setsAddition + pairsAddition) * 10) / 10;

    return { result, error: null };
  } catch (error) {
    return { result: null, error: error.message };
  }
}
