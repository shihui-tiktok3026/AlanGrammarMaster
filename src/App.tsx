/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  Info, 
  Trophy,
  BookOpen,
  Filter,
  Volume2,
  VolumeX,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { questions } from './data/questions';
import { Difficulty, GrammarPoint, Question } from './types';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | 'All'>('All');
  const [filterCategory, setFilterCategory] = useState<GrammarPoint | 'All'>('All');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
    audio.loop = true;
    audio.volume = 0.2;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsMusicPlaying(true))
        .catch(e => {
          console.warn("Audio play blocked", e);
          setIsMusicPlaying(false);
        });
    }
  };

  const startGame = () => {
    setGameStarted(true);
    if (audioRef.current) {
      setTimeout(() => {
        audioRef.current?.play()
          .then(() => setIsMusicPlaying(true))
          .catch(e => {
            console.warn("Audio play failed", e);
            setIsMusicPlaying(false);
          });
      }, 100);
    }
  };

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchDiff = filterDifficulty === 'All' || q.difficulty === filterDifficulty;
      const matchCat = filterCategory === 'All' || q.category === filterCategory;
      return matchDiff && matchCat;
    });
  }, [filterDifficulty, filterCategory]);

  const currentQuestion = filteredQuestions[currentIndex];

  const handleSelect = (answer: string) => {
    if (submitted[currentQuestion.id]) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQuestion.id]: answer }));
  };

  const handleSubmit = () => {
    if (!selectedAnswers[currentQuestion.id]) return;
    setSubmitted(prev => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSubmitted({});
    setGameStarted(false);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-[#F8F9FD] flex flex-col items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-8 bg-white p-12 rounded-[2rem] shadow-xl border border-stone-100 max-w-md w-full"
        >
          <div className="space-y-2">
            <div className="w-20 h-20 mx-auto bg-[#5D5FEF] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-100">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-black text-rose-600 tracking-widest">
              好好学习<br />天天向上
            </h1>
            <p className="text-stone-500 font-medium">TinaGrammar 智能语法挑战</p>
          </div>
          
          <div className="pt-4">
            <button 
              onClick={startGame}
              className="w-full py-4 bg-[#5D5FEF] text-white rounded-2xl text-xl font-bold hover:bg-[#4A4CCF] shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              开始学习 <ChevronRight />
            </button>
          </div>
          
          <p className="text-xs text-stone-400">
            AI POWERED / 智能出题系统
          </p>
        </motion.div>
      </div>
    );
  }

  if (filteredQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F9FD] flex flex-col items-center justify-center p-6 font-sans">
        <div className="text-center space-y-4">
          <Filter className="w-16 h-16 mx-auto text-stone-300" />
          <h2 className="text-2xl font-medium text-stone-800">没有找到符合条件的题目</h2>
          <button 
            onClick={() => { setFilterDifficulty('All'); setFilterCategory('All'); }}
            className="px-6 py-2 bg-[#5D5FEF] text-white rounded-full hover:bg-[#4A4CCF] transition-colors"
          >
            重置筛选
          </button>
        </div>
      </div>
    );
  }

  const isCurrentSubmitted = submitted[currentQuestion.id];
  const currentSelection = selectedAnswers[currentQuestion.id];

  return (
    <div className="min-h-screen bg-[#F8F9FD] text-stone-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-stone-100 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#5D5FEF] rounded-xl flex items-center justify-center">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#1A1A1A]">TinaGrammar</h1>
              <p className="text-[10px] text-stone-400 font-bold tracking-wider uppercase">AI POWERED / 智能出题</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-stone-400">
              <Filter size={16} />
              <select 
                value={filterDifficulty} 
                onChange={(e) => { setFilterDifficulty(e.target.value as any); setCurrentIndex(0); }}
                className="bg-stone-50 border-none rounded-lg text-xs font-medium py-1.5 px-3 focus:ring-0 cursor-pointer hover:bg-stone-100 transition-colors"
              >
                <option value="All">All Levels / 全部难度</option>
                {Object.values(Difficulty).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select 
                value={filterCategory} 
                onChange={(e) => { setFilterCategory(e.target.value as any); setCurrentIndex(0); }}
                className="bg-stone-50 border-none rounded-lg text-xs font-medium py-1.5 px-3 focus:ring-0 cursor-pointer hover:bg-stone-100 transition-colors"
              >
                <option value="All">All Categories / 全部类别</option>
                {Object.values(GrammarPoint).map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-32 h-2 bg-stone-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#5D5FEF] transition-all duration-500" 
                  style={{ width: `${((currentIndex + 1) / filteredQuestions.length) * 100}%` }}
                />
              </div>
              <span className="text-xs font-bold text-stone-400">{currentIndex + 1} / {filteredQuestions.length}</span>
            </div>

            <button 
              onClick={toggleMusic}
              className={`p-2 rounded-full transition-colors ${isMusicPlaying ? 'bg-emerald-50 text-emerald-600' : 'bg-stone-100 text-stone-400'}`}
            >
              {isMusicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Question Card */}
        <div className="lg:col-span-8 space-y-6">
          <motion.div 
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-50 overflow-hidden flex flex-col min-h-[500px]"
          >
            <div className="p-10 flex-grow">
              {/* Badges */}
              <div className="flex gap-3 mb-10">
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide ${
                  currentQuestion.difficulty === Difficulty.Beginner ? 'bg-emerald-50 text-emerald-600' :
                  currentQuestion.difficulty === Difficulty.Intermediate ? 'bg-rose-50 text-rose-500' :
                  'bg-indigo-50 text-indigo-600'
                }`}>
                  {currentQuestion.difficulty}
                </span>
                <span className="px-4 py-1.5 bg-stone-50 text-stone-400 rounded-full text-xs font-bold tracking-wide">
                  {currentQuestion.category}
                </span>
              </div>

              {/* Sentence */}
              <div className="mb-12">
                <h2 className="text-3xl md:text-4xl font-serif text-[#2D3436] leading-[1.6]">
                  {currentQuestion.sentence.split('______').map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className={`inline-flex items-center justify-center min-w-[140px] border-b-4 mx-2 text-center transition-all px-4 py-1 rounded-t-xl ${
                          isCurrentSubmitted 
                            ? (currentSelection === currentQuestion.correctAnswer ? 'text-emerald-600 border-emerald-500 bg-emerald-50/50' : 'text-rose-600 border-rose-500 bg-rose-50/50')
                            : (currentSelection ? 'text-[#5D5FEF] border-[#5D5FEF] bg-indigo-50/30' : 'text-stone-200 border-stone-100')
                        }`}>
                          {currentSelection || ' '}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </h2>
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option) => {
                  const isSelected = currentSelection === option;
                  const isCorrect = option === currentQuestion.correctAnswer;
                  
                  let buttonClass = "relative p-5 rounded-2xl border-2 transition-all text-lg font-medium flex items-center justify-between ";
                  
                  if (isCurrentSubmitted) {
                    if (isSelected && isCorrect) buttonClass += "bg-white border-emerald-500 text-emerald-600";
                    else if (isSelected && !isCorrect) buttonClass += "bg-white border-rose-500 text-rose-500";
                    else if (isCorrect) buttonClass += "bg-white border-emerald-200 text-emerald-600 opacity-60";
                    else buttonClass += "bg-white border-stone-50 text-stone-300 opacity-40";
                  } else {
                    buttonClass += isSelected 
                      ? "bg-white border-[#5D5FEF] text-[#5D5FEF] shadow-md" 
                      : "bg-white border-stone-50 text-stone-600 hover:border-stone-200 hover:bg-stone-50";
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => handleSelect(option)}
                      disabled={isCurrentSubmitted}
                      className={buttonClass}
                    >
                      <span>{option}</span>
                      {isCurrentSubmitted && isCorrect && isSelected && (
                        <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                          <CheckCircle2 size={14} className="text-white" />
                        </div>
                      )}
                      {isCurrentSubmitted && !isCorrect && isSelected && (
                        <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center">
                          <XCircle size={14} className="text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="px-10 py-6 bg-stone-50/50 border-t border-stone-50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-stone-400 text-sm font-medium">
                <Info size={16} />
                <span>选择最佳答案</span>
              </div>

              {!isCurrentSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!currentSelection}
                  className="px-10 py-3.5 bg-[#5D5FEF] text-white rounded-2xl font-bold hover:bg-[#4A4CCF] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center gap-2"
                >
                  提交答案 <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={currentIndex === filteredQuestions.length - 1}
                  className="px-10 py-3.5 bg-[#5D5FEF] text-white rounded-2xl font-bold hover:bg-[#4A4CCF] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-100 transition-all active:scale-95 flex items-center gap-2"
                >
                  Next / 下一题 <ChevronRight size={18} />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right: Grammar Guide Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-50"
          >
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="text-[#5D5FEF]" size={24} />
              <h3 className="text-xl font-bold text-[#1A1A1A]">Grammar Guide / 语法指南</h3>
            </div>

            <AnimatePresence mode="wait">
              {isCurrentSubmitted ? (
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <div>
                    <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-3">CORE RULE / 核心规则</h4>
                    <p className="text-stone-700 leading-relaxed text-sm font-medium">
                      {currentQuestion.explanation.rule}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-4">EXAMPLES / 例句</h4>
                    <div className="space-y-3">
                      <div className="bg-[#EEF2FF] p-4 rounded-2xl">
                        <p className="text-[#5D5FEF] text-sm italic font-medium">"{currentQuestion.explanation.example}"</p>
                      </div>
                      <div className="bg-[#F8F9FD] p-4 rounded-2xl border border-stone-100">
                        <p className="text-stone-500 text-xs leading-relaxed">
                          <span className="font-bold text-rose-400">NOTE:</span> {currentQuestion.explanation.commonMistake}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-stone-50 rounded-full flex items-center justify-center mx-auto">
                    <Info className="text-stone-300" size={24} />
                  </div>
                  <p className="text-stone-400 text-sm font-medium">提交答案后查看详细语法解析</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Progress Mini Card */}
          <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                <Trophy className="text-amber-500" size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-stone-400 uppercase tracking-wider">SCORE</p>
                <p className="text-lg font-bold text-stone-800">{Object.values(submitted).filter((s, i) => {
                  const qId = Object.keys(submitted)[i];
                  const q = questions.find(q => q.id === qId);
                  return q && selectedAnswers[qId] === q.correctAnswer;
                }).length} / {Object.keys(submitted).length}</p>
              </div>
            </div>
            <button 
              onClick={handleReset}
              className="p-3 text-stone-400 hover:text-rose-500 transition-colors"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
