import React from 'react';
import { Card } from 'react-bootstrap';

function NewsCard({ item }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={item.images}
        style={{ height: '200px', objectFit: 'cover' }}
        onError={(e) => {
          e.target.src = `https://picsum.photos/seed/${item.id}/400/200`;
        }}
      />
      <Card.Body>
        <Card.Title style={{ fontSize: '0.95rem', fontWeight: '600' }}>
          {item.title}
        </Card.Title>
        <Card.Text className="text-muted" style={{ fontSize: '0.85rem' }}>
          {item.description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default NewsCard;
