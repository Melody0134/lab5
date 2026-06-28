import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import SlideShow from '../components/SlideShow';
import NewsCard from '../components/NewsCard';
import { newsList } from '../data/newsList';

function Home() {
  const featured = newsList.slice(0, 3);

  return (
    <div>
      {/* Slideshow */}
      <SlideShow />

      {/* Featured News Section */}
      <Container className="my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Latest News</h2>
          <Button as={Link} to="/news" variant="outline-dark">
            View All →
          </Button>
        </div>
        <Row xs={1} md={3} className="g-4">
          {featured.map((item) => (
            <Col key={item.id}>
              <NewsCard item={item} />
            </Col>
          ))}
        </Row>
      </Container>

      {/* Quiz Banner */}
      <div className="bg-primary text-white py-5 text-center">
        <Container>
          <h3 className="fw-bold mb-3">Test Your Food Knowledge!</h3>
          <p className="mb-4">Take our fun quiz and see how much you know about food from around the world.</p>
          <Button as={Link} to="/quiz" variant="light" size="lg">
            Start Quiz 🎯
          </Button>
        </Container>
      </div>
    </div>
  );
}

export default Home;
