import React from 'react';
import { Container } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container className="text-center">
        <p className="mb-1">© 2024 FoodNews. All rights reserved.</p>
        <p className="mb-0 text-secondary">Lab 5 – React Router</p>
      </Container>
    </footer>
  );
}

export default Footer;
