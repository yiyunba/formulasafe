
import { RecallRecord } from "../types";

/**
 * 这是一个手动维护的重大召回事件参考库。
 * 包含美国(FDA)、欧盟(RASFF/FSA)、香港(CFS)等官方权威机构发布的真实召回记录。
 */
export const OFFICIAL_RECALL_DATABASE: RecallRecord[] = [
  // 美国 FDA 召回记录
  {
    brand: "Abbott (雅培)",
    productName: "Similac, Alimentum, EleCare 粉状配方奶粉",
    productionDate: "2021年10月至2022年2月",
    batchNumber: "以22到37开头，包含K8、SH或Z2的批次",
    recallReason: "可能感染克罗诺杆菌 (Cronobacter sakazakii) 或沙门氏菌",
    effectiveDate: "2022-02-17",
    source: "美国 FDA"
  },
  {
    brand: "Reckitt / Mead Johnson (利洁时/美赞臣)",
    productName: "Enfamil Nutramigen 婴儿配方粉 (12.6 oz)",
    productionDate: "2023年6月",
    batchNumber: "ZL3FRW, ZL3FPR, ZL3FBS, ZL3FQS, ZL3FTV, ZL3FPE",
    recallReason: "可能受克罗诺杆菌污染的预防性召回",
    effectiveDate: "2023-12-30",
    source: "美国 FDA"
  },
  {
    brand: "Perrigo",
    productName: "Gerber Good Start SoothePro (12.4 oz, 30.6 oz, 19.4 oz)",
    productionDate: "2023年1月至3月",
    batchNumber: "30035044G2, 30055044G1, 等",
    recallReason: "可能存在的阪崎肠杆菌环境污染风险",
    effectiveDate: "2023-03-17",
    source: "美国 FDA"
  },
  {
    brand: "ByHeart",
    productName: "ByHeart Whole Nutrition Infant Formula (24 oz)",
    productionDate: "2022年",
    batchNumber: "22273 C1, 22283 C1, 22314 C1, 22318 C1, 22279 C1",
    recallReason: "第三方包装设施可能存在克罗诺杆菌交叉污染风险",
    effectiveDate: "2022-12-11",
    source: "美国 FDA"
  },
  {
    brand: "Dairy Manufacturers Inc.",
    productName: "Crecelac Infant 0-12, Daycare Infant 0-12",
    productionDate: "2024年",
    batchNumber: "所有批次",
    recallReason: "未遵守FDA的婴儿配方奶粉营养和安全要求",
    effectiveDate: "2024-05-24",
    source: "美国 FDA"
  },

  // 欧盟及英国 (RASFF / FSA) 召回记录
  {
    brand: "Lactalis (兰特黎斯)",
    productName: "Picot, Milumel, Celia 等多个品牌婴儿奶粉",
    productionDate: "2017年2月之后生产",
    batchNumber: "涉及数百个批次",
    recallReason: "法国克朗工厂生产的奶粉受沙门氏菌污染",
    effectiveDate: "2017-12-10",
    source: "欧盟 RASFF / 法国卫生部"
  },
  {
    brand: "HiPP (喜宝)",
    productName: "HiPP Organic Combiotic First Infant Milk Starter Pack (6x90ml)",
    productionDate: "2020年",
    batchNumber: "L-No. 201605, 201606",
    recallReason: "包装错误导致未在标签上声明含有鱼油（过敏原）",
    effectiveDate: "2020-09-15",
    source: "英国 FSA"
  },
  {
    brand: "Nutricia (纽迪希亚/牛栏)",
    productName: "Cow & Gate and Aptamil Apple Crumble (婴儿辅食/奶糊)",
    productionDate: "2021年",
    batchNumber: "所有批次",
    recallReason: "产品中可能含有苹果梗碎片，存在窒息风险",
    effectiveDate: "2021-01-29",
    source: "英国 FSA"
  },

  // 香港 (CFS) 召回记录
  {
    brand: "Meiji (明治)",
    productName: "明治 STEP (1-3岁幼儿配方奶粉) (850g)",
    productionDate: "2011年",
    batchNumber: "保质期至 2012-10-03, 2012-10-04, 2012-10-05, 2012-10-06, 2012-10-21, 2012-10-22, 2012-10-23, 2012-10-24",
    recallReason: "检出放射性物质铯-134和铯-137",
    effectiveDate: "2011-12-06",
    source: "香港 CFS / 日本厚生劳动省"
  },
  {
    brand: "Wakodo (和光堂) & Morinaga (森永)",
    productName: "和光堂初生婴儿奶粉 (850g) & 森永初生婴儿奶粉 (850g)",
    productionDate: "2012年",
    batchNumber: "所有批次",
    recallReason: "碘含量低于食品法典委员会的标准，可能影响婴儿甲状腺功能",
    effectiveDate: "2012-08-08",
    source: "香港 CFS"
  },
  {
    brand: "Bubs",
    productName: "Bubs Supreme Infant Formula Stage 1 (800g)",
    productionDate: "2023年",
    batchNumber: "保质期至 2024-08-23",
    recallReason: "产品标签未符合香港营养标签规定",
    effectiveDate: "2023-05-12",
    source: "香港 CFS"
  }
];
