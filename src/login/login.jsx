import React, { useState } from 'react';
import "./contact.css"
const Login = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    password: ''
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate password length
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setError('');
    setSubmittedData({
      name: formData.name,
      email: formData.email,
      message: formData.message
      // Do NOT return password for display
    });

    // Optionally reset form
    setFormData({
      name: '',
      email: '',
      message: '',
      password: ''
    });
  };

  return (
    <div className="contact-page">
      <h2>Contact Us</h2>

 <p className="contact-description">
        Have questions or feedback? Fill out the form below and we’ll get back to you as soon as possible.
      </p>


      <form onSubmit={handleSubmit} className="contact-form">
        <div className='forminput'>
          <label>Name:</label>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="input-name"
            required
          />
        </div>

        <div className='forminput'>
          <label>Email:</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="input-email"
            required
          />
        </div>

        <div className='forminput'>
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="input-message"
            required
          />
        </div>

        {/* <div className='forminput'>
          <label>Password:</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="input-password"
            required
          />
        </div> */}

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="submit-button">Submit</button>
      </form>

      {submittedData && (
        <div className="submitted-data">
          <h3>Submitted Info:</h3>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Message:</strong> {submittedData.message}</p>
        </div>
      )}
    </div>
  );
};

export default Login