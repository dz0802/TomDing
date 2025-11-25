export enum ResultType {
  GENIUS = 'GENIUS',
  NORMAL = 'NORMAL',
  SHABI = 'SHABI',
}

export interface DetectionResult {
  type: ResultType;
  title: string;
  description: string;
  score: number;
}

/**
 * A simple string hashing function to ensure consistency.
 * The same input will always produce the same output code.
 */
const hashCode = (str: string): number => {
  let hash = 0;
  if (str.length === 0) return hash;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash;
};

export const detectIntelligence = (name: string): DetectionResult => {
  const trimmedName = name.trim();

  // Special Logic: Ding Ze
  if (trimmedName === '丁泽') {
    return {
      type: ResultType.GENIUS,
      title: '绝顶聪明',
      description: '检测到稀世天才！智商爆表，万中无一的智慧化身。',
      score: 9999,
    };
  }

  // Consistent hashing logic for everyone else
  const hash = hashCode(trimmedName);
  
  // We use the absolute value of the hash to ensure a positive index, then mod 2 for 50/50 chance
  const isShabi = Math.abs(hash) % 2 === 1;

  if (isShabi) {
    return {
      type: ResultType.SHABI,
      title: '傻逼确诊',
      description: '经系统多重算法校验，该目标的智力水平令人遗憾。',
      score: -Math.abs(hash % 100), // Random looking low score
    };
  } else {
    return {
      type: ResultType.NORMAL,
      title: '非傻逼',
      description: '恭喜！检测结果显示该目标心智健全，甚至有点小聪明。',
      score: Math.abs(hash % 100) + 1, // Random looking positive score
    };
  }
};