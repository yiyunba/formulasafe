
import React from 'react';
import { OFFICIAL_RECALL_DATABASE } from '../services/staticDatabase';

const RecallTable: React.FC = () => {
  return (
    <div className="mt-16 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800">官方历史召回数据库 (参考)</h3>
          <p className="text-sm text-slate-500">收录近期重大及典型的全球奶粉安全召回事件</p>
        </div>
        <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full border border-blue-100 uppercase tracking-widest">
          Official Feed
        </span>
      </div>
      
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-600 uppercase">品牌 / 产品</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-600 uppercase">涉及批次</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-600 uppercase">召回原因</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-600 uppercase">数据来源</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-600 uppercase text-right">生效日期</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {OFFICIAL_RECALL_DATABASE.map((record, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800">{record.brand}</div>
                  <div className="text-xs text-slate-500 truncate max-w-xs">{record.productName}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-600 font-mono bg-slate-100 px-2 py-1 rounded inline-block">
                    {record.batchNumber}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-red-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                    {record.recallReason}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded inline-block">
                    {record.source || '未知来源'}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm font-medium text-slate-500">{record.effectiveDate}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecallTable;
