import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Calendar from '../components/Calendar';
import { Container } from 'react-bootstrap';
import FeaturedEvents from '../components/FeaturedEvents';

const HomePage = () => {
  const events = useSelector(state => state.events.items);

  useEffect(() => {

  }, []);

  return (
    <div className="home-hero">
      <Container>
       
        <section className="hero text-center mt-4">
          <h1>Deerwalk Web Society</h1>
          <p className="lead">Student-led events, workshops, and meetups — all in one place.</p>
        </section>

       
        <section className="stats d-flex justify-content-around mt-5">
          <div className="stat-card text-center">
            <h3>{events.length}</h3>
            <p>Total Events</p>
          </div>
          <div className="stat-card text-center">
            <h3>4</h3>
            <p>Active Clubs</p>
          </div>
          <div className="stat-card text-center">
            <h3>9/10</h3>
            <p>Avg. Rating</p>
          </div>
        </section>

       
        <section className="text-center mt-8">
          <button className="px-8 py-3 bg-blue-500 text-black font-semibold rounded-lg shadow-md hover:bg-blue-600 transition duration-300">
            Get Started
          </button>
        </section>

       
        <section className="mt-5">
          
          <FeaturedEvents events={events} />
        </section>

       
        <section className="mt-5">
          <h2 className="mb-3">Calendar</h2>
          <Calendar events={events} />
        </section>
      </Container>
    </div>
  );
};

export default HomePage;
