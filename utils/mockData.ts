import { DataPoint } from '../types';

export const generateMockData = (): DataPoint[] => {
  const data: DataPoint[] = [];
  for (let i = 0; i < 200; i++) {
    const age = Math.floor(Math.random() * (65 - 18 + 1)) + 18;
    // Base salary between 20k and 150k
    let salary = Math.floor(Math.random() * (150000 - 20000 + 1)) + 20000;
    
    // Logic: Older people with higher salary are more likely to buy
    // Add some noise/randomness
    let score = (age * 0.5) + (salary / 2000);
    
    // Threshold for purchase
    const purchased = score > 60 || (age > 45 && salary > 80000) ? 1 : 0;

    // Add some outliers
    if (Math.random() < 0.05) {
       // Young rich person buying
       if (age < 25 && salary > 100000) data.push({ id: i, age, salary, purchased: 1 });
       // Old poor person not buying
       else if (age > 50 && salary < 30000) data.push({ id: i, age, salary, purchased: 0 });
       else data.push({ id: i, age, salary, purchased: Math.random() > 0.5 ? 1 : 0 }); // Pure noise
    } else {
        data.push({ id: i, age, salary, purchased });
    }
  }
  return data;
};

export const MOCK_DATA = generateMockData();

export const getMedianSalary = (): number => {
  const sorted = [...MOCK_DATA].sort((a, b) => a.salary - b.salary);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid].salary : (sorted[mid - 1].salary + sorted[mid].salary) / 2;
};

export const getMinSalary = (): number => {
    return Math.min(...MOCK_DATA.map(d => d.salary));
};