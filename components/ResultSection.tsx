
import React from 'react';
import { CheckResult } from '../types';

interface ResultSectionProps {
  result: CheckResult;
}

const ResultSection: React.FC<ResultSectionProps> = ({ result }) => {
  const getStatusConfig = () => {
    switch (result.status) {
      case 'SAFE':
        return {
          icon: '✅',
          color: 'bg-green-50 border-green-200',
          title: '未发现召回记录',
          textColor: 'text-green-800'
        };
      case 'RECALLED':
        return {
          icon: '❌',
          color: 'bg-red-50 border-red-200',
          title: '发现匹配的召回记录',
          textColor: 'text-red-800'
        };
      case 'WARNING':
        return {
          icon: '⚠️',
          color: 'bg-amber-50 border-amber-200',
          title: '发现疑似风险提示',
          textColor: 'text-amber-800'
        };
      default:
        return {
          icon: 'ℹ️',
          color: 'bg-slate-50 border-slate-200',
          title: '查询信息不全',
          textColor: 'text-slate-800'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="mt-12 space-y-6 animate-fade-in animate-duration-500 max-w-3xl mx-auto">
      <div className={`${config.color} border rounded-2xl p-6 shadow-sm`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">{config.icon}</span>
          <h3 className={`text-xl font-bold ${config.textColor}`}>{config.title}</h3>
        </div>
        
        {result.structuredData && (
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white/50 p-4 rounded-xl border border-red-100 text-sm">
            <div><span className="font-bold text-slate-500">品牌：</span>{result.structuredData.brand}</div>
            <div><span className="font-bold text-slate-500">产品：</span>{result.structuredData.productName}</div>
            {result.structuredData.specification && (
              <div><span className="font-bold text-slate-500">规格：</span>{result.structuredData.specification}</div>
            )}
            <div><span className="font-bold text-slate-500">批次：</span><span className="font-mono text-red-600">{result.structuredData.batchNumber}</span></div>
            <div><span className="font-bold text-slate-500">生产日期：</span>{result.structuredData.productionDate}</div>
            <div className="md:col-span-2"><span className="font-bold text-slate-500">召回原因：</span><span className="text-red-700 font-semibold">{result.structuredData.recallReason}</span></div>
            <div><span className="font-bold text-slate-500">生效日期：</span>{result.structuredData.effectiveDate}</div>
          </div>
        )}

        <div className="prose prose-slate max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed text-sm">
          {result.details}
        </div>
      </div>

      {result.sources.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">联网核查信源 (Google Search Grounding)</h4>
          <ul className="space-y-3">
            {result.sources.map((source, idx) => (
              <li key={idx} className="flex items-start gap-2 group">
                <svg className="w-4 h-4 text-blue-500 mt-0.5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <a 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium decoration-blue-200 underline-offset-4 hover:underline"
                >
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="bg-slate-100 rounded-xl p-4 text-[10px] text-slate-400 leading-relaxed">
        <strong>提示：</strong> 本结果由 Gemini AI 基于公开召回数据库实时生成。对于食品安全问题，请务必交叉验证多个官方渠道（如国家市场监督管理总局、FDA或品牌官网）。
      </div>
    </div>
  );
};

export default ResultSection;
