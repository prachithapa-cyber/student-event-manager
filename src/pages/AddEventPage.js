import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addEvent } from '../store';
import { Form, Button, Container } from 'react-bootstrap';

const AddEventPage = () => {
  const [title, setTitle] = useState('');
  const [date, setDate]   = useState('');
  const [location, setLocation] = useState('');
  const [img, setImg] = useState('');
  const [club, setClub] = useState('AI');
  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();
    if (!title || !date || !location) return;
    dispatch(addEvent({
      id: Date.now(),
      title, date, location,
      img: img || undefined, 
      club
    }));
    setTitle(''); setDate(''); setLocation(''); setImg(''); setClub('AI');
    alert('Event added!');
  };

  return (
    <Container className="page-wrap">
      <h2 className="mb-3">Add Event</h2>
      <Form onSubmit={onSubmit} className="form-card">
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control value={title} onChange={(e)=>setTitle(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Date</Form.Label>
          <Form.Control type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Control value={location} onChange={(e)=>setLocation(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Image URL (optional)</Form.Label>
          <Form.Control value={img} onChange={(e)=>setImg(e.target.value)} placeholder="https://..." />
          <Form.Text muted>Leave blank to use default club image.</Form.Text>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Club</Form.Label>
          <Form.Select value={club} onChange={(e)=>setClub(e.target.value)}>
            <option>AI</option>
            <option>Programming</option>
            <option>Gaming</option>
            <option>Society</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="primary">Save</Button>
      </Form>
    </Container>
  );
};

export default AddEventPage;
