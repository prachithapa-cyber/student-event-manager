import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addEvent } from '../store';
import { Form, Button } from 'react-bootstrap';

function EventForm() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [img, setImg] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = e => {
    e.preventDefault();
    if (!title || !date || !location || !img) return;
    dispatch(addEvent({ id: Date.now(), title, date, location, img }));
    setTitle(''); setDate(''); setLocation(''); setImg('');
  };

  return (
    <Form onSubmit={handleSubmit} className="mt-4 mb-5">
      <h4>Add New Event</h4>
      <Form.Group className="mb-2">
        <Form.Label>Title</Form.Label>
        <Form.Control value={title} onChange={e => setTitle(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Date</Form.Label>
        <Form.Control type="date" value={date} onChange={e => setDate(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Location</Form.Label>
        <Form.Control value={location} onChange={e => setLocation(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Image URL</Form.Label>
        <Form.Control value={img} onChange={e => setImg(e.target.value)} />
      </Form.Group>
      <Button type="submit" variant="primary">Add Event</Button>
    </Form>
  );
}

export default EventForm;
