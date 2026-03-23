import { Clock, BookOpen } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface QuizHeaderProps {
  currentQuestion: number;
  totalQuestions: number;
  answeredCount: number;
  elapsed: number;
  formatTime: (s: number) => string;
}

export function QuizHeader({ currentQuestion, totalQuestions, answeredCount, elapsed, formatTime }: QuizHeaderProps) {
  const progressPercent = (answeredCount / totalQuestions) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[hsl(243,75%,59%)] text-white">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">Web Development Fundamentals</h1>
            <p className="text-xs text-muted-foreground">10 Questions · Multiple Choice</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[hsl(226,100%,97%)] text-[hsl(243,75%,59%)]">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-semibold tabular-nums">{formatTime(elapsed)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-semibold text-foreground">{answeredCount} of {totalQuestions} answered</span>
        </div>
        <Progress value={progressPercent} className="h-2.5 bg-[hsl(226,100%,94%)]" />
      </div>
    </div>
  );
}
