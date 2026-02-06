import React, { useState, useEffect } from 'react';
import { supplierAPI, bankAPI, contractAPI } from '../services/api';
import './ContractForm.css';

const ContractForm = ({ onSubmit, onContractAdded, initialData, onUpdate }) => {
  const [formData, setFormData] = useState({
    date: '',
    supplier_id: '',
    supplier_name: '',
    contract_date: '',
    commencement_date: '',
    contract_value: '',
    expected_delivery_date: '',
    bank_id: '',
    bank_name: '',
    advance_payment_guarantee_value: '',
    advance_payment_guarantee_issue_date: '',
    advance_payment_guarantee_expiry_date: '',
    contract_expiry_date: '',
    date_extended_delivery: '',
    date_extended_contract: ''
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

  // If editing an existing contract, populate the form
  useEffect(() => {
    if (!initialData) return;

    setFormData({
      date: initialData.date || '',
      supplier_id: initialData.supplier_id ? initialData.supplier_id.toString() : '',
      supplier_name: initialData.supplier_name || '',
      contract_date: initialData.contract_date || '',
      commencement_date: initialData.commencement_date || '',
      contract_value: initialData.contract_value || '',
      expected_delivery_date: initialData.expected_delivery_date || '',
      bank_id: initialData.bank_id ? initialData.bank_id.toString() : '',
      bank_name: initialData.bank_name || '',
      advance_payment_guarantee_value: initialData.advance_payment_guarantee_value || '',
      advance_payment_guarantee_issue_date: initialData.advance_payment_guarantee_issue_date || '',
      advance_payment_guarantee_expiry_date: initialData.advance_payment_guarantee_expiry_date || '',
      contract_expiry_date: initialData.contract_expiry_date || '',
      date_extended_delivery: initialData.date_extended_delivery || '',
      date_extended_contract: initialData.date_extended_contract || ''
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Handle supplier selection
    if (name === 'supplier_id') {
      const selectedSupplier = suppliers.find(s => s.id.toString() === value);
      setFormData(prev => ({
        ...prev,
        supplier_id: value,
        supplier_name: selectedSupplier ? selectedSupplier.name : ''
      }));
      return;
    }
    
    // Handle bank selection
    if (name === 'bank_id') {
      const selectedBank = banks.find(b => b.id.toString() === value);
      setFormData(prev => ({
        ...prev,
        bank_id: value,
        bank_name: selectedBank ? selectedBank.name : ''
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
    if (!formData.supplier_id) newErrors.supplier_id = 'Supplier is required';
    if (!formData.contract_date) newErrors.contract_date = 'Contract date is required';
    if (!formData.commencement_date) newErrors.commencement_date = 'Commencement date is required';
    if (!formData.contract_expiry_date) newErrors.contract_expiry_date = 'Contract Expiry date is required';
    if (!formData.contract_value) newErrors.contract_value = 'Contract value is required';
    if (!formData.expected_delivery_date) newErrors.expected_delivery_date = 'Delivery date is required';
    if (!formData.bank_id) newErrors.bank_id = 'Bank is required';
    if (!formData.advance_payment_guarantee_value) newErrors.advance_payment_guarantee_value = 'Payment value is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Submit to database with all fields
      const contractData = {
        date: formData.date,
        supplier_id: parseInt(formData.supplier_id),
        contract_date: formData.contract_date,
        commencement_date: formData.commencement_date,
        contract_value: parseFloat(formData.contract_value) || null,
        expected_delivery_date: formData.expected_delivery_date,
        bank_id: parseInt(formData.bank_id),
        advance_payment_guarantee_value: parseFloat(formData.advance_payment_guarantee_value) || null,
        advance_payment_guarantee_issue_date: formData.advance_payment_guarantee_issue_date || null,
        advance_payment_guarantee_expiry_date: formData.advance_payment_guarantee_expiry_date || null,
        contract_expiry_date: formData.contract_expiry_date,
        date_extended_delivery: formData.date_extended_delivery || null,
        date_extended_contract: formData.date_extended_contract || null
      };

      contractAPI.create(contractData)
        .then(response => {
          // Reset form
          setFormData({
            date: '',
            supplier_id: '',
            supplier_name: '',
            contract_date: '',
            commencement_date: '',
            contract_value: '',
            expected_delivery_date: '',
            bank_id: '',
            bank_name: '',
            advance_payment_guarantee_value: '',
            advance_payment_guarantee_issue_date: '',
            advance_payment_guarantee_expiry_date: '',
            contract_expiry_date: '',
            date_extended_delivery: '',
            date_extended_contract: ''
          });
          setErrors({});

          // Notify parent
          if (onContractAdded) {
            onContractAdded();
          }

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
            <label htmlFor="supplier_id">Name of Supplier:</label>
            {loadingSuppliers ? (
              <select disabled>
                <option>Loading suppliers...</option>
              </select>
            ) : (
              <select
                id="supplier_id"
                name="supplier_id"
                value={formData.supplier_id}
                onChange={handleChange}
                className={errors.supplier_id ? 'input-error' : ''}
              >
                <option value="">-- Select Supplier --</option>
                {suppliers.map(supplier => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.name}
                  </option>
                ))}
              </select>
            )}
            {errors.supplier_id && <span className="error-message">{errors.supplier_id}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contract_expiry_date">Contract Expiry Date:</label>
            <input
              type="date"
              id="contract_expiry_date"
              name="contract_expiry_date"
              value={formData.contract_expiry_date}
              onChange={handleChange}
              className={errors.contract_expiry_date ? 'input-error' : ''}
            />
            {errors.contract_expiry_date && <span className="error-message">{errors.contract_expiry_date}</span>}
          </div>

          <div className="form-group" style={{ visibility: 'hidden' }}>
            <label>&nbsp;</label>
            <input type="text" style={{ visibility: 'hidden' }} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contract_date">Contract Date:</label>
            <input
              type="date"
              id="contract_date"
              name="contract_date"
              value={formData.contract_date}
              onChange={handleChange}
              className={errors.contract_date ? 'input-error' : ''}
            />
            {errors.contract_date && <span className="error-message">{errors.contract_date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="commencement_date">Contract Commencement Date:</label>
            <input
              type="date"
              id="commencement_date"
              name="commencement_date"
              value={formData.commencement_date}
              onChange={handleChange}
              className={errors.commencement_date ? 'input-error' : ''}
            />
            {errors.commencement_date && <span className="error-message">{errors.commencement_date}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contract_value">Contract Value:</label>
            <input
              type="number"
              id="contract_value"
              name="contract_value"
              value={formData.contract_value}
              onChange={handleChange}
              placeholder="Enter contract value"
              className={errors.contract_value ? 'input-error' : ''}
              step="0.01"
            />
            {errors.contract_value && <span className="error-message">{errors.contract_value}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="expected_delivery_date">Expected Delivery Date:</label>
            <input
              type="date"
              id="expected_delivery_date"
              name="expected_delivery_date"
              value={formData.expected_delivery_date}
              onChange={handleChange}
              className={errors.expected_delivery_date ? 'input-error' : ''}
            />
            {errors.expected_delivery_date && <span className="error-message">{errors.expected_delivery_date}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="bank_id">Advance Payment Guarantee Issue Bank:</label>
            {loadingBanks ? (
              <select disabled>
                <option>Loading banks...</option>
              </select>
            ) : (
              <select
                id="bank_id"
                name="bank_id"
                value={formData.bank_id}
                onChange={handleChange}
                className={errors.bank_id ? 'input-error' : ''}
              >
                <option value="">-- Select Bank --</option>
                {banks.map(bank => (
                  <option key={bank.id} value={bank.id}>
                    {bank.name}
                  </option>
                ))}
              </select>
            )}
            {errors.bank_id && <span className="error-message">{errors.bank_id}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="advance_payment_guarantee_value">Advance Payment Guarantee Value:</label>
            <input
              type="number"
              id="advance_payment_guarantee_value"
              name="advance_payment_guarantee_value"
              value={formData.advance_payment_guarantee_value}
              onChange={handleChange}
              placeholder="Enter guarantee value"
              className={errors.advance_payment_guarantee_value ? 'input-error' : ''}
              step="0.01"
            />
            {errors.advance_payment_guarantee_value && <span className="error-message">{errors.advance_payment_guarantee_value}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="advance_payment_guarantee_issue_date">Advance Payment Guarantee Issue Date:</label>
            <input
              type="date"
              id="advance_payment_guarantee_issue_date"
              name="advance_payment_guarantee_issue_date"
              value={formData.advance_payment_guarantee_issue_date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="advance_payment_guarantee_expiry_date">Advance Payment Guarantee Expiry Date:</label>
            <input
              type="date"
              id="advance_payment_guarantee_expiry_date"
              name="advance_payment_guarantee_expiry_date"
              value={formData.advance_payment_guarantee_expiry_date}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date_extended_delivery">Date Extended Delivery:</label>
            <input
              type="date"
              id="date_extended_delivery"
              name="date_extended_delivery"
              value={formData.date_extended_delivery}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="date_extended_contract">Date Extended Contract:</label>
            <input
              type="date"
              id="date_extended_contract"
              name="date_extended_contract"
              value={formData.date_extended_contract}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="submit-btn">Submit Contract</button>
      </form>
    </div>
  );
};

export default ContractForm;
