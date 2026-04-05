
import React from 'react';
import { FormulaInfo } from '../types';

interface InputSectionProps {
  onCheck: (info: FormulaInfo) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onCheck, isLoading }) => {
  const [formData, setFormData] = React.useState<FormulaInfo>({
    productName: '',
    brand: '',
    batchNumber: '',
    productionDate: '',
    expiryDate: '',
    specification: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow checking if at least one identifying field is present
    if (!formData.productName && !formData.batchNumber && !formData.brand) {
      alert('请至少填写品牌、产品名称或批次编号中的一项进行模糊查询。');
      return;
    }
    onCheck(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          安全信息录入
        </h2>
        <span className="text-[10px] font-bold bg-blue-50 text-blue-500 px-2 py-1 rounded-md uppercase tracking-tighter">支持模糊查询</span>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">品牌名称</label>
            <input
              type="text"
              placeholder="例如：雅培, 美赞臣"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.brand}
              onChange={(e) => setFormData({...formData, brand: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">产品全称 (选填)</label>
            <input
              type="text"
              placeholder="例如：蓝臻, 菁挚"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.productName}
              onChange={(e) => setFormData({...formData, productName: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">产品规格 (选填)</label>
            <input
              type="text"
              placeholder="例如：900g/罐, 400g/盒"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.specification}
              onChange={(e) => setFormData({...formData, specification: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">批次/编号 (选填)</label>
            <input
              type="text"
              placeholder="罐底或包装上的编号"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
              value={formData.batchNumber}
              onChange={(e) => setFormData({...formData, batchNumber: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">生产日期 (选填)</label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.productionDate}
              onChange={(e) => setFormData({...formData, productionDate: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">保质日期 (选填)</label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={formData.expiryDate}
              onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all transform hover:scale-[1.02] active:scale-95 ${
            isLoading 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              正在进行深度联网核查...
            </span>
          ) : '立即开始核查'}
        </button>
      </form>
      <p className="mt-4 text-[11px] text-slate-400 text-center leading-relaxed">
        * 信息越完整，核查结果越精准。规格信息有助于排除不同包装形式的误报。
      </p>
    </div>
  );
};

export default InputSection;
