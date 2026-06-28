import React from 'react';
import { Form, Card } from 'react-bootstrap';

function QuestionItem({ question, index, selectedAnswer, onAnswer }) {
  return (
    <Card className="mb-4 shadow-sm">
      <Card.Body>
        <Card.Title style={{ fontSize: '1rem' }}>
          <span className="badge bg-primary me-2">Câu {index + 1}</span>
          {question.question}
        </Card.Title>
        <Form>
          {question.options.map((option, i) => (
            <Form.Check
              key={i}
              type="radio"
              id={`q${index}-opt${i}`}
              name={`question-${index}`}
              label={option}
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onAnswer(index, option)}
              className="my-2"
            />
          ))}
        </Form>
      </Card.Body>
    </Card>
  );
}

export default QuestionItem;
