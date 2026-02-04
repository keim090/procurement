import React, { useState, useEffect } from 'react';
import { supplierAPI, bankAPI, contractAPI } from '../services/api';
import './ContractForm.css';

const ContractForm = ({ onSubmit, onContractAdded }) => {
  const [formData, setFormData] = useState({
    date: '',
    supplierId: '',
    supplierName: '',
    contractDate: '',
    commencementDate: '',
    contractValue: '',
    expectedDeliveryDate: '',
    bankId: '',
    advancePaymentBank: '',
    advancePaymentValue: ''
  });

  const [suppliers, setSuppliers] = useState([]);
  const [banks, setBanks] = useState([]);
  const [loadingSuppliers, setLoadingSuppliers] = useState(true);
  const [loadingBanks, setLoadingBanks] = useState(true);

  const [errors, setErrors] = useState({});

  // Load suppliers and banks on component mount
  useEffect(() => {
    const loadData = async () => {
      setLoadingSuppliers(true);
      setLoadingBanks(true);
      
      const suppliersData = await supplierAPI.getAll();
      const banksData = await bankAPI.getAll();
      
      setSuppliers(suppliersData);
      setBanks(banksData);
      setLoadingSuppliers(false);
      setLoadingBanks(false);
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Handle supplier selection
    if (name === 'supplierId') {
      const selectedSupplier = suppliers.find(s => s.id.toString() === value);
      setFormData(prev => ({
        ...prev,
        supplierId: value,
        supplierName: selectedSupplier ? selectedSupplier.name : ''
      }));
      return;
    }
    
    // Handle bank selection
    if (name === 'bankId') {
      const selectedBank = banks.find(b => b.id.toString() === value);
      setFormData(prev => ({
        ...prev,
        bankId: value,
        advancePaymentBank: selectedBank ? selectedBank.name : ''
      }));
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.supplierId) newErrors.supplierId = 'Supplier is required';
    if (!formData.contractDate) newErrors.contractDate = 'Contract date is required';
    if (!formData.commencementDate) newErrors.commencementDate = 'Commencement date is required';
    if (!formData.contractValue) newErrors.contractValue = 'Contract value is required';
    if (!formData.expectedDeliveryDate) newErrors.expectedDeliveryDate = 'Delivery date is required';
    if (!formData.bankId) newErrors.bankId = 'Bank is required';
    if (!formData.advancePaymentValue) newErrors.advancePaymentValue = 'Payment value is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Submit to database
      const contractData = {
        date: formData.date,
        supplier_id: parseInt(formData.supplierId),
        contract_date: formData.contractDate,
        commencement_date: formData.commencementDate,
        contract_value: parseFloat(formData.contractValue),
        expected_delivery_date: formData.expectedDeliveryDate,
        bank_id: parseInt(formData.bankId),
        advance_payment_value: parseFloat(formData.advancePaymentValue),
        status: 'Open'
      };

      contractAPI.create(contractData)
        .then(response => {
          // Call parent callback with the new contract
          onSubmit({
            id: response.id,
            ...contractData,
            supplierName: formData.supplierName,
            advancePaymentBank: formData.advancePaymentBank
          });

          // Notify parent that contract was added
          if (onContractAdded) {
            onContractAdded();
          }

          // Reset form
          setFormData({
            date: '',
            supplierId: '',
            supplierName: '',
            contractDate: '',
            commencementDate: '',
            contractValue: '',
            expectedDeliveryDate: '',
            bankId: '',
            advancePaymentBank: '',
            advancePaymentValue: ''
          });
          setErrors({});

          alert('Contract added successfully!');
        })
        .catch(error => {
          console.error('Error adding contract:', error);
          alert('Error adding contract. Please try again.');
        });
    }
  };

  return (
    <div className="form-container">
      <h2>Contract Entry Form</h2>
      <form onSubmit={handleSubmit} className="contract-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date:</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={errors.date ? 'input-error' : ''}
            />
            {errors.date && <span className="error-message">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="supplierId">Name of Supplier:</label>
            {loadingSuppliers ? (
              <select disabled>
                <option>Loading suppliers...</option>
              </select>
            ) : (
              <select
                id="supplierId"
                name="supplierId"
                value={formData.supplierId}
                onChange={handleChange}
                className={errors.supplierId ? 'input-error' : ''}
              >
                <option value="">-- Select Supplier --</option>
                {suppliers.map(supplier => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name}
                  </option>
                ))}
              </select>
            )}
            {errors.supplierId && <span className="error-message">{errors.supplierId}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contractDate">Contract Date:</label>
            <input
              type="date"
              id="contractDate"
              name="contractDate"
              value={formData.contractDate}
              onChange={handleChange}
              className={errors.contractDate ? 'input-error' : ''}
            />
            {errors.contractDate && <span className="error-message">{errors.contractDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="commencementDate">Contract Commencement Date:</label>
            <input
              type="date"
              id="commencementDate"
              name="commencementDate"
              value={formData.commencementDate}
              onChange={handleChange}
              className={errors.commencementDate ? 'input-error' : ''}
            />
            {errors.commencementDate && <span className="error-message">{errors.commencementDate}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contractValue">Contract Value:</label>
            <input
              type="number"
              id="contractValue"
              name="contractValue"
              value={formData.contractValue}
              onChange={handleChange}
              placeholder="Enter contract value"
              className={errors.contractValue ? 'input-error' : ''}
            />
            {errors.contractValue && <span className="error-message">{errors.contractValue}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="expectedDeliveryDate">Expected Delivery Date:</label>
            <input
              type="date"
              id="expectedDeliveryDate"
              name="expectedDeliveryDate"
              value={formData.expectedDeliveryDate}
              onChange={handleChange}
              className={errors.expectedDeliveryDate ? 'input-error' : ''}
            />
            {errors.expectedDeliveryDate && <span className="error-message">{errors.expectedDeliveryDate}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="bankId">Advance Payment Guarantee Issue Bank:</label>
            {loadingBanks ? (
              <select disabled>
                <option>Loading banks...</option>
              </select>
            ) : (
              <select
                id="bankId"
                name="bankId"
                value={formData.bankId}
                onChange={handleChange}
                className={errors.bankId ? 'input-error' : ''}
              >
                <option value="">-- Select Bank --</option>
                {banks.map(bank => (
                  <option key={bank.id} value={bank.id}>
                    {bank.name}
                  </option>
                ))}
              </select>
            )}
            {errors.bankId && <span className="error-message">{errors.bankId}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="advancePaymentValue">Advance Payment Guarantee Value:</label>
            <input
              type="number"
              id="advancePaymentValue"
              name="advancePaymentValue"
              value={formData.advancePaymentValue}
              onChange={handleChange}
              placeholder="Enter guarantee value"
              className={errors.advancePaymentValue ? 'input-error' : ''}
            />
            {errors.advancePaymentValue && <span className="error-message">{errors.advancePaymentValue}</span>}
          </div>
        </div>

        <button type="submit" className="submit-btn">Submit Contract</button>
      </form>
    </div>
  );
};

export default ContractForm;
