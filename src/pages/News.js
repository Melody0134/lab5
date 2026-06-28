import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import NewsCard from '../components/NewsCard';
import { newsList } from '../data/newsList';

function News() {
  return (
    <Container className="my-5">
      <h2 className="fw-bold mb-4">📰 Food News</h2>
      <Row xs={1} md={2} lg={4} className="g-4">
        {newsList.map((item) => (
          <Col key={item.id}>
            <NewsCard item={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default News;
