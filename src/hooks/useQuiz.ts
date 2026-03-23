import { useState, useCallback, useRef, useEffect } from 'react';
import { quizData, Question } from '@/data/quizData';

export interface QuizState {
  currentQuestion: number;
  answers: Record<number, number>;
  isAnswered: Record<number, boolean>;
  isComplete: boolean;
  startTime: number;
  endTime: number | null;
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    isAnswered: {},
    isComplete: false,
    startTime: Date.now(),
    endTime: null,
  });

  const timerRef = useRef<number>(Date.now());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (state.isComplete) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - timerRef.current) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [state.isComplete]);

  const selectAnswer = useCallback((questionIndex: number, answerIndex: number) => {
    if (state.isAnswered[questionIndex]) return;
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionIndex]: answerIndex },
      isAnswered: { ...prev.isAnswered, [questionIndex]: true },
    }));
  }, [state.isAnswered]);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < quizData.length) {
      setState(prev => ({ ...prev, currentQuestion: index }));
    }
  }, []);

  const goNext = useCallback(() => {
    setState(prev => {
      if (prev.currentQuestion < quizData.length - 1) {
        return { ...prev, currentQuestion: prev.currentQuestion + 1 };
      }
      return prev;
    });
  }, []);

  const goPrevious = useCallback(() => {
    setState(prev => {
      if (prev.currentQuestion > 0) {
        return { ...prev, currentQuestion: prev.currentQuestion - 1 };
      }
      return prev;
    });
  }, []);

  const finishQuiz = useCallback(() => {
    setState(prev => ({
      ...prev,
      isComplete: true,
      endTime: Date.now(),
    }));
  }, []);

  const restartQuiz = useCallback(() => {
    timerRef.current = Date.now();
    setElapsed(0);
    setState({
      currentQuestion: 0,
      answers: {},
      isAnswered: {},
      isComplete: false,
      startTime: Date.now(),
      endTime: null,
    });
  }, []);

  const getScore = useCallback(() => {
    let correct = 0;
    quizData.forEach((q, i) => {
      if (state.answers[i] === q.correctAnswer) correct++;
    });
    return correct;
  }, [state.answers]);

  const totalQuestions = quizData.length;
  const answeredCount = Object.keys(state.isAnswered).length;
  const allAnswered = answeredCount === totalQuestions;
  const currentQ = quizData[state.currentQuestion];
  const isCurrentAnswered = !!state.isAnswered[state.currentQuestion];
  const selectedAnswer = state.answers[state.currentQuestion];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timeTaken = state.endTime
    ? Math.floor((state.endTime - state.startTime) / 1000)
    : elapsed;

  return {
    state,
    currentQ,
    isCurrentAnswered,
    selectedAnswer,
    totalQuestions,
    answeredCount,
    allAnswered,
    timeTaken,
    elapsed,
    formatTime,
    selectAnswer,
    goToQuestion,
    goNext,
    goPrevious,
    finishQuiz,
    restartQuiz,
    getScore,
    questions: quizData,
  };
}
