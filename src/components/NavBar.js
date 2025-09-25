import React from 'react'
import { Container, Navbar } from 'react-bootstrap';

const NavBar = () => {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">Checkpoint JSX & React components</Navbar.Brand>
      </Container>
    </Navbar>
  );
}

export default NavBar