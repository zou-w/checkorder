// ---------------------- 2. 读取Excel（核心修改：按序列编号映射字段） ----------------------
/**
 * 读取Excel并按序列编号映射字段
 * @param {string} filePath - Excel路径
 * @param {object} sequenceMapping - 序列编号→字段用途的映射（如 {1: 'siteCode', 5: 'antenna1'}）
 * @returns {Array} 映射后的数据（每个对象的key为字段用途，如 siteCode、operator）
 */
import XLSX from "xlsx";
export function readExcel(filePath, sequenceMapping) {
  try {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // 处理合并单元格（不变）
    if (worksheet.merges && worksheet.merges.length > 0) {
      worksheet.merges.forEach((merge) => {
        const { s, e } = merge;
        const mainCell = XLSX.utils.encode_cell(s);
        const mainValue = worksheet[mainCell]?.v;
        for (let r = s.r; r <= e.r; r++) {
          for (let c = s.c; c <= e.c; c++) {
            const cell = XLSX.utils.encode_cell({ r, c });
            worksheet[cell] = worksheet[cell] || {};
            worksheet[cell].v = mainValue;
          }
        }
      });
    }

    // 转换为二维数组（header: 1 表示第一行为表头，即序列编号行）
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    if (jsonData.length <= 1)
      throw new Error("Excel为空或仅含表头（序列编号行）");

    // 提取序列编号行（第一行，即表头），并转换为“列索引→序列编号”的映射
    const sequenceRow = jsonData[0]; // 第一行是序列编号（如 [1,2,3,...,11]）
    const colIndexToSequence = {}; // key: 列索引（0,1,2...），value: 序列编号（1,2,3...）
    sequenceRow.forEach((seq, colIndex) => {
      const seqNum = parseInt(seq?.toString().trim(), 10);
      if (!isNaN(seqNum)) {
        colIndexToSequence[colIndex] = seqNum;
      }
    });

    // 转换数据：按序列编号映射为指定字段用途
    const mappedData = jsonData.slice(1).map((row) => {
      const rowObj = {};
      // 遍历每一列，通过“列索引→序列编号→字段用途”映射
      Object.entries(colIndexToSequence).forEach(([colIndex, seqNum]) => {
        const fieldPurpose = sequenceMapping[seqNum]; // 从配置获取字段用途（如 siteCode）
        if (fieldPurpose) {
          // 只保留配置中有的字段用途
          rowObj[fieldPurpose] = row[colIndex] ?? null; // 空值处理为null
        }
      });
      return rowObj;
    });

    // 过滤空行（所有字段都为null的行）
    const validData = mappedData.filter((row) =>
      Object.values(row).some((value) => value !== null && value !== "")
    );
    if (validData.length === 0) throw new Error("Excel无有效数据行");

    return validData;
  } catch (error) {
    throw new Error(`读取Excel失败：${error.message}`);
  }
}
// ---------------------- 3. 生成结果Excel（调整表头） ----------------------
export function writeResultExcel(resultData, outputPath) {
  try {
    // 新增“分组内订单数”“原产品单元数总和”，删除旧的“原产品单元数”
    // 表头（与修改后的对象键内容一致）
    const headers = [
      "站址编码",
      "运营商",
      "铁塔种类",
      "映射类型",
      "总天线数量(个)",
      "总计费系统数(个)",
      "分组内订单数",
      "原产品单元数总和",
      "计算结果",
      "比对结论",
      "异常原因",
    ];

    // 调整Excel行数据，适配新表头
    const excelRows = [
      headers,
      ...resultData.map((row) => [
        row.站址编码,
        row.运营商,
        row.铁塔种类,
        row.映射类型,
        row["总天线数量(个)"],
        row["总计费系统数(个)"],
        row.分组内订单数,
        row.原产品单元数总和,
        row.计算结果 ?? "",
        row.比对结论,
        row.异常原因 ?? "",
      ]),
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(excelRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "比对结果");
    XLSX.writeFile(workbook, outputPath);

    console.log(`结果已保存：${path.resolve(outputPath)}`);
    const total = resultData.length;
    const consistent = resultData.filter((r) => r.比对结论 === "一致").length;
    const inconsistent = resultData.filter(
      (r) => r.比对结论 === "不一致"
    ).length;
    const error = resultData.filter((r) => r.比对结论 === "异常").length;
    console.log(
      `统计：总分组${total} | 一致${consistent} | 不一致${inconsistent} | 异常${error}`
    );
  } catch (error) {
    throw new Error(`生成Excel失败：${error.message}`);
  }
}
