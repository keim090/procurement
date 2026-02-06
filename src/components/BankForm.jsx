import React, { useState } from 'react';
import { bankAPI } from '../services/api';
import './BankForm.css';

// Country codes list
const COUNTRY_CODES = [
  { code: '+1', country: 'USA/Canada' },
  { code: '+44', country: 'United Kingdom' },
  { code: '+61', country: 'Australia' },
  { code: '+81', country: 'Japan' },
  { code: '+86', country: 'China' },
  { code: '+91', country: 'India' },
  { code: '+33', country: 'France' },
  { code: '+49', country: 'Germany' },
  { code: '+39', country: 'Italy' },
  { code: '+34', country: 'Spain' },
  { code: '+31', country: 'Netherlands' },
  { code: '+46', country: 'Sweden' },
  { code: '+47', country: 'Norway' },
  { code: '+41', country: 'Switzerland' },
  { code: '+43', country: 'Austria' },
  { code: '+32', country: 'Belgium' },
  { code: '+353', country: 'Ireland' },
  { code: '+358', country: 'Finland' },
  { code: '+45', country: 'Denmark' },
  { code: '+48', country: 'Poland' },
  { code: '+420', country: 'Czech Republic' },
  { code: '+36', country: 'Hungary' },
  { code: '+40', country: 'Romania' },
  { code: '+355', country: 'Albania' },
  { code: '+385', country: 'Croatia' },
  { code: '+30', country: 'Greece' },
  { code: '+90', country: 'Turkey' },
  { code: '+972', country: 'Israel' },
  { code: '+971', country: 'United Arab Emirates' },
  { code: '+966', country: 'Saudi Arabia' },
  { code: '+965', country: 'Kuwait' },
  { code: '+974', country: 'Qatar' },
  { code: '+20', country: 'Egypt' },
  { code: '+212', country: 'Morocco' },
  { code: '+216', country: 'Tunisia' },
  { code: '+27', country: 'South Africa' },
  { code: '+254', country: 'Kenya' },
  { code: '+256', country: 'Uganda' },
  { code: '+233', country: 'Ghana' },
  { code: '+234', country: 'Nigeria' },
  { code: '+265', country: 'Malawi' },
  { code: '+263', country: 'Zimbabwe' },
  { code: '+260', country: 'Zambia' },
  { code: '+57', country: 'Colombia' },
  { code: '+55', country: 'Brazil' },
  { code: '+52', country: 'Mexico' },
  { code: '+56', country: 'Chile' },
  { code: '+54', country: 'Argentina' },
  { code: '+51', country: 'Peru' },
  { code: '+64', country: 'New Zealand' },
];

const BankForm = ({ onBankAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    contact_person: '',
    email: '',
    phone_country_code: '+263',
    phone: '',
    address: '',
    city: '',
    country: ''
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Bank name is required';
    }
    if (!formData.code.trim()) {
      newErrors.code = 'Bank code is required';
    }
    if (!formData.contact_person.trim()) {
      newErrors.contact_person = 'Contact person is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.phone_country_code) {
      newErrors.phone_country_code = 'Country code is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await bankAPI.create(formData);
      
      setSuccessMessage(`Bank "${formData.name}" added successfully!`);
      
      // Reset form
      setFormData({
        name: '',
        code: '',
        contact_person: '',
        email: '',
        phone_country_code: '+263',
        phone: '',
        address: '',
        city: '',
        country: ''
      });

      // Notify parent component
      if (onBankAdded) {
        onBankAdded(result);
      }

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      if (error.message.includes('already exists')) {
        setErrors({ name: 'A bank with this name already exists' });
      } else {
        setErrors({ submit: 'Failed to add bank. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bank-form-container">
      <div className="form-header">
        <h2>Add New Bank</h2>
        <p>Enter bank information that will be available for contract selection</p>
      </div>

      <form onSubmit={handleSubmit} className="bank-form">
        {/* Success Message */}
        {successMessage && (
          <div className="alert alert-success">
            <span>✓</span> {successMessage}
          </div>
        )}

        {/* Submit Error */}
        {errors.submit && (
          <div className="alert alert-error">
            <span>✕</span> {errors.submit}
          </div>
        )}

        <div className="form-section">
          <h3>Bank Information</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Bank Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter bank name"
                className={errors.name ? 'input-error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="code">Bank Code *</label>
              <input
                type="text"
                id="code"
                name="code"
                value={formData.code}
                onChange={handleChange}
                placeholder="e.g., SWIFT code"
                className={errors.code ? 'input-error' : ''}
              />
              {errors.code && <span className="error-message">{errors.code}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact_person">Contact Person *</label>
            <input
              type="text"
              id="contact_person"
              name="contact_person"
              value={formData.contact_person}
              onChange={handleChange}
              placeholder="Enter contact person name"
              className={errors.contact_person ? 'input-error' : ''}
            />
            {errors.contact_person && <span className="error-message">{errors.contact_person}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="bank@example.com"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone_country_code">Country Code *</label>
              <select
                id="phone_country_code"
                name="phone_country_code"
                value={formData.phone_country_code}
                onChange={handleChange}
                className={errors.phone_country_code ? 'input-error' : ''}
              >
                <option value="">Select country code</option>
                {COUNTRY_CODES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.code} - {item.country}
                  </option>
                ))}
              </select>
              {errors.phone_country_code && <span className="error-message">{errors.phone_country_code}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g., 123-4567 or 1234567"
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Location Information</h3>
          
          <div className="form-group">
            <label htmlFor="address">Address *</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Street address"
              className={errors.address ? 'input-error' : ''}
            />
            {errors.address && <span className="error-message">{errors.address}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                className={errors.city ? 'input-error' : ''}
              />
              {errors.city && <span className="error-message">{errors.city}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="country">Country *</label>
              <input
                type="text"
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Country"
                className={errors.country ? 'input-error' : ''}
              />
              {errors.country && <span className="error-message">{errors.country}</span>}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Adding Bank...' : 'Add Bank'}
          </button>
          <button
            type="reset"
            className="btn btn-secondary"
            onClick={() => {
              setFormData({
                name: '',
                code: '',
                contact_person: '',
                email: '',
                phone_country_code: '+263',
                phone: '',
                address: '',
                city: '',
                country: ''
              });
              setErrors({});
            }}
          >
            Clear Form
          </button>
        </div>

        <p className="form-note">* Required fields</p>
      </form>
    </div>
  );
};

export default BankForm;
