
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { FormulaInfo, CheckResult, RecallRecord } from "../types";

export const checkRecallStatus = async (info: FormulaInfo): Promise<CheckResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    作为食品安全核查专家，请核查以下奶粉信息是否存在官方召回。
    注意：用户提供的信息可能是不完整的（模糊查询），请根据部分关键词进行广泛匹配。
    
    待核查信息：
    - 品牌: ${info.brand || '未提供'}
    - 产品名称: ${info.productName || '未提供'}
    - 产品规格: ${info.specification || '未提供'}
    - 批次/编号: ${info.batchNumber || '未提供'}
    - 生产日期: ${info.productionDate || '未提供'}
    - 到期日期: ${info.expiryDate || '未提供'}

    你的任务：
    1. 使用谷歌搜索核查中国(SAMR)、美国(FDA)、欧盟(RASFF)及各大奶粉品牌官网。
    2. **精准与模糊匹配**：如果提供了规格和批次，请优先进行精准核查。如果信息不全，请搜索该品牌近期所有的召回记录。
    3. 如果发现任何潜在匹配的召回记录，请严格按照以下格式提取数据：
       [召回品牌]: ...
       [产品全称]: ...
       [规格]: ...
       [生产日期范围]: ...
       [涉及批次]: ...
       [召回原因]: ...
       [生效日期]: ...
    4. 在详细描述中说明匹配程度，并提醒如果是不同规格的产品是否受到影响。
    5. 给出安全建议。
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.1,
      },
    });

    const text = response.text || "未能获取查询结果。";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || '官方参考资料',
        uri: chunk.web?.uri || ''
      }))
      .filter(source => source.uri !== '');

    let status: CheckResult['status'] = 'UNKNOWN';
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('召回') || lowerText.includes('recall') || lowerText.includes('匹配到')) {
      status = 'RECALLED';
    } else if (lowerText.includes('风险') || lowerText.includes('警告') || lowerText.includes('注意')) {
      status = 'WARNING';
    } else if (lowerText.includes('安全') || lowerText.includes('未发现')) {
      status = 'SAFE';
    }

    // Attempt to extract structured data for display
    let structuredData: RecallRecord | undefined;
    if (status === 'RECALLED' || status === 'WARNING') {
      const extract = (key: string) => {
        const match = text.match(new RegExp(`\\[${key}\\]:?\\s*(.*)`, 'i'));
        return match ? match[1].trim() : '';
      };
      
      const brandFound = extract('召回品牌');
      if (brandFound) {
        structuredData = {
          brand: brandFound,
          productName: extract('产品全称'),
          specification: extract('规格'),
          productionDate: extract('生产日期范围'),
          batchNumber: extract('涉及批次'),
          recallReason: extract('召回原因'),
          effectiveDate: extract('生效日期')
        };
      }
    }

    return {
      status,
      summary: status === 'RECALLED' ? "检索到匹配或高度相关的召回记录" : "联网检索未发现直接匹配的召回记录",
      details: text,
      sources,
      structuredData
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("查询服务暂时不可用，请检查网络连接。");
  }
};
