'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MOCK_QUIZZES, MOCK_COURSES } from '@/lib/mock-data';
import { useAuth } from '@/lib/auth-context';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  const { user, completeQuiz, isEnrolled } = useAuth();

  const quiz = MOCK_QUIZZES.find(q => q.courseId === courseId);
  const course = MOCK_COURSES.find(c => c.id === courseId);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  if (!quiz || !course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Quiz not found</h1>
          <Link href="/courses">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!isEnrolled(courseId)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-foreground mb-4">Enroll to Take Quiz</h1>
          <p className="text-muted-foreground mb-6">You need to enroll in this course to take the quiz.</p>
          <Link href={`/courses/${courseId}`}>
            <Button>Enroll Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];
  const selectedAnswer = answers[question.id];

  const handleSelectAnswer = (optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [question.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let correctCount = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const score = (correctCount / quiz.questions.length) * 100;
    
    // Save quiz completion
    if (user) {
      completeQuiz(quiz.id, score);
    }
    
    setShowResults(true);
  };

  if (showResults) {
    const correctCount = Object.entries(answers).filter(
      ([questionId, answerIndex]) => {
        const q = quiz.questions.find(q => q.id === questionId);
        return q && answerIndex === q.correctAnswer;
      }
    ).length;
    const score = (correctCount / quiz.questions.length) * 100;
    const passed = score >= quiz.passingScore;

    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${
              passed ? 'bg-green-100' : 'bg-red-100'
            }`}>
              <span className={`text-3xl font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>
                {Math.round(score)}%
              </span>
            </div>

            <h1 className="text-3xl font-bold text-foreground mb-2">
              {passed ? 'Congratulations!' : 'Good Effort!'}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {passed
                ? `You passed the ${quiz.title}!`
                : `You scored ${Math.round(score)}%. The passing score is ${quiz.passingScore}%.`}
            </p>

            <div className="bg-background border border-border rounded-lg p-6 mb-8 text-left">
              <h2 className="font-semibold text-foreground mb-4">Results Summary</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Questions Correct:</span>
                  <span className="font-semibold text-foreground">{correctCount}/{quiz.questions.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Your Score:</span>
                  <span className="font-semibold text-foreground">{Math.round(score)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passing Score:</span>
                  <span className="font-semibold text-foreground">{quiz.passingScore}%</span>
                </div>
              </div>
            </div>

            {!passed && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 text-left">
                <p className="text-sm text-yellow-900">
                  Review the course materials and try again to pass the quiz!
                </p>
              </div>
            )}

            <div className="flex gap-4 flex-wrap justify-center">
              <Button onClick={() => {
                setCurrentQuestion(0);
                setAnswers({});
                setShowResults(false);
              }} variant="outline">
                Retake Quiz
              </Button>
              <Link href={`/courses/${courseId}`}>
                <Button>Back to Course</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-foreground">{quiz.title}</h1>
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1}/{quiz.questions.length}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">{question.text}</h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition ${
                  selectedAnswer === index
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                      selectedAnswer === index
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}
                  >
                    {selectedAnswer === index && (
                      <div className="w-2 h-2 bg-primary-foreground rounded-full" />
                    )}
                  </div>
                  <span className="font-medium text-foreground">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 justify-between mb-8">
          <Button
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            variant="outline"
          >
            Previous
          </Button>

          <div className="flex gap-2 justify-center flex-wrap">
            {quiz.questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-10 h-10 rounded-lg border transition ${
                  idx === currentQuestion
                    ? 'bg-primary text-primary-foreground border-primary'
                    : answers[q.id] !== undefined
                    ? 'bg-green-100 text-green-700 border-green-300'
                    : 'bg-muted border-border hover:border-primary'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <Button
            onClick={handleNext}
            disabled={selectedAnswer === undefined}
          >
            {currentQuestion === quiz.questions.length - 1 ? 'Submit' : 'Next'}
          </Button>
        </div>
      </div>
    </main>
  );
}
