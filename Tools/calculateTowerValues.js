// ---------------------- 1. 筛选已起租订单（不变） ----------------------
export function filterRentedOrders(rawData) {
  const filtered = rawData.filter((row) => {
    const orderStatus = row.orderStatus?.toString().trim();
    return orderStatus === "已起租";
  });
  if (filtered.length === 0) throw new Error("无「已起租」状态的订单");
  console.log(`筛选出 ${filtered.length} 条已起租订单`);
  return filtered;
}

// ---------------------- 2. 分组聚合（核心修改：新增产品单元数求和） ----------------------
export function groupAndAggregate(filteredData) {
  const groupMap = {};

  filteredData.forEach((row) => {
    // 1. 按“站址编码+运营商”分组
    const siteCode = row.siteCode?.toString().trim();
    const operator = row.operator?.toString().trim();
    if (!siteCode || !operator) {
      console.warn(
        `跳过无效数据（站址编码/运营商为空）：${JSON.stringify(row)}`
      );
      return;
    }
    const groupKey = `${siteCode}-${operator}`;

    // 2. 初始化分组（新增“原产品单元数总和”字段）
    if (!groupMap[groupKey]) {
      groupMap[groupKey] = {
        站址编码: siteCode,
        运营商: operator,
        铁塔种类: row.towerType?.toString().trim() || "未知",
        原产品单元数总和: 0, // 新增：累加分组内所有产品单元数
        总天线数量: 0,
        总计费系统数: 0,
        数据行数: 0, // 统计分组内订单条数
        产品单元数无效行数: 0, // 统计产品单元数非数字的行数
      };
    }
    const group = groupMap[groupKey];
    group.数据行数 += 1;

    // 3. 累加天线数量（3个单元）
    const antennaFields = ["antenna1", "antenna2", "antenna3"];
    antennaFields.forEach((field) => {
      const value = Number(row[field]);
      if (!isNaN(value)) group.总天线数量 += value;
    });

    // 4. 累加计费系统数（3个单元）
    const systemFields = ["system1", "system2", "system3"];
    systemFields.forEach((field) => {
      const value = Number(row[field]);
      if (!isNaN(value)) group.总计费系统数 += value;
    });

    // 5. 累加产品单元数（核心修改：对每条订单的产品单元数求和）
    const productUnit = Number(row.productUnit);
    if (!isNaN(productUnit) && productUnit >= 0) {
      group.原产品单元数总和 += productUnit;
    } else {
      group.产品单元数无效行数 += 1; // 统计无效数据（非数字/负数）
    }

    // 6. 仅保留铁塔种类一致性检查（删除产品单元数一致性检查）
    const currentTowerType = row.towerType?.toString().trim() || "未知";
    if (group.铁塔种类 !== currentTowerType) {
      group.铁塔种类 = `不一致（${group.铁塔种类}/${currentTowerType}）`;
    }
  });

  // 处理数值：取整（天线/计费系统数）、保留1位小数（产品单元数总和，避免累加精度问题）
  return Object.values(groupMap).map((group) => ({
    ...group,
    总天线数量: Math.round(group.总天线数量),
    总计费系统数: Math.round(group.总计费系统数),
    原产品单元数总和: parseFloat(group.原产品单元数总和.toFixed(1)),
  }));
}

// ---------------------- 3. 计算与比对（适配产品单元数总和） ----------------------
export function calculateAndCompare(groupedData, calculateFn) {
  return groupedData.map((group) => {
    // 1. 铁塔类型映射与异常检查
    let mapType = "other";
    if (group.铁塔种类.includes("普通地面塔")) {
      mapType = "normal";
    } else if (group.铁塔种类.includes("不一致")) {
      return {
        ...group,
        映射类型: "异常",
        计算结果: null,
        比对结论: "异常",
        异常原因: "分组内铁塔种类不一致，无法计算",
      };
    }

    // 2. 检查产品单元数总和是否有效（若所有行都无效，无法比对）
    if (group.产品单元数无效行数 === group.数据行数) {
      return {
        ...group,
        映射类型: mapType,
        计算结果: null,
        比对结论: "异常",
        异常原因: "分组内所有订单的产品单元数均为非数字/负数，无法求和比对",
      };
    }

    // 3. 调用计算函数（套数=总计费系统数，副数=总天线数量）
    const { result: calcResult, error: calcError } = calculateFn(
      mapType,
      group.总计费系统数,
      group.总天线数量
    );
    if (calcError) {
      return {
        ...group,
        映射类型: mapType,
        计算结果: null,
        比对结论: "异常",
        异常原因: `计算失败：${calcError}`,
      };
    }

    // 4. 比对“计算结果”与“产品单元数总和”（浮点数精度：差值<0.01视为一致）
    const isConsistent = Math.abs(calcResult - group.原产品单元数总和) < 0.01;
    const inconsistentReason = isConsistent
      ? null
      : `计算结果${calcResult} ≠ 产品单元数总和${group.原产品单元数总和}`;

    // 5. 补充无效数据提示（若部分行产品单元数无效）
    const extraTip =
      group.产品单元数无效行数 > 0
        ? `（注：${group.产品单元数无效行数}条订单的产品单元数为非数字/负数，未参与求和）`
        : "";

    return {
      站址编码: group.站址编码,
      运营商: group.运营商,
      铁塔种类: group.铁塔种类,
      映射类型: mapType,
      "总天线数量(个)": group.总天线数量, // 正确：加引号
      "总计费系统数(个)": group.总计费系统数, // 正确：加引号
      分组内订单数: group.数据行数,
      原产品单元数总和: group.原产品单元数总和,
      计算结果: calcResult,
      比对结论: isConsistent ? "一致" : "不一致",
      异常原因: inconsistentReason
        ? `${inconsistentReason}${extraTip}`
        : extraTip || null,
    };
  });
}
