import React from 'react';
import { useSelector } from 'react-redux';
import EventCard from './EventCardTemp';
import { Row, Col } from 'react-bootstrap';

function EventList() {
  const events = useSelector(state => state.events.items);

  if (!events || events.length === 0) return <p>No events yet 😅</p>;

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {events.map(event => (
        <Col key={event.id}>
          <EventCard event={event} />
        </Col>
      ))}
    </Row>
  );
}

export default EventList;

