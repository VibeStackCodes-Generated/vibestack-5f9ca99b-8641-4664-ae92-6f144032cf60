import { useQuiz } from '@/hooks/useQuiz';
import { QuizHeader } from '@/components/QuizHeader';
import { QuestionStrip } from '@/components/QuestionStrip';
import { QuestionView } from '@/components/QuestionView';
import { ResultsScreen } from '@/components/ResultsScreen';
import { Card } from '@/components/ui/card';

export default function Index() {
  const quiz = useQuiz();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(226,100%,97%)] via-white to-[hsl(240,5%,96%)]">
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
        <Card className="p-5 sm:p-8 shadow-xl shadow-[hsl(243,75%,59%)]/5 border-[hsl(220,13%,91%)]">
          {quiz.state.isComplete ? (
            <ResultsScreen
              score={quiz.getScore()}
              totalQuestions={quiz.totalQuestions}
              timeTaken={quiz.timeTaken}
              formatTime={quiz.formatTime}
              answers={quiz.state.answers}
              questions={quiz.questions}
              onRestart={quiz.restartQuiz}
            />
          ) : (
            <div className="space-y-5">
              <QuizHeader
                currentQuestion={quiz.state.currentQuestion}
                totalQuestions={quiz.totalQuestions}
                answeredCount={quiz.answeredCount}
                elapsed={quiz.elapsed}
                formatTime={quiz.formatTime}
              />

              <QuestionStrip
                currentQuestion={quiz.state.currentQuestion}
                answers={quiz.state.answers}
                isAnswered={quiz.state.isAnswered}
                onGoTo={quiz.goToQuestion}
              />

              <div className="border-t border-[hsl(220,13%,91%)] pt-5">
                <QuestionView
                  question={quiz.currentQ}
                  questionIndex={quiz.state.currentQuestion}
                  totalQuestions={quiz.totalQuestions}
                  selectedAnswer={quiz.selectedAnswer}
                  isAnswered={quiz.isCurrentAnswered}
                  allAnswered={quiz.allAnswered}
                  onSelectAnswer={quiz.selectAnswer}
                  onNext={quiz.goNext}
                  onPrevious={quiz.goPrevious}
                  onFinish={quiz.finishQuiz}
                />
              </div>
            </div>
          )}
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Built with React &middot; Test your web development knowledge
        </p>
      </div>
    </div>
  );
}
