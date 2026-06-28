import React, { useState } from 'react';
import { Carousel } from 'react-bootstrap';
import { newsList } from '../data/newsList';

function SlideShow() {
  const [index, setIndex] = useState(0);
  // Lấy 4 tin đầu cho slideshow
  const slides = newsList.slice(0, 4);

  return (
    <Carousel activeIndex={index} onSelect={(i) => setIndex(i)}>
      {slides.map((item) => (
        <Carousel.Item key={item.id}>
          <img
            className="d-block w-100"
            src={item.images}
            alt={item.title}
            style={{ height: '450px', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = `https://picsum.photos/seed/${item.id}/900/450`;
            }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded p-3">
            <h5>{item.title}</h5>
            <p className="d-none d-md-block">{item.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default SlideShow;
