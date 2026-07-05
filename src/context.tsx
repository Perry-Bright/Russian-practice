import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { TestResult, Question, TestCategory } from './types';
import testCategoriesData from './data/tests.json';

interface AppState {
  history: TestResult[];
  saveResult: (result: TestResult) => void;
  questions: Question[];
  testCategories: TestCategory[];
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<TestResult[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('testHistory');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveResult = (result: TestResult) => {
    const newHistory = [result, ...history];
    setHistory(newHistory);
    localStorage.setItem('testHistory', JSON.stringify(newHistory));
  };

  const testCategories = testCategoriesData as TestCategory[];
  
  const allQuestions = useMemo(() => {
    return testCategories.flatMap(category => category.questions);
  }, [testCategories]);

  return (
    <AppContext.Provider value={{ history, saveResult, questions: allQuestions, testCategories }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
