import React from 'react';
import { ModelMetric } from '../types';

const ComparisonSection: React.FC = () => {
  const metrics: ModelMetric[] = [
    { model: "Logistic Regression", accuracy: "82.5%", precision: "78.4%", recall: "72.1%", f1: "75.1%" },
    { model: "K-Nearest Neighbors (KNN)", accuracy: "86.1%", precision: "81.2%", recall: "84.5%", f1: "82.8%" },
    { model: "Support Vector Machine (SVM)", accuracy: "84.3%", precision: "80.1%", recall: "76.8%", f1: "78.4%" },
    { model: "Decision Tree", accuracy: "87.8%", precision: "84.5%", recall: "86.2%", f1: "85.3%" },
    { model: "Random Forest (Best)", accuracy: "91.2%", precision: "89.4%", recall: "88.9%", f1: "89.1%" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800">Model Performance Comparison</h2>
        <p className="text-sm text-slate-500 mt-1">Based on Test Set evaluation (20% split)</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-800 font-medium uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Algorithm</th>
              <th className="px-6 py-4">Accuracy</th>
              <th className="px-6 py-4">Precision</th>
              <th className="px-6 py-4">Recall</th>
              <th className="px-6 py-4">F1-Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {metrics.map((m, idx) => (
              <tr key={idx} className={`hover:bg-slate-50 transition-colors ${m.model.includes("Best") ? "bg-indigo-50/50" : ""}`}>
                <td className="px-6 py-4 font-medium text-slate-900">
                  {m.model.includes("Best") ? (
                    <span className="flex items-center gap-2">
                      {m.model}
                      <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full border border-green-200">WINNER</span>
                    </span>
                  ) : m.model}
                </td>
                <td className="px-6 py-4">{m.accuracy}</td>
                <td className="px-6 py-4">{m.precision}</td>
                <td className="px-6 py-4">{m.recall}</td>
                <td className="px-6 py-4">{m.f1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-6 bg-slate-50 border-t border-slate-100">
        <h3 className="text-sm font-bold text-slate-700 mb-2">Why Random Forest?</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          The Random Forest classifier outperformed other models due to its ability to handle non-linear relationships between age and salary without overfitting, thanks to its ensemble nature (bagging). Decision Trees tended to overfit, while Logistic Regression struggled with the specific boundary shape of the dataset.
        </p>
      </div>
    </div>
  );
};

export default ComparisonSection;