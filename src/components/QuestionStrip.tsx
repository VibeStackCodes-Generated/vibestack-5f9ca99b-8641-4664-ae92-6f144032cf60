import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { quizData } from '@/data/quizData';

interface QuestionStripProps {
  currentQuestion: number;
  answers: Record<number, number>;
  isAnswered: Record<number, boolean>;
  onGoTo: (index: number) => void;
}

export function QuestionStrip({ currentQuestion, answers, isAnswered, onGoTo }: QuestionStripProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
      {quizData.map((q, i) => {
        const answered = isAnswered[i];
        const isCorrect = answered && answers[i] === q.correctAnswer;
        const isCurrent = i === currentQuestion;

        return (
          <button
            key={i}
            onClick={() => onGoTo(i)}
            className={cn(
              'relative flex items-center justify-center min-w-[36px] h-9 rounded-lg text-sm font-semibold transition-all duration-200',
              isCurrent && !answered && 'bg-[hsl(243,75%,59%)] text-white shadow-md shadow-[hsl(243,75%,59%)]/25',
              isCurrent && answered && isCorrect && 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25',
              isCurrent && answered && !isCorrect && 'bg-red-500 text-white shadow-md shadow-red-500/25',
              !isCurrent && !answered && 'bg-[hsl(226,100%,97%)] text-[hsl(243,75%,59%)] hover:bg-[hsl(226,100%,94%)]',
              !isCurrent && answered && isCorrect && 'bg-emerald-50 text-emerald-600',
              !isCurrent && answered && !isCorrect && 'bg-red-50 text-red-600',
            )}
          >
            {answered ? (
              isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />
            ) : (
              i + 1
            )}
          </button>
        );
      })}
    </div>
  );
}
