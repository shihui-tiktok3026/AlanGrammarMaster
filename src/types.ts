export enum Difficulty {
  Beginner = "初级",
  Intermediate = "中级",
  Advanced = "高级",
}

export enum GrammarPoint {
  NonFinite = "非谓语动词",
  RelativeClause = "定语从句",
  AdverbialClause = "状语从句",
  NounClause = "名词性从句",
  Conjunction = "连词",
  Tense = "时态语态",
  AbsoluteConstruction = "独立主格",
}

export interface Question {
  id: string;
  sentence: string; // Use "____" for blanks
  options: string[];
  correctAnswer: string;
  difficulty: Difficulty;
  category: GrammarPoint;
  explanation: {
    rule: string;
    example: string;
    commonMistake: string;
  };
}

export interface UserSelection {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean | null;
}
