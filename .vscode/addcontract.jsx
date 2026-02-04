import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSave, FiX, FiCalendar, FiDollarSign, FiBank } from 'react-icons/fi';

const AddContract = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    supplierName: '',
    contractDate: '',
    commencementDate: '',
    contractValue: '',
    expectedDelivery: '',
    advanceBank: '',
    advanceValue: '',
    advanceIssueDate: '',
    advanceExpiryDate: '',
    contractExpiryDate: '',
    extendedDelivery: '',
    extendedContract: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Generate contract number
    const contractNumber = `CON/${new Date().getFullYear()}/${(new Date().getMonth() + 1).toString().padStart(2, '0')}/${Math.floor(Math.random() * 1000).toString().padStart(4, '0')}`;
    
    // Save to localStorage or API
    const contracts = JSON.parse(localStorage.getItem('contracts') || '[]');
    contracts.push({
      id: Date.now(),
      contractNumber,
      ...formData,
      status: 'Open',
      createdAt: new Date().toISOString()
    });
    localStorage.setItem('contracts', JSON.stringify(contracts));
    
    alert(`Contract ${contractNumber} added successfully!`);
    navigate('/contracts');
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1><i className="fas fa-plus-circle"></i> Add New Contract</h1>
        <p>Fill in all contract details as per procurement requirements</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {/* Row 1 */}
            <div className="form-group">
              <label><FiCalendar /> Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Supplier Name *</label>
              <input
                type="text"
                name="supplierName"
                value={formData.supplierName}
                onChange={handleChange}
                placeholder="Enter supplier name"
                required
              />
            </div>

            <div className="form-group">
              <label>Contract Date *</label>
              <input
                type="date"
                name="contractDate"
                value={formData.contractDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Row 2 */}
            <div className="form-group">
              <label>Commencement Date *</label>
              <input
                type="date"
                name="commencementDate"
                value={formData.commencementDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label><FiDollarSign /> Contract Value *</label>
              <input
                type="number"
                name="contractValue"
                value={formData.contractValue}
                onChange={handleChange}
                placeholder="Enter contract value"
                required
              />
            </div>

            <div className="form-group">
              <label>Expected Delivery Date *</label>
              <input
                type="date"
                name="expectedDelivery"
                value={formData.expectedDelivery}
                onChange={handleChange}
                required
              />
            </div>

            {/* Row 3 - Advance Payment Details */}
            <div className="form-group full-width">
              <h3><FiBank /> Advance Payment Guarantee Details</h3>
            </div>

            <div className="form-group">
              <label>Issue Bank</label>
              <input
                type="text"
                name="advanceBank"
                value={formData.advanceBank}
                onChange={handleChange}
                placeholder="Bank name"
              />
            </div>

            <div className="form-group">
              <label>Advance Value</label>
              <input
                type="number"
                name="advanceValue"
                value={formData.advanceValue}
                onChange={handleChange}
                placeholder="Advance amount"
              />
            </div>

            <div className="form-group">
              <label>Issue Date</label>
              <input
                type="date"
                name="advanceIssueDate"
                value={formData.advanceIssueDate}
                onChange={handleChange}
              />
            </div>

            {/* Row 4 */}
            <div className="form-group">
              <label>Advance Expiry Date</label>
              <input
                type="date"
                name="advanceExpiryDate"
                value={formData.advanceExpiryDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Contract Expiry Date</label>
              <input
                type="date"
                name="contractExpiryDate"
                value={formData.contractExpiryDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Extended Delivery Date</label>
              <input
                type="date"
                name="extendedDelivery"
                value={formData.extendedDelivery}
                onChange={handleChange}
              />
            </div>

            {/* Row 5 */}
            <div className="form-group">
              <label>Extended Contract Date</label>
              <input
                type="date"
                name="extendedContract"
                value={formData.extendedContract}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => navigate('/contracts')}>
              <FiX /> Cancel
            </button>
            <button type="submit" className="btn-submit">
              <FiSave /> Save Contract
            </button>
          </div>
        </form>
      </div>

      {/* Output Preview Section */}
      <div className="output-card">
        <h3><i className="fas fa-file-export"></i> Output Preview</h3>
        <div className="output-grid">
          <div className="output-item">
            <label>Contract Value Output:</label>
            <div className="output-value">${formData.contractValue || '0'}</div>
          </div>
          <div className="output-item">
            <label>Advance Expiry Date:</label>
            <div className="output-value">{formData.advanceExpiryDate || 'N/A'}</div>
          </div>
          <div className="output-item">
            <label>Contract Expiry Date:</label>
            <div className="output-value">{formData.contractExpiryDate || 'N/A'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddContract;