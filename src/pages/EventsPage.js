import React, { useMemo, useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Row, Col, Form } from 'react-bootstrap';
import EventCard from '../components/EventCardTemp';
import { useLocation } from 'react-router-dom';

const useQuery = () => new URLSearchParams(useLocation().search);

const EventsPage = () => {
  const all = useSelector(state => state.events.items);
  const [query, setQuery] = useState('');
  const [club, setClub] = useState('All');

  const urlq = useQuery().get('search') || '';
  const urlClub = useQuery().get('club') || 'All';

  useEffect(() => { setQuery(urlq); }, [urlq]);
  useEffect(() => { setClub(urlClub); }, [urlClub]);

  const list = useMemo(() => {
    return all.filter(e => {
      const matchText = (e.title + ' ' + e.location + ' ' + e.club)
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchClub = club === 'All' ? true : e.club === club;
      return matchText && matchClub;
    });
  }, [all, query, club]);

  return (
    <div className="page-wrap">
      <div className="page-header">
        <h2>All Events</h2>
        <div className="filters">
          <Form.Control
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Form.Select value={club} onChange={(e) => setClub(e.target.value)}>
            <option>All</option>
            <option>AI</option>
            <option>Programming</option>
            <option>Gaming</option>
            <option>Society</option>
          </Form.Select>
        </div>
      </div>

      <Row xs={1} md={2} lg={3} className="g-4">
        {list.map(e => (
          <Col key={e.id}><EventCard event={e} /></Col>
        ))}
        {list.length === 0 && <p className="text-muted">No events match your filters.</p>}
      </Row>
    </div>
  );
};

export default EventsPage;
