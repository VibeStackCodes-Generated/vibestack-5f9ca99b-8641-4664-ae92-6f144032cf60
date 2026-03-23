import { Question } from '@/data/quizData';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RotateCcw, Check, X, Trophy, Target, Clock, BarChart3 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  timeTaken: number;
  formatTime: (s: number) => string;
  answers: Record<number, number>;
  questions: Question[];
  onRestart: () => void;
}

export function ResultsScreen({ score, totalQuestions, timeTaken, formatTime, answers, questions, onRestart }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const wrong = totalQuestions - score;

  const getGrade = () => {
    if (percentage >= 90) return { label: 'Outstanding!', emoji: '🏆', color: 'text-amber-500' };
    if (percentage >= 70) return { label: 'Great Job!', emoji: '🌟', color: 'text-emerald-500' };
    if (percentage >= 50) return { label: 'Good Effort!', emoji: '👍', color: 'text-blue-500' };
    return { label: 'Keep Learning!', emoji: '📚', color: 'text-orange-500' };
  };

  const grade = getGrade();

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <div className="text-center space-y-3">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-5xl"
        >
          {grade.emoji}
        </motion.div>
        <h2 className={`text-2xl font-bold ${grade.color}`}>{grade.label}</h2>
        <p className="text-muted-foreground text-sm">You've completed the Web Development Fundamentals quiz</p>
      </div>

      <div className="flex justify-center">
        <div className="relative w-36 h-36">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="hsl(226,100%,94%)" strokeWidth="8" />
            <motion.circle
              cx="60" cy="60" r="54" fill="none"
              stroke="hsl(243,75%,59%)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ delay: 0.5, duration: 1.2, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-3xl font-bold text-foreground"
            >
              {percentage}%
            </motion.span>
            <span className="text-xs text-muted-foreground">Score</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center border-emerald-200 bg-emerald-50">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-white mx-auto mb-1.5">
            <Check className="w-4 h-4" />
          </div>
          <p className="text-xl font-bold text-emerald-700">{score}</p>
          <p className="text-xs text-emerald-600">Correct</p>
        </Card>
        <Card className="p-3 text-center border-red-200 bg-red-50">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-500 text-white mx-auto mb-1.5">
            <X className="w-4 h-4" />
          </div>
          <p className="text-xl font-bold text-red-700">{wrong}</p>
          <p className="text-xs text-red-600">Wrong</p>
        </Card>
        <Card className="p-3 text-center border-[hsl(226,100%,94%)] bg-[hsl(226,100%,97%)]">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[hsl(243,75%,59%)] text-white mx-auto mb-1.5">
            <Clock className="w-4 h-4" />
          </div>
          <p className="text-xl font-bold text-[hsl(243,75%,59%)]">{formatTime(timeTaken)}</p>
          <p className="text-xs text-[hsl(245,58%,51%)]">Time</p>
        </Card>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-4 h-4 text-[hsl(243,75%,59%)]" />
          <h3 className="text-sm font-semibold text-foreground">Answer Breakdown</h3>
        </div>
        {questions.map((q, i) => {
          const userAnswer = answers[i];
          const isCorrect = userAnswer === q.correctAnswer;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * i }}
              className={`flex items-start gap-3 p-3 rounded-xl border ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/50'
                  : 'border-red-200 bg-red-50/50'
              }`}
            >
              <div className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 mt-0.5 ${
                isCorrect ? 'bg-emerald-500' : 'bg-red-500'
              } text-white`}>
                {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground leading-snug">
                  {i + 1}. {q.question}
                </p>
                {!isCorrect && (
                  <div className="mt-1 space-y-0.5">
                    <p className="text-xs text-red-600">
                      Your answer: {q.options[userAnswer]}
                    </p>
                    <p className="text-xs text-emerald-600">
                      Correct: {q.options[q.correctAnswer]}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <Button
        onClick={onRestart}
        className="w-full gap-2 bg-[hsl(243,75%,59%)] hover:bg-[hsl(245,58%,51%)] text-white h-12 text-base shadow-lg shadow-[hsl(243,75%,59%)]/25"
      >
        <RotateCcw className="w-4 h-4" />
        Retake Quiz
      </Button>
    </motion.div>
  );
}
