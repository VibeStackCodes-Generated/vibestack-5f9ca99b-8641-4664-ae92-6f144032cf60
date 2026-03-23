import { cn } from '@/lib/utils';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface AnswerCardProps {
  index: number;
  text: string;
  isSelected: boolean;
  isCorrect: boolean;
  isAnswered: boolean;
  correctAnswer: number;
  onSelect: () => void;
}

const labels = ['A', 'B', 'C', 'D'];

export function AnswerCard({ index, text, isSelected, isCorrect, isAnswered, correctAnswer, onSelect }: AnswerCardProps) {
  const isThisCorrect = index === correctAnswer;
  const showCorrect = isAnswered && isThisCorrect;
  const showWrong = isAnswered && isSelected && !isCorrect;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      onClick={onSelect}
      disabled={isAnswered}
      className={cn(
        'w-full text-left p-4 rounded-xl border-2 transition-all duration-200 group',
        !isAnswered && 'hover:border-[hsl(243,75%,59%)] hover:bg-[hsl(226,100%,97%)] cursor-pointer',
        !isAnswered && 'border-[hsl(220,13%,91%)] bg-white',
        showCorrect && 'border-emerald-400 bg-emerald-50',
        showWrong && 'border-red-400 bg-red-50',
        isAnswered && !showCorrect && !showWrong && 'border-[hsl(220,13%,91%)] bg-white opacity-60',
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          'flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold shrink-0 transition-colors',
          !isAnswered && 'bg-[hsl(226,100%,97%)] text-[hsl(243,75%,59%)] group-hover:bg-[hsl(243,75%,59%)] group-hover:text-white',
          showCorrect && 'bg-emerald-500 text-white',
          showWrong && 'bg-red-500 text-white',
          isAnswered && !showCorrect && !showWrong && 'bg-[hsl(226,100%,97%)] text-muted-foreground',
        )}>
          {showCorrect ? <Check className="w-4 h-4" /> : showWrong ? <X className="w-4 h-4" /> : labels[index]}
        </div>
        <span className={cn(
          'text-sm font-medium leading-relaxed pt-1',
          showCorrect && 'text-emerald-800',
          showWrong && 'text-red-800',
          !isAnswered && 'text-foreground',
          isAnswered && !showCorrect && !showWrong && 'text-muted-foreground',
        )}>
          {text}
        </span>
      </div>
    </motion.button>
  );
}
