import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Register from './components/Register';

const Hero = () => (
  <section className="hero" id="home">
    <div className="overlay">
      <h1>COLLEGE CULTURAL FEST 2026</h1>
      <p>Innovation • Talent • Technology • Success</p>
      <button className="btn" onClick={() => document.getElementById('register').scrollIntoView({ behavior: 'smooth' })}>Register Now</button>
    </div>
  </section>
);

const About = () => (
  <section className="about">
    <h2>About The Event</h2>
    <p>Join us for the biggest inter-college technical and cultural festival. Participate in competitions, workshops and fun activities.</p>
  </section>
);

const Events = () => (
  <section className="events" id="events">
    <h2>Featured Events</h2>
    <div className="event-grid">
      <div className="card"><h3>💻 Coding Contest</h3><p>Programming challenges and problem solving.</p></div>
      <div className="card"><h3>📄 Paper Presentation</h3><p>Present your innovative research ideas.</p></div>
      <div className="card"><h3>🤖 AI Workshop</h3><p>Learn Artificial Intelligence concepts.</p></div>
      <div className="card"><h3>🌐 Web Design</h3><p>Create creative and responsive websites.</p></div>
      <div className="card"><h3>🎤 Singing Competition</h3><p>Showcase your musical talent.</p></div>
      <div className="card"><h3>💃 Dance Competition</h3><p>Perform and entertain the audience.</p></div>
      <div className="card"><h3>🧠 Quiz Competition</h3><p>Test your knowledge and win prizes.</p></div>
      <div className="card"><h3>🎮 Gaming Tournament</h3><p>Compete with top gamers.</p></div>
    </div>
  </section>
);

const Stats = () => (
  <section className="stats">
    <h2>Event Highlights</h2>
    <div className="stats-container">
      <div className="stat-box"><h3>1000+</h3><p>Participants</p></div>
      <div className="stat-box"><h3>15+</h3><p>Events</p></div>
      <div className="stat-box"><h3>20+</h3><p>Colleges</p></div>
      <div className="stat-box"><h3>₹50,000</h3><p>Prize Pool</p></div>
    </div>
  </section>
);

const Schedule = () => (
  <section className="schedule" id="schedule">
    <h2>Event Schedule</h2>
    <table>
      <thead>
        <tr><th>Time</th><th>Event</th><th>Venue</th></tr>
      </thead>
      <tbody>
        <tr><td>09:00 AM</td><td>Inauguration</td><td>Main Auditorium</td></tr>
        <tr><td>10:00 AM</td><td>Coding Contest</td><td>Computer Lab</td></tr>
        <tr><td>11:30 AM</td><td>Paper Presentation</td><td>Seminar Hall</td></tr>
        <tr><td>02:00 PM</td><td>Quiz Competition</td><td>Conference Hall</td></tr>
        <tr><td>04:00 PM</td><td>Cultural Events</td><td>Open Stage</td></tr>
      </tbody>
    </table>
  </section>
);

const Gallery = () => (
  <section className="gallery" id="gallery">
    <h2>Event Gallery</h2>
    <div className="gallery-grid">
      <img src="https://images.unsplash.com/photo-1511578314322-379afb476865" alt="Gallery 1" />
      <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30" alt="Gallery 2" />
      <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678" alt="Gallery 3" />
      <img src="https://images.unsplash.com/photo-1515169067868-5387ec356754" alt="Gallery 4" />
    </div>
  </section>
);

const Contact = () => (
  <section className="contact" id="contact">
    <h2>Contact Us</h2>
    <p>Email: collegefest2026@gmail.com</p>
    <p>Phone: +91 9876543210</p>
    <p>Venue: MCA Department, College Campus</p>
  </section>
);

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Stats />
      <Schedule />
      <Gallery />
      <Register />
      <Contact />
      <footer>
        © 2026 College Event Management System | MCA Mini Project
      </footer>
    </div>
  );
}

export default App;