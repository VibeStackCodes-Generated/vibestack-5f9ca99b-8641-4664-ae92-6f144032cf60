import { Question } from '@/data/quizData';
import { AnswerCard } from './AnswerCard';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Trophy, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuestionViewProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer: number | undefined;
  isAnswered: boolean;
  allAnswered: boolean;
  onSelectAnswer: (questionIndex: number, answerIndex: number) => void;
  onNext: () => void;
  onPrevious: () => void;
  onFinish: () => void;
}

export function QuestionView({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  isAnswered,
  allAnswered,
  onSelectAnswer,
  onNext,
  onPrevious,
  onFinish,
}: QuestionViewProps) {
  const isCorrect = selectedAnswer === question.correctAnswer;
  const isFirst = questionIndex === 0;
  const isLast = questionIndex === totalQuestions - 1;

  return (
    <div className="space-y-5">
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="space-y-5"
        >
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[hsl(243,75%,59%)]">
              Question {questionIndex + 1} of {totalQuestions}
            </span>
            <h2 className="text-xl font-bold text-foreground leading-snug">
              {question.question}
            </h2>
          </div>

          <div className="space-y-3">
            {question.options.map((option, i) => (
              <AnswerCard
                key={i}
                index={i}
                text={option}
                isSelected={selectedAnswer === i}
                isCorrect={selectedAnswer === question.correctAnswer}
                isAnswered={isAnswered}
                correctAnswer={question.correctAnswer}
                onSelect={() => onSelectAnswer(questionIndex, i)}
              />
            ))}
          </div>

          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`p-4 rounded-xl border ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${
                  isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                } text-white`}>
                  <Lightbulb className="w-4 h-4" />
                </div>
                <div>
                  <p className={`text-sm font-semibold mb-1 ${
                    isCorrect ? 'text-emerald-800' : 'text-red-800'
                  }`}>
                    {isCorrect ? 'Correct! Well done!' : 'Not quite right'}
                  </p>
                  <p className={`text-sm leading-relaxed ${
                    isCorrect ? 'text-emerald-700' : 'text-red-700'
                  }`}>
                    {question.explanation}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between pt-2">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={isFirst}
          className="gap-1.5"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>

        <div className="flex gap-2">
          {allAnswered && (
            <Button
              onClick={onFinish}
              className="gap-1.5 bg-[hsl(243,75%,59%)] hover:bg-[hsl(245,58%,51%)] text-white shadow-lg shadow-[hsl(243,75%,59%)]/25"
            >
              <Trophy className="w-4 h-4" />
              Finish Quiz
            </Button>
          )}

          {!isLast && (
            <Button
              onClick={onNext}
              className="gap-1.5 bg-[hsl(243,75%,59%)] hover:bg-[hsl(245,58%,51%)] text-white"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
