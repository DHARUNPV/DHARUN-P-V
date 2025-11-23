export interface DataPoint {
  id: number;
  age: number;
  salary: number;
  purchased: number; // 0 for No, 1 for Yes
}

export interface PredictionResult {
  probability: number;
  explanation: string;
  prediction: 'Yes' | 'No';
}

export interface ModelMetric {
  model: string;
  accuracy: string;
  precision: string;
  recall: string;
  f1: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  PREDICT = 'PREDICT',
  COMPARISON = 'COMPARISON',
  INSIGHTS = 'INSIGHTS'
}