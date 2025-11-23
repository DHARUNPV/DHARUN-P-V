import React, { useState } from 'react';
import { getPurchasePrediction } from '../services/geminiService';
import { getMedianSalary, getMinSalary } from '../utils/mockData';
import { PredictionResult } from '../types';

const PredictionSection: React.FC = () => {
  const [age, setAge] = useState<string>('');
  const [salary, setSalary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const median = getMedianSalary();
    const min = getMinSalary();

    // Imputation Logic
    let finalSalary = salary ? parseFloat(salary) : median;
    const finalAge = age ? parseFloat(age) : 30; // Default if missing, though required
    
    // Special case: Age 18, No Salary -> Use Min Salary (as per prompt requirement)
    if (finalAge === 18 && !salary) {
        finalSalary = min;
    }

    const prediction = await getPurchasePrediction(finalAge, finalSalary, median, min);
    setResult(prediction);
    setLoading(false);
  };

  const presetScenarios = [
    { label: "Set 1: Age 30, Salary 87k", a: "30", s: "87000" },
    { label: "Set 1: Age 40, Salary Missing", a: "40", s: "" },
    { label: "Set 2: Age 60, Salary 100M", a: "60", s: "100000000" },
    { label: "Set 2: Age 18, No Salary", a: "18", s: "" },
  ];

  const applyPreset = (a: string, s: string) => {
    setAge(a);
    setSalary(s);
    setResult(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input Panel */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Live Model Predictor</h2>
        
        <div className="mb-6">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Quick Scenarios</p>
          <div className="flex flex-wrap gap-2">
            {presetScenarios.map((scenario, idx) => (
              <button
                key={idx}
                onClick={() => applyPreset(scenario.a, scenario.s)}
                className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full hover:bg-indigo-100 transition-colors border border-indigo-200"
              >
                {scenario.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handlePredict} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Age (Years)</label>
            <input
              type="number"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              placeholder="e.g. 45"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Estimated Salary ($) 
              <span className="text-slate-400 font-normal ml-2 text-xs">(Leave empty to impute with Median)</span>
            </label>
            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              placeholder="e.g. 50000"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
              loading 
                ? 'bg-slate-400 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : (
              "Run Prediction"
            )}
          </button>
        </form>
      </div>

      {/* Result Panel */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-center items-center min-h-[300px] relative overflow-hidden">
        {!result && !loading && (
           <div className="text-center text-slate-400">
             <svg className="w-16 h-16 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
             </svg>
             <p>Enter details to see prediction</p>
           </div>
        )}
        
        {result && !loading && (
          <div className="w-full animate-fade-in">
             <div className={`text-center mb-6 p-4 rounded-lg ${result.prediction === 'Yes' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
               <h3 className="text-sm uppercase font-bold tracking-widest opacity-70 mb-1">Purchase Prediction</h3>
               <p className="text-5xl font-bold">{result.prediction}</p>
             </div>

             <div className="space-y-4">
               <div>
                 <div className="flex justify-between text-sm mb-1 text-slate-600">
                   <span>Purchase Probability</span>
                   <span className="font-semibold">{result.probability}%</span>
                 </div>
                 <div className="w-full bg-slate-200 rounded-full h-2.5">
                   <div 
                    className={`h-2.5 rounded-full transition-all duration-1000 ${result.probability > 50 ? 'bg-green-500' : 'bg-red-400'}`} 
                    style={{ width: `${result.probability}%` }}
                   ></div>
                 </div>
               </div>

               <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                 <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">Model Reasoning</h4>
                 <p className="text-slate-700 text-sm leading-relaxed">
                   {result.explanation}
                 </p>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionSection;