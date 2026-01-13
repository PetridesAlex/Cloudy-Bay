import { useState } from 'react';
import { yachts } from '../data/yachts';
import FormInput from '../components/FormInput';
import './BookNow.css';

const BookNow = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    charterDate: '',
    numberOfGuests: '',
    yacht: '',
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
    console.log('Booking form submitted:', formData);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        charterDate: '',
        numberOfGuests: '',
        yacht: '',
        message: '',
      });
    }, 3000);
  };

  const yachtOptions = yachts.map((yacht) => ({
    value: yacht.slug,
    label: yacht.name,
  }));

  return (
    <div className="book-now-page">
      <div className="book-now-hero">
        <div className="container">
          <h1>Book Now or Ask a Question</h1>
          <p>Fill out the form below and we'll get back to you as soon as possible.</p>
        </div>
      </div>
      <div className="container">
        <div className="book-now-content">
          <form onSubmit={handleSubmit} className="booking-form">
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
            <div className="form-row">
              <FormInput
                label="Charter Date"
                type="date"
                name="charterDate"
                value={formData.charterDate}
                onChange={handleChange}
              />
              <FormInput
                label="Number of Guests"
                type="number"
                name="numberOfGuests"
                value={formData.numberOfGuests}
                onChange={handleChange}
                placeholder="Enter number of guests"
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
            <FormInput
              label="Message"
              type="textarea"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Tell us about your charter requirements..."
            />
            <button type="submit" className="btn btn-primary btn-large">
              Submit Enquiry
            </button>
          </form>
          {showSuccess && (
            <div className="success-toast">
              <p>✓ Thank you! Your enquiry has been submitted successfully. We'll contact you soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookNow;

