import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown, Form, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const SiteNavbar = () => {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    
    navigate(`/events?search=${encodeURIComponent(q)}`);
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">DWIT Event Manager</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/events">Events</Nav.Link>
            <Nav.Link as={Link} to="/add">Add Event</Nav.Link>

            <NavDropdown title="Clubs">
              <NavDropdown.Item as={Link} to="/events?club=AI">AI Club</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/events?club=Programming">Programming</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/events?club=Gaming">Gaming</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/events?club=Society">Society</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Resources">
              <NavDropdown.Item href="https://github.com" target="_blank" rel="noreferrer">GitHub</NavDropdown.Item>
              <NavDropdown.Item href="https://react.dev" target="_blank" rel="noreferrer">React Docs</NavDropdown.Item>
              <NavDropdown.Item href="https://redux.js.org" target="_blank" rel="noreferrer">Redux</NavDropdown.Item>
              <NavDropdown.Item href="https://getbootstrap.com" target="_blank" rel="noreferrer">Bootstrap</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>

          <Form className="d-flex" onSubmit={onSearch}>
            <Form.Control
              size="sm"
              type="search"
              placeholder="Search events…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="me-2"
            />
            <Button size="sm" variant="outline-light" type="submit">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default SiteNavbar;
