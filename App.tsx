
import React, { useState, useMemo } from 'react';
import InputSection from './components/InputSection';
import ResultSection from './components/ResultSection';
import RecallTable from './components/RecallTable';
import { FormulaInfo, CheckResult } from './types';
import { checkRecallStatus } from './services/geminiService';
import { OFFICIAL_RECALL_DATABASE } from './services/staticDatabase';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentInput, setCurrentInput] = useState<FormulaInfo | null>(null);

  // Fuzzy match against local static database for instant feedback
  const localMatches = useMemo(() => {
    if (!currentInput) return [];
    const brandTerm = currentInput.brand?.toLowerCase().trim();
    const batchTerm = currentInput.batchNumber?.toLowerCase().trim();
    
    if (!brandTerm && !batchTerm) return [];

    return OFFICIAL_RECALL_DATABASE.filter(item => {
      const brandMatch = brandTerm && item.brand.toLowerCase().includes(brandTerm);
      const batchMatch = batchTerm && item.batchNumber.toLowerCase().includes(batchTerm);
      return brandMatch || batchMatch;
    });
  }, [currentInput]);

  const handleCheck = async (info: FormulaInfo) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setCurrentInput(info);
    
    try {
      const data = await checkRecallStatus(info);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "发生未知错误");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              FormulaSafe <span className="text-blue-600">数据库</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              实时AI监测
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
            全球奶粉安全<br/><span className="text-blue-500">模糊核查系统</span>
          </h1>
          <p className="text-lg text-slate-400 font-medium max-w-xl mx-auto leading-relaxed">
            支持部分品牌或批次查询。AI将通过海量数据为您挖掘潜在的安全风险与召回通告。
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <InputSection onCheck={handleCheck} isLoading={loading} />

        {/* Instant Local Matches */}
        {loading && localMatches.length > 0 && (
          <div className="mt-8 max-w-3xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-6 animate-pulse">
            <div className="flex items-center gap-2 text-amber-800 font-bold mb-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              AI 正在深入检索，但我们在本地库发现类似匹配：
            </div>
            <ul className="space-y-2">
              {localMatches.map((m, i) => (
                <li key={i} className="text-sm text-amber-700 bg-white/50 p-2 rounded-lg border border-amber-100">
                  <span className="font-bold">{m.brand}</span> - {m.recallReason} ({m.batchNumber})
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <div className="mt-8 p-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-center max-w-2xl mx-auto shadow-sm flex items-center justify-center gap-3 font-medium">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {error}
          </div>
        )}

        {result && <ResultSection result={result} />}

        {/* Static Database Reference */}
        <RecallTable />
      </main>

      {/* Footer Info */}
      <footer className="mt-32 border-t border-slate-200 py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            致力于构建最准确的婴幼儿配方奶粉安全索引。我们通过 AI 与全球监管机构实时同步召回数据，为每一份爱保驾护航。
          </p>
          <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <div>© 2024 FormulaSafe Safety Intelligence Lab.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-600 transition-colors">隐私协议</a>
              <a href="#" className="hover:text-blue-600 transition-colors">数据来源说明</a>
              <a href="#" className="hover:text-blue-600 transition-colors">开发者 API</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
