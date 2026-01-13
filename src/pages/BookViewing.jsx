import { useState } from 'react';
import { yachts } from '../data/yachts';
import FormInput from '../components/FormInput';
import './BookViewing.css';

const BookViewing = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    yacht: '',
    viewingDate: '',
    timeSlot: '',
    message: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Viewing form submitted:', formData);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        yacht: '',
        viewingDate: '',
        timeSlot: '',
        message: '',
      });
    }, 3000);
  };

  const yachtOptions = yachts.map((yacht) => ({
    value: yacht.slug,
    label: yacht.name,
  }));

  const timeSlots = [
    { value: '10:00', label: '10:00' },
    { value: '12:00', label: '12:00' },
    { value: '14:00', label: '14:00' },
    { value: '16:00', label: '16:00' },
  ];

  return (
    <div className="book-viewing-page">
      <div className="book-viewing-hero">
        <div className="container">
          <h1>Book a Yacht Viewing</h1>
          <p>
            Schedule a private viewing to experience our yachts in person. 
            Our team will guide you through the vessel and answer any questions you may have.
          </p>
        </div>
      </div>
      <div className="container">
        <div className="book-viewing-content">
          <form onSubmit={handleSubmit} className="viewing-form">
            <div className="form-row">
              <FormInput
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <FormInput
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <FormInput
                label="Phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <FormInput
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <FormInput
              label="Yacht"
              type="select"
              name="yacht"
              value={formData.yacht}
              onChange={handleChange}
              options={yachtOptions}
            />
            <div className="form-row">
              <FormInput
                label="Preferred Viewing Date"
                type="date"
                name="viewingDate"
                value={formData.viewingDate}
                onChange={handleChange}
                required
              />
              <FormInput
                label="Preferred Time Slot"
                type="select"
                name="timeSlot"
                value={formData.timeSlot}
                onChange={handleChange}
                required
                options={timeSlots}
              />
            </div>
            <FormInput
              label="Message"
              type="textarea"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Any special requirements or questions..."
            />
            <button type="submit" className="btn btn-primary btn-large">
              Book Viewing
            </button>
          </form>
          {showSuccess && (
            <div className="success-toast">
              <p>✓ Thank you! Your viewing request has been submitted. We'll confirm the appointment soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookViewing;

