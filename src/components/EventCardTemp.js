import React from 'react';
import { Card } from 'react-bootstrap';

const EventCard = ({ event }) => (
  <Card className="h-100 shadow-sm card-hover">
    <Card.Img variant="top" src={event.img} style={{ height: 180, objectFit: 'cover' }} />
    <Card.Body>
      <div className="d-flex justify-content-between align-items-center">
        <Card.Title className="mb-0">{event.title}</Card.Title>
        <small className="badge bg-secondary">{event.club}</small>
      </div>
      <Card.Text className="mt-2 mb-0">
        <strong>Date:</strong> {event.date}<br />
        <strong>Location:</strong> {event.location}
      </Card.Text>
    </Card.Body>
  </Card>
);

export default EventCard;
