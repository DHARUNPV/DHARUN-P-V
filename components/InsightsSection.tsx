import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { getProjectInsights } from '../services/geminiService';

const InsightsSection: React.FC = () => {
  const [insights, setInsights] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      const text = await getProjectInsights();
      setInsights(text);
      setLoading(false);
    };
    fetchInsights();
  }, []);

  return (
    <div className="bg-white p-6 lg:p-8 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
         <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
           <span className="text-2xl">💡</span> 
           AI Data Scientist Analysis
         </h2>
         {loading && <span className="text-xs text-indigo-500 animate-pulse font-medium">Generating Report...</span>}
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-slate-100 rounded w-full animate-pulse"></div>
          <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse"></div>
          <div className="h-4 bg-slate-100 rounded w-1/2 animate-pulse"></div>
        </div>
      ) : (
        <div className="prose prose-slate prose-sm max-w-none">
            <ReactMarkdown 
              components={{
                h1: ({node, ...props}) => <h3 className="text-lg font-bold text-indigo-700 mt-4 mb-2" {...props} />,
                h2: ({node, ...props}) => <h3 className="text-md font-bold text-slate-800 mt-4 mb-2" {...props} />,
                h3: ({node, ...props}) => <h4 className="text-sm font-bold text-slate-700 mt-3 mb-1" {...props} />,
                strong: ({node, ...props}) => <span className="font-semibold text-indigo-600" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-1 text-slate-600" {...props} />,
                li: ({node, ...props}) => <li className="pl-1" {...props} />,
              }}
            >
                {insights}
            </ReactMarkdown>
        </div>
      )}
    </div>
  );
};

export default InsightsSection;