import React, { useState } from 'react';
import { Container, Button, Alert, ProgressBar } from 'react-bootstrap';
import QuestionItem from '../components/QuestionItem';
import { quizData } from '../data/quizData';

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (index, value) => {
    setAnswers((prev) => ({ ...prev, [index]: value }));
  };

  const handleSubmit = () => {
    let count = 0;
    quizData.forEach((q, i) => {
      if (answers[i] === q.answer) count++;
    });
    setScore(count);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const answered = Object.keys(answers).length;
  const percent = Math.round((answered / quizData.length) * 100);

  return (
    <Container className="my-5" style={{ maxWidth: '720px' }}>
      <h2 className="fw-bold mb-2">🎯 Food Knowledge Quiz</h2>
      <p className="text-muted mb-4">Answer all {quizData.length} questions, then click Submit.</p>

      {submitted && (
        <Alert variant={score >= 3 ? 'success' : 'warning'} className="mb-4">
          <Alert.Heading>
            {score >= 3 ? '🎉 Well done!' : '😅 Keep practicing!'}
          </Alert.Heading>
          <p>
            You scored <strong>{score}/{quizData.length}</strong> correct answers.
          </p>
          <Button variant="outline-secondary" size="sm" onClick={handleReset}>
            Try Again
          </Button>
        </Alert>
      )}

      {!submitted && (
        <div className="mb-4">
          <div className="d-flex justify-content-between mb-1">
            <small className="text-muted">Progress</small>
            <small className="text-muted">{answered}/{quizData.length} answered</small>
          </div>
          <ProgressBar now={percent} variant="primary" />
        </div>
      )}

      {quizData.map((q, index) => (
        <QuestionItem
          key={q.id}
          question={q}
          index={index}
          selectedAnswer={answers[index]}
          onAnswer={handleAnswer}
        />
      ))}

      {!submitted && (
        <div className="text-center mt-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handleSubmit}
            disabled={answered < quizData.length}
          >
            {answered < quizData.length
              ? `Answer all questions (${answered}/${quizData.length})`
              : 'Submit Answers ✔'}
          </Button>
        </div>
      )}
    </Container>
  );
}

export default Quiz;
