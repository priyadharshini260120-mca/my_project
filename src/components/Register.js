import React, { useState } from 'react';

const Register = () => {
  // Inputs-ஐ ஸ்டோர் பண்ணி வைக்கிற ஸ்டேட்
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    registerNumber: '',
    department: '',
    eventName: '',
    comments: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5001/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message || "Registration Successful!");
        // ஃபார்மை ரீசெட் பண்ணும் இடம்
        setFormData({
          studentName: '',
          email: '',
          registerNumber: '',
          department: '',
          eventName: '',
          comments: ''
        });
      } else {
        alert("Server Error: " + result.message);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      alert("Registration Failed. Backend server run aagutha nu check pannunga!");
    }
  };

  return (
    <section className="register" id="register">
      <h2>Student Registration</h2>
      <form id="registerForm" onSubmit={handleSubmit}>
        <input type="text" id="studentName" placeholder="Student Name" value={formData.studentName} onChange={handleChange} required />
        <input type="email" id="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
        <input type="text" id="registerNumber" placeholder="Register Number" value={formData.registerNumber} onChange={handleChange} required />
        <input type="text" id="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
        
        <select id="eventName" value={formData.eventName} onChange={handleChange} required>
          <option value="">Select Event</option>
          <option value="Coding Contest">Coding Contest</option>
          <option value="Paper Presentation">Paper Presentation</option>
          <option value="AI Workshop">AI Workshop</option>
          <option value="Web Design">Web Design</option>
          <option value="Quiz Competition">Quiz Competition</option>
        </select>
        
        <textarea id="comments" rows="5" placeholder="Comments" value={formData.comments} onChange={handleChange}></textarea>
        <button type="submit" className="submit-btn">Register Now</button>
      </form>
    </section>
  );
};

export default Register;