/**
 * 3. 核心函数：读取Excel并按序列编号映射字段
 * @param {string} filePath - Excel本地路径（相对/绝对）
 * @param {object} sequenceMapping - 序列编号→字段的映射对象
 * @returns {Array} 映射后的结构化数据
 */
import XLSX from "xlsx";
import path from "path"; // 引入path模块，用于处理文件路径

//读取文件
export function readExcel(filePath, sequenceMapping) {
  try {
    // 解析文件路径（避免相对路径问题）
    const absolutePath = path.resolve(filePath);
    console.log(`开始读取Excel文件：${absolutePath}`);

    // 读取Excel工作簿
    const workbook = XLSX.readFile(absolutePath);
    const sheetName = workbook.SheetNames[0]; // 取第一个sheet
    const worksheet = workbook.Sheets[sheetName];

    // 处理合并单元格（关键：保证合并单元格值继承）
    if (worksheet.merges && worksheet.merges.length > 0) {
      worksheet.merges.forEach((merge) => {
        const { s, e } = merge; // 合并单元格的起始/结束位置
        const mainCell = XLSX.utils.encode_cell(s);
        const mainValue = worksheet[mainCell]?.v; // 合并单元格的主值

        // 遍历合并区域，为所有子单元格填充主值
        for (let r = s.r; r <= e.r; r++) {
          for (let c = s.c; c <= e.c; c++) {
            const cell = XLSX.utils.encode_cell({ r, c });
            worksheet[cell] = worksheet[cell] || {};
            worksheet[cell].v = mainValue;
          }
        }
      });
    }

    // 转换为二维数组（header:1 表示第一行是序列编号表头）
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    if (jsonData.length <= 1) {
      throw new Error("Excel为空或仅含序列编号表头，无数据行");
    }

    // 构建「列索引→序列编号」的映射（第一行是序列编号）
    const sequenceRow = jsonData[0]; // 第一行数据：[1,2,3,...,58,...,227]
    const colIndexToSequence = {};
    sequenceRow.forEach((seq, colIndex) => {
      // 处理可能的格式问题（如数字/字符串混合）
      const seqNum = parseInt(seq?.toString().trim(), 10);
      if (!isNaN(seqNum)) {
        colIndexToSequence[colIndex] = seqNum;
      }
    });

    // 转换数据：按序列编号映射为业务字段
    const mappedData = jsonData.slice(1).map((row, rowIndex) => {
      const rowObj = {};
      // 遍历每一列，通过「列索引→序列编号→业务字段」映射
      Object.entries(colIndexToSequence).forEach(([colIndex, seqNum]) => {
        const fieldKey = sequenceMapping[seqNum];
        if (fieldKey) {
          // 空值统一处理为null，保证数据格式一致
          rowObj[fieldKey] = row[colIndex] ?? null;
        }
      });
      // 补充行号（便于定位错误行）
      rowObj.rowNumber = rowIndex + 2; // 表头是第1行，数据行从第2行开始
      return rowObj;
    });

    // 过滤空行（所有字段都为null/空的行）
    const validData = mappedData.filter((row) =>
      Object.values(row).some(
        (val) => val !== null && val !== "" && val !== undefined
      )
    );

    if (validData.length === 0) {
      throw new Error("Excel中无有效数据行");
    }

    console.log(`Excel读取成功，有效数据行数：${validData.length}`);
    return validData;
  } catch (error) {
    throw new Error(`读取Excel失败：${error.message}`);
  }
}

// ===================== 3. 核心：生成新Excel函数 =====================
/**
 * 生成新的Excel文件
 * @param {Array} processedData - 处理后的结构化数据（对象数组）
 * @param {string} outputPath - 新Excel的输出路径（如 ./output/处理后数据.xlsx）
 * @param {Array} customHeaders - 自定义表头（可选，默认取数据的key）
 */
export function writeNewExcel(processedData, outputPath, customHeaders = []) {
  try {
    // 解析输出路径（确保绝对路径）
    const absoluteOutputPath = path.resolve(outputPath);

    // 步骤1：定义表头（优先使用自定义表头，否则自动提取数据的key）
    let headers = [];
    if (customHeaders.length > 0) {
      headers = customHeaders;
    } else if (processedData.length > 0) {
      // 自动提取第一个数据对象的key作为表头
      headers = Object.keys(processedData[0]);
    } else {
      throw new Error("无数据可生成Excel");
    }

    // 步骤2：将结构化数据转换为二维数组（[表头, 数据行1, 数据行2...]）
    const excelData = [
      headers, // 第一行：表头
      ...processedData.map((row) => {
        // 按表头顺序提取每一行的数据（保证列对齐）
        return headers.map((header) => row[header] ?? "");
      }),
    ];

    // 步骤3：创建工作表和工作簿
    const worksheet = XLSX.utils.aoa_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();

    // 步骤4：将工作表添加到工作簿（自定义sheet名称）
    XLSX.utils.book_append_sheet(workbook, worksheet, "处理后数据");

    // 步骤5：写入文件
    XLSX.writeFile(workbook, absoluteOutputPath);

    console.log(`✅ 新Excel生成成功！路径：${absoluteOutputPath}`);
    return absoluteOutputPath;
  } catch (error) {
    throw new Error(`生成Excel失败：${error.message}`);
  }
}
