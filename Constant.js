import path from "path";

const SEQUENCE_MAPPING = {
  // 1-24: 基础信息
  1: "serialNumber", // 序号
  2: "orderStatus", // 订单状态
  3: "orderNumber", // 订单号
  4: "operator", // 运营商
  5: "province", // 省份
  6: "city", // 地市
  7: "district", // 区县
  8: "isHighSpeedRailOrSubwayProject", // 是否属于高铁或地铁项目
  9: "railProjectName", // 所属高铁或地铁项目名称
  10: "operatorSiteName", // 运营商站址名称
  11: "towerSiteName", // 铁塔站址名称
  12: "siteCode", // 站址编码
  13: "siteBelongCity", // 站址归属地市（应收数据归属地市）
  14: "operatorOwnPhysicalSiteCode", // 运营商自有物理站址编码
  15: "mergedDemandOrderNumber", // 合并需求单号
  16: "orderAttribute", // 订单属性
  17: "demandBatch", // 需求批次
  18: "projectConstructionStatus", // 项目建设状态
  19: "sceneDivision", // 场景划分
  20: "constructionMethod", // 建设方式
  21: "propertyRightAttribute", // 产权属性
  22: "originalPropertyUnit", // (原)产权单位
  23: "maintenanceServiceLevel", // 维护服务等级
  24: "isAccessSiteAt0To6", // 0-6点是否上站

  // 25-28: 站点位置情况
  25: "longitude", // 经度
  26: "latitude", // 纬度
  27: "detailedAddress", // 详细地址
  28: "isShareExistingSite", // 是否共享已有站址

  // 29-33: 共享用户情况
  29: "originalOperatorCount", // 原有运营商数(户)
  30: "originalSpecificOperators", // 原有具体运营商
  31: "newlyAddedOperatorCount", // 本次新增运营商数(户)
  32: "newlyAddedSpecificOperators", // 新增具体运营商
  // ===== 基础信息/交付信息/铁塔/机房/BBU/RRU 参数（33-51列）=====
  33: "deliveryTimeRequirement", // 交付时间要求
  34: "actualDeliveryTime", // 实际交付时间
  35: "shouldStartLeaseTime", // 应起租时间
  36: "deliveryAcceptanceResult", // 交付验收结果
  37: "towerCode", // 铁塔编码（铁塔参数）
  38: "towerType", // 铁塔种类（铁塔参数）
  39: "towerName", // 铁塔名称（铁塔参数）
  40: "isTowerFirstHome", // 塔是否首家（铁塔参数）
  41: "towerHeight", // 铁塔高度(米)（铁塔参数）
  42: "platformOrFloorCount", // 平台或平层数量(个)（铁塔参数）
  43: "machineRoomCode", // 机房编码（机房参数）
  44: "machineRoomType", // 机房类型（机房参数）
  45: "machineRoomName", // 机房名称（机房参数）
  46: "isMachineRoomFirstHome", // 机房是否首家（机房参数）
  47: "providedMachinePositionCount", // 提供机位数(个)（机房参数）
  48: "systemCount", // 系统数(个)（BBU参数）
  49: "bbuCount", // BBU数(个)（BBU参数）
  50: "rruCount", // RRU数(个)（RRU参数）
  51: "rruPowerSupplyMethod", // RRU供电方式（RRU参数）

  // ===== 产品配置 + 电力引入资源信息（52-62列）=====
  52: "productConfiguration", // 产品配置
  53: "powerIntroductionResourceCode", // 电力引入资源编码（电力引入资源信息）
  54: "powerIntroductionResourceType", // 电力引入资源类型（电力引入资源信息）
  55: "powerIntroductionResourceName", // 电力引入资源名称（电力引入资源信息）
  56: "providedCustomerTotalPowerConsumption", // 提供客户总功耗（KW）（电力引入资源信息）
  57: "powerIntroductionMethod", // 电力引入方式（电力引入资源信息）
  58: "batteryExtraGuaranteeDuration", // 蓄电池额外保障时长（小时）（电力引入资源信息）
  59: "actualWindPressureCoefficient", // 实际风压系数（电力引入资源信息）
  60: "billingWindPressureCoefficient", // 算费风压系数（电力引入资源信息）
  61: "isEquippedWithOilGeneratorCondition", // 是否具备油机发电条件（电力引入资源信息）
  62: "isSelectPowerGenerationService", // 是否选择发电服务（电力引入资源信息）

  // ===== 铁塔产品单元1（63-70列）=====
  63: "systemName1", // 系统名称（铁塔产品单元1）
  64: "antennaHeight1", // 天线挂高(米)（铁塔产品单元1）
  65: "antennaCount1", // 天线数量(个)（铁塔产品单元1）
  66: "billingSystemCount1", // 计费系统数(个)（铁塔产品单元1）
  67: "isBBUIncreaseSpace1", // BBU是否增加占用空间（铁塔产品单元1）
  68: "isRRUOnTower1", // RRU是否上塔（铁塔产品单元1）

  // ===== 铁塔产品单元2（69-76列）=====
  69: "systemName2", // 系统名称（铁塔产品单元2）
  70: "antennaHeight2", // 天线挂高(米)（铁塔产品单元2）
  71: "antennaCount2", // 天线数量(个)（铁塔产品单元2）
  72: "billingSystemCount2", // 计费系统数(个)（铁塔产品单元2）
  73: "isBBUIncreaseSpace2", // BBU是否增加占用空间（铁塔产品单元2）
  74: "isRRUOnTower2", // RRU是否上塔（铁塔产品单元2）

  // ===== 铁塔产品单元3（77-80列）=====
  75: "systemName3", // 系统名称（铁塔产品单元3）
  76: "antennaHeight3", // 天线挂高(米)（铁塔产品单元3）
  77: "antennaCount3", // 天线数量(个)（铁塔产品单元3）
  78: "billingSystemCount3", // 计费系统数(个)（铁塔产品单元3）
  79: "isBBUIncreaseSpace3", // BBU是否增加占用空间（铁塔产品单元3）
  80: "isRRUOnTower3", // RRU是否上塔（铁塔产品单元3）

  // ===== WLAN/微波天线（81-82列）=====
  81: "wlanAntennaHeight", // WLAN天线_天线挂高(米)
  82: "microwaveAntennaHeight", // 微波天线_天线挂高(米)

  // 83-99: 时间节点与备注
  83: "demandProposeTime", // 需求提出时间
  84: "actualDemandProposeTime", // 实际需求提出时间
  85: "demandUndertakeTime", // 需求承接时间
  86: "orderConfirmTime", // 订单确认时间
  87: "actualOrderConfirmTime", // 实际订单确认时间
  88: "projectInitiationTime", // 立项时间
  89: "completionCancellationTime", // 完工/销项时间
  90: "firstServiceStartDate", // 首次服务起始日期
  91: "serviceOpeningOperationTime", // 服务开通操作时间
  92: "agreementExpirationTime", // 协议失效时间
  93: "agreementNumber", // 协议编号
  94: "operatorDemandProposeRemarks", // 运营商需求提出备注
  95: "remarksOrderPreparation", // 备注-订单编制
  96: "isFirstHome", // 是否首家
  97: "remarksLeaseChange", // 备注-起租后变更
  98: "serviceTerminationTime", // 服务终止时间
  99: "terminationOperationTime", // 终止操作时间

  // 100-183: 费用信息（单位：元/年）
  100: "productUnitCount", // 产品单元数
  101: "towerSharingDiscount", // 铁塔共享折扣
  102: "towerConstructionCost", // 铁塔建造成本
  103: "isTowerCostCustomSharingDiscount", // 铁塔建造成本是否自定义共享折扣
  104: "towerCostCustomSharingStartDate", // 铁塔建造成本自定义共享开始时间
  105: "towerCostCustomSharingEndDate", // 铁塔建造成本自定义共享结束时间
  106: "towerCostAnnualStandardUnitPrice", // [铁塔成本年标准单价]
  107: "towerConstructionCostOriginalValue", // [铁塔建造成本原始值]
  108: "isMachineRoomCostCustomSharingDiscount", // 机房建造成本是否自定义共享折扣
  109: "machineRoomCostCustomSharingStartDate", // 机房建造成本自定义共享开始时间
  110: "machineRoomCostCustomSharingEndDate", // 机房建造成本自定义共享结束时间
  111: "machineRoomSharingDiscount", // 机房共享折扣
  112: "machineRoomConstructionCost", // 机房建造成本
  113: "machineRoomCostAnnualStandardUnitPrice", // [机房成本年标准单价]
  114: "machineRoomConstructionCostOriginalValue", // [机房建造成本原始值]
  115: "supportingSharingDiscount", // 配套共享折扣
  116: "supportingCost", // 配套成本
  117: "supportingAnnualStandardUnitPrice", // [配套年标准单价]
  118: "supportingConstructionCostOriginalValue", // [配套建造成本原始值]
  119: "isSupportingCostCustomSharingDiscount", // 配套成本是否自定义共享折扣
  120: "supportingCostCustomSharingStartDate", // 配套成本自定义共享开始时间
  121: "supportingCostCustomSharingEndDate", // 配套成本自定义共享结束时间
  122: "maintenanceFeeSharingDiscount", // 维护费共享折扣
  123: "maintenanceFeeMode", // 维护费模式
  124: "maintenanceFee", // 维护费
  125: "maintenanceFeeAnnualStandardUnitPrice", // [维护费年标准单价]
  126: "maintenanceFeeOriginalValue", // [维护费原始值]
  127: "isMaintenanceFeeCustomSharingDiscount", // 维护费是否自定义共享折扣
  128: "maintenanceFeeCustomSharingStartDate", // 维护费自定义共享开始时间
  129: "maintenanceFeeCustomSharingEndDate", // 维护费自定义共享结束时间
  130: "bbuInstallInTowerRoomFee", // BBU安装在铁塔机房费用
  131: "benchmarkPrice", // 基准价格
  132: "benchmarkPriceAnnualStandardUnitPrice", // [基准价格年标准单价]
  133: "siteFeeMode", // 场地费模式
  134: "siteFeeSharingDiscount", // 场地费共享折扣
  135: "isSiteFeeParticipateInSharing", // 场地费是否参与共享
  136: "siteFeeIncludingOthers", // 场地费（含其他）
  137: "siteFeeAnnualStandardUnitPrice", // [场地费年标准单价]
  138: "siteFeeOriginalValue", // [场地费原始值]
  139: "isSiteFeeCustomSharingDiscount", // 场地费是否自定义共享折扣
  140: "siteFeeCustomSharingStartDate", // 场地费自定义共享开始时间
  141: "siteFeeCustomSharingEndDate", // 场地费自定义共享结束时间
  142: "powerIntroductionFeeMode", // 电力引入费模式
  143: "powerIntroductionFeeSharingDiscount", // 电力引入费共享折扣
  144: "isPowerIntroductionFeeParticipateInSharing", // 电力引入费是否参与共享
  145: "powerIntroductionFeeIncludingOthers", // 电力引入费（含其他）
  146: "powerIntroductionFeeAnnualStandardUnitPrice", // [电力引入费年标准单价]
  147: "powerIntroductionFeeOriginalValue", // [电力引入费原始值]
  148: "productPrice", // 产品价格
  149: "isPowerIntroductionFeeCustomSharingDiscount", // 电力引入费是否自定义共享折扣
  150: "powerIntroductionFeeCustomSharingStartDate", // 电力引入费自定义共享开始时间
  151: "powerIntroductionFeeCustomSharingEndDate", // 电力引入费自定义共享结束时间
  152: "electricityServiceFeeMode", // 用电服务费模式
  153: "electricityServiceFee", // 用电服务费
  154: "electricityServiceFeeOriginalValue", // [用电服务费原始值]
  155: "oilGeneratorPowerGenerationFeeMode", // 油机发电费模式
  156: "oilGeneratorPowerGenerationFee", // 油机发电费
  157: "oilGeneratorPowerGenerationFeeOriginalValue", // [油机发电费原始值]
  158: "batteryExtraGuaranteeFee", // 蓄电池额外保障费
  159: "batteryExtraGuaranteeFeeOriginalValue", // [蓄电池额外保障费原始值]
  160: "highLevelExtraServiceFee", // 高等级额外服务费
  161: "highLevelExtraServiceFeeOriginalValue", // [高等级额外服务费原始值]
  162: "otherDiscountRruPreferential", // 其他折扣（RRU优惠）
  163: "otherFeeMode", // 其他费用模式
  164: "otherFee", // 其他费用
  165: "otherFeeOriginalValue", // [其他费用原始值]
  166: "microwave", // 微波
  167: "microwaveOriginalValue", // [微波原始值]
  168: "wlan", // WLAN
  169: "wlanOriginalValue", // [WLAN原始值]
  170: "otherFeeSiteFee", // 其他费用-场地费
  171: "otherFeeSiteFeeOriginalValue", // [其他费用-场地费原始值]
  172: "otherFeePowerIntroductionFee", // 其他费用-电力引入费
  173: "otherFeePowerIntroductionFeeOriginalValue", // [其他费用-电力引入费原始值]
  174: "otherFeeOilGeneratorFee", // 其他费用-油机发电费
  175: "otherFeeOilGeneratorFeeOriginalValue", // [其他费用-油机发电费原始值]
  176: "otherFeeElectricityServiceFee", // 其他费用-用电服务费
  177: "otherFeeElectricityServiceFeeOriginalValue", // [其他费用-用电服务费原始值]
  178: "otherFeeMaintenanceFee", // 其他费用-维护费
  179: "otherFeeMaintenanceFeeOriginalValue", // [其他费用-维护费原始值]
  180: "totalFee", // 总费用
  181: "isPropertySystemAnnualRentSync", // 物业系统年场租及财务系统无形资产摊销是否同步
  182: "isFinancialSystemSiteSelectionFeeSync", // 财务系统选址费是否同步
  183: "isPowerIntroductionFeeApprovedAmountSync", // 电力引入费审定金额是否选择同步

  // 184-227: 扩展信息、资源绑定、涨幅包干等
  184: "constructionCostMode", // 建造成本模式
  185: "towerManagementAreaDistrict", // 铁塔管理区域区县
  186: "operatorProjectName", // 运营商项目名称
  187: "projectCode", // 项目编码
  188: "handlingStatus", // 经办状态
  189: "operatorDemandCode", // 运营商测需求编码
  190: "towerOriginalPropertyOwner", // 铁塔原产权方
  191: "towerPropertyNature", // 铁塔产权性质
  192: "machineRoomOriginalPropertyOwner", // 机房原产权方
  193: "machineRoomPropertyNature", // 机房产权性质
  194: "packageName", // 套餐名称
  195: "serviceTerminationReason", // 服务终止原因
  196: "rruOrderRemoteMachineRoomId", // RRU订单被拉远方机房ID
  197: "resourceBindingTowerCode", // 资源侧绑定铁塔编码
  198: "resourceBindingTowerType", // 资源侧绑定铁塔类型
  199: "resourceBindingMachineRoomCode", // 资源侧绑定机房编码
  200: "resourceBindingMachineRoomType", // 资源侧绑定机房类型
  201: "isMarkedAsSiteFeeIncreasePackage", // 是否打标为场地费涨幅包干
  202: "siteFeeIncreasePackageContractAmount", // 场地费涨幅包干合同金额（元）
  203: "siteFeeIncreasePackageContractYears", // 场地费涨幅包干合同年限（年）
  204: "siteFeePackageIncreaseRate", // 场地费包干涨幅（%）
  205: "isBbuPlacedInTowerRoom", // BBU是否放在铁塔机房
  206: "bbuPlacementSiteCode", // BBU码放站址编码
  207: "equipmentStartDate", // 设备启用日期 输入格式：yyyy/MM/dd
  208: "is5GReplaceOriginalResource", // 是否5G替换原资源
  209: "sitePropertyRightAttribute", // 站址产权属性
  210: "preferentialMatters", // 优惠事项
  211: "universalServiceDiscount", // 普遍服务优惠
  212: "orderZeroTime", // 订单置零时间
  213: "isRemotePull", // 是否拉远方
  214: "isRemotePulled", // 是否被拉远方
  215: "remotePullSharingOperatorCount", // 拉远方共享运营商数量
  216: "remotePulledSharingOperatorCount", // 被拉远方共享运营商数量
  217: "label", // 标签
  218: "isSuspendedBilling", // 已暂停出账
  219: "suspendedBillingTime", // 暂停出账时间
  220: "isEnjoyRenewalDiscount", // 是否享受续签折扣
  221: "agreementEffectiveTime", // 协议生效时间
  222: "operatorConfirmRenewal", // 运营商确认是否续签
  223: "renewalDiscount", // 续签折扣
  224: "towerManagementAreaCity", // 铁塔管理区域地市
  225: "bbuPower", // BBU功率（W）
  226: "rruPower", // RRU功率（W）
  227: "windwardArea", // 迎风面积（m²）
};

// 文件路径配置
const FILE_CONFIG = {
  inputPath: path.resolve("./template/test.xlsx"), // 你的Excel路径
  outputPath: path.resolve("./template/tower-check-result.xlsx"), // 结果输出路径
};

export { FILE_CONFIG, SEQUENCE_MAPPING };
