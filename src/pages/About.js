import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const team = [
  { name: 'Nguyễn Văn A', role: 'Editor in Chief', emoji: '👨‍💼' },
  { name: 'Trần Thị B', role: 'Food Journalist', emoji: '👩‍🍳' },
  { name: 'Lê Văn C', role: 'Web Developer', emoji: '👨‍💻' },
];

function About() {
  return (
    <Container className="my-5">
      {/* Hero */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">About FoodNews</h2>
        <p className="text-muted lead">
          Your daily source for food news, recipes, and culinary inspiration from around the world.
        </p>
      </div>

      {/* Mission */}
      <Row className="align-items-center mb-5">
        <Col md={6}>
          <h4 className="fw-bold mb-3">Our Mission</h4>
          <p>
            FoodNews is dedicated to bringing you the latest and most interesting stories in the world of food.
            From breaking news about your favorite restaurant chains to exciting new recipes and food trends,
            we cover it all.
          </p>
          <p>
            Built as part of Lab 5 – React Router, this project demonstrates how to build a multi-page
            React application using React Router v6 and React Bootstrap.
          </p>
        </Col>
        <Col md={6} className="text-center">
          <div style={{ fontSize: '8rem' }}>🍽️</div>
        </Col>
      </Row>

      {/* Team */}
      <h4 className="fw-bold mb-4 text-center">Meet the Team</h4>
      <Row xs={1} md={3} className="g-4 mb-5">
        {team.map((member, i) => (
          <Col key={i}>
            <Card className="text-center h-100 shadow-sm">
              <Card.Body className="py-4">
                <div style={{ fontSize: '4rem' }}>{member.emoji}</div>
                <Card.Title className="mt-2">{member.name}</Card.Title>
                <Card.Text className="text-muted">{member.role}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Stats */}
      <Row className="text-center g-3">
        {[
          { value: '8+', label: 'News Articles' },
          { value: '5', label: 'Quiz Questions' },
          { value: '100%', label: 'React Router' },
        ].map((stat, i) => (
          <Col key={i} md={4}>
            <div className="bg-primary text-white rounded p-4">
              <h2 className="fw-bold">{stat.value}</h2>
              <p className="mb-0">{stat.label}</p>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default About;
