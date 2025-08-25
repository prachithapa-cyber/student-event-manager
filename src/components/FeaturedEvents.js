import { Carousel, Card, Button, Row, Col } from 'react-bootstrap';

const FeaturedEvents = ({ events }) => (
  <div className="featured-events my-5">
    <h2 className="mb-4 text-center">Featured Events</h2>
    <Carousel indicators={false}>
      {events.map((event, idx) => (
        <Carousel.Item key={idx}>
          <Row className="justify-content-center">
            <Col xs={10} md={8}>
              <Card className="shadow-sm">
                <Card.Img variant="top" src={event.img} style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body>
                  <Card.Title>{event.title}</Card.Title>
                  <Card.Text>
                    <strong>Date:</strong> {event.date} <br />
                    <strong>Location:</strong> {event.location}
                  </Card.Text>
                  <Button variant="primary">Details</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  </div>
);

export default FeaturedEvents;
