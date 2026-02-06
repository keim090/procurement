import React, { useState, useEffect } from 'react';
import { supplierAPI, bankAPI } from '../services/api';
import './Reports.css';

const SupplierModal = ({ supplier, onClose, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(supplier || {});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(supplier || {});
    setErrors({});
    setIsEditing(false);
  }, [supplier]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Supplier name is required';
    if (!formData.contact_person) newErrors.contact_person = 'Contact person is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      try {
        await supplierAPI.update(supplier.id, formData);
        const updatedSupplier = await supplierAPI.getById(supplier.id);
        alert('Supplier updated successfully!');
        onUpdate(updatedSupplier);
        setIsEditing(false);
      } catch (error) {
        console.error('Supplier update error:', error);
        alert('Error updating supplier');
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        await supplierAPI.delete(supplier.id);
        alert('Supplier deleted successfully!');
        onDelete(supplier.id);
        onClose();
      } catch (error) {
        console.error('Supplier delete error:', error);
        alert('Error deleting supplier');
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Supplier' : 'Supplier Details'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          {isEditing ? (
            <form>
              <div className="form-group">
                <label>Supplier Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name || ''}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label>Contact Person:</label>
                <input
                  type="text"
                  name="contact_person"
                  value={formData.contact_person || ''}
                  onChange={handleChange}
                  className={errors.contact_person ? 'input-error' : ''}
                />
                {errors.contact_person && <span className="error-message">{errors.contact_person}</span>}
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email || ''}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Phone Country Code:</label>
                <input
                  type="text"
                  name="phone_country_code"
                  value={formData.phone_country_code || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Phone:</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleChange}
                  className={errors.phone ? 'input-error' : ''}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label>Address:</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>City:</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Country:</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country || ''}
                  onChange={handleChange}
                />
              </div>
            </form>
          ) : (
            <div className="supplier-details">
              <p><strong>Name:</strong> {supplier.name}</p>
              <p><strong>Contact Person:</strong> {supplier.contact_person}</p>
              <p><strong>Email:</strong> {supplier.email}</p>
              <p><strong>Phone:</strong> {supplier.phone_country_code} {supplier.phone}</p>
              <p><strong>Address:</strong> {supplier.address}</p>
              <p><strong>City:</strong> {supplier.city}</p>
              <p><strong>Country:</strong> {supplier.country}</p>
            </div>
          )}
        </div>
        
        <div className="modal-footer">
          {isEditing ? (
            <>
              <button className="btn-save" onClick={handleSave}>Save Changes</button>
              <button className="btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <button className="btn-edit" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="btn-delete" onClick={handleDelete}>Delete</button>
              <button className="btn-close" onClick={onClose}>Close</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const BankModal = ({ bank, onClose, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(bank || {});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(bank || {});
    setErrors({});
    setIsEditing(false);
  }, [bank]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Bank name is required';
    if (!formData.contact_person) newErrors.contact_person = 'Contact person is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validateForm()) {
      try {
        await bankAPI.update(bank.id, formData);
        const updatedBank = await bankAPI.getById(bank.id);
        alert('Bank updated successfully!');
        onUpdate(updatedBank);
        setIsEditing(false);
      } catch (error) {
        console.error('Bank update error:', error);
        alert('Error updating bank');
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this bank?')) {
      try {
        await bankAPI.delete(bank.id);
        alert('Bank deleted successfully!');
        onDelete(bank.id);
        onClose();
      } catch (error) {
        console.error('Bank delete error:', error);
        alert('Error deleting bank');
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Bank' : 'Bank Details'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {isEditing ? (
            <form>
              <div className="form-group">
                <label>Bank Name:</label>
                <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className={errors.name ? 'input-error' : ''} />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label>Code:</label>
                <input type="text" name="code" value={formData.code || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Contact Person:</label>
                <input type="text" name="contact_person" value={formData.contact_person || ''} onChange={handleChange} className={errors.contact_person ? 'input-error' : ''} />
                {errors.contact_person && <span className="error-message">{errors.contact_person}</span>}
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input type="email" name="email" value={formData.email || ''} onChange={handleChange} className={errors.email ? 'input-error' : ''} />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Phone Country Code:</label>
                <input type="text" name="phone_country_code" value={formData.phone_country_code || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Phone:</label>
                <input type="text" name="phone" value={formData.phone || ''} onChange={handleChange} className={errors.phone ? 'input-error' : ''} />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label>Address:</label>
                <input type="text" name="address" value={formData.address || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>City:</label>
                <input type="text" name="city" value={formData.city || ''} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Country:</label>
                <input type="text" name="country" value={formData.country || ''} onChange={handleChange} />
              </div>
            </form>
          ) : (
            <div className="supplier-details">
              <p><strong>Name:</strong> {bank.name}</p>
              <p><strong>Code:</strong> {bank.code}</p>
              <p><strong>Contact Person:</strong> {bank.contact_person}</p>
              <p><strong>Email:</strong> {bank.email}</p>
              <p><strong>Phone:</strong> {bank.phone_country_code} {bank.phone}</p>
              <p><strong>Address:</strong> {bank.address}</p>
              <p><strong>City:</strong> {bank.city}</p>
              <p><strong>Country:</strong> {bank.country}</p>
            </div>
          )}
        </div>
        <div className="modal-footer">
          {isEditing ? (
            <>
              <button className="btn-save" onClick={handleSave}>Save Changes</button>
              <button className="btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <button className="btn-edit" onClick={() => setIsEditing(true)}>Edit</button>
              <button className="btn-delete" onClick={handleDelete}>Delete</button>
              <button className="btn-close" onClick={onClose}>Close</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const Reports = ({ contracts, suppliers, banks }) => {
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [selectedBank, setSelectedBank] = useState(null);

  const getContractStatus = (contract) => {
    const today = new Date();
    const commencementDate = new Date(contract.commencementDate);
    const deliveryDate = new Date(contract.expectedDeliveryDate);

    if (contract.status === 'Self closed') return 'Self closed';
    if (deliveryDate < today) return 'Contract expired';
    if (today < commencementDate) return 'Order';
    if (commencementDate <= today && deliveryDate >= today) return 'Order Delivery';
    return 'Closed';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Open': '#4CAF50',
      'Order': '#2196F3',
      'Order Delivery': '#FF9800',
      'Closed': '#9C27B0',
      'Contract expired': '#F44336',
      'Self closed': '#808080'
    };
    return colors[status] || '#999';
  };

  const filteredContracts = filterStatus === 'All' 
    ? contracts 
    : contracts.filter(c => getContractStatus(c) === filterStatus);

  // Suppliers and banks can come from props (loaded by App) or derived from contracts
  const [allSuppliers, setAllSuppliers] = useState([]);
  const [allBanks, setAllBanks] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        if (Array.isArray(suppliers) && suppliers.length > 0 && typeof suppliers[0] === 'object' && suppliers[0].id) {
          // props already contain full supplier objects
          setAllSuppliers(suppliers);
        } else {
          const s = await supplierAPI.getAll();
          if (mounted) setAllSuppliers(s);
        }

        if (Array.isArray(banks) && banks.length > 0 && typeof banks[0] === 'object' && banks[0].id) {
          setAllBanks(banks);
        } else {
          const b = await bankAPI.getAll();
          if (mounted) setAllBanks(b);
        }
      } catch (err) {
        // ignore
      }
    };
    load();
    return () => { mounted = false; };
  }, [suppliers, banks]);

  // Calculate summary statistics
  const totalContracts = contracts.length;
  const openContracts = contracts.filter(c => getContractStatus(c) === 'Open').length;
  const closedContracts = contracts.filter(c => getContractStatus(c) === 'Closed').length;
  const expiredContracts = contracts.filter(c => getContractStatus(c) === 'Contract expired').length;
  const selfClosedContracts = contracts.filter(c => getContractStatus(c) === 'Self closed').length;
  const totalValue = contracts.reduce((sum, c) => sum + (parseFloat(c.contractValue) || 0), 0);
  const totalGuarantee = contracts.reduce((sum, c) => sum + (parseFloat(c.advancePaymentValue) || 0), 0);

  return (
    <div className="reports-container">
      <h2>Reports & Analytics</h2>

      {/* Summary Section */}
      <div className="summary-section">
        <h3>Contract Status Summary</h3>
        <div className="summary-grid">
          <div className="summary-card">
            <div className="card-number">{totalContracts}</div>
            <div className="card-label">Total Contracts</div>
          </div>
          <div className="summary-card open">
            <div className="card-number">{openContracts}</div>
            <div className="card-label">Open Contracts</div>
          </div>
          <div className="summary-card closed">
            <div className="card-number">{closedContracts}</div>
            <div className="card-label">Closed Contracts</div>
          </div>
          <div className="summary-card delivery">
            <div className="card-number">{contracts.filter(c => getContractStatus(c) === 'Order Delivery').length}</div>
            <div className="card-label">Order Delivery</div>
          </div>
          <div className="summary-card expired">
            <div className="card-number">{expiredContracts}</div>
            <div className="card-label">Contract Expired</div>
          </div>
          <div className="summary-card selfclosed">
            <div className="card-number">{selfClosedContracts}</div>
            <div className="card-label">Self Closed</div>
          </div>
          <div className="summary-card">
            <div className="card-number">${totalValue.toFixed(2)}</div>
            <div className="card-label">Total Value</div>
          </div>
          <div className="summary-card">
            <div className="card-number">${totalGuarantee.toFixed(2)}</div>
            <div className="card-label">Total Guarantee</div>
          </div>
        </div>
      </div>

      {/* Contract List Section */}
      <div className="contracts-list-section">
        <h3>Contracts Details</h3>
        <div className="filter-controls">
          <label>Filter by Status: </label>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="All">All</option>
            <option value="Open">Open</option>
            <option value="Order">Order</option>
            <option value="Order Delivery">Order Delivery</option>
            <option value="Closed">Closed</option>
            <option value="Contract expired">Contract Expired</option>
            <option value="Self closed">Self Closed</option>
          </select>
        </div>

        {filteredContracts.length > 0 ? (
          <div className="contracts-table-wrapper">
            <table className="contracts-table">
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Contract Date</th>
                  <th>Commencement</th>
                  <th>Delivery Date</th>
                  <th>Contract Value</th>
                  <th>Bank</th>
                  <th>Guarantee</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map(contract => {
                  const status = getContractStatus(contract);
                  return (
                    <tr key={contract.id}>
                      <td><strong>{contract.supplierName}</strong></td>
                      <td>{new Date(contract.contractDate).toLocaleDateString()}</td>
                      <td>{new Date(contract.commencementDate).toLocaleDateString()}</td>
                      <td>{new Date(contract.expectedDeliveryDate).toLocaleDateString()}</td>
                      <td>${parseFloat(contract.contractValue).toLocaleString()}</td>
                      <td>{contract.advancePaymentBank}</td>
                      <td>${parseFloat(contract.advancePaymentValue).toLocaleString()}</td>
                      <td>
                        <span className="status-badge" style={{ backgroundColor: getStatusColor(status) }}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="no-data">No contracts found</p>
        )}
      </div>

      {/* Supplier List Section */}
      <div className="suppliers-section">
        <h3>Supplier List</h3>
        {allSuppliers.length > 0 ? (
          <div className="list-container">
            {allSuppliers.map((supplier, index) => {
              const supplierName = supplier.name || supplier;
              const supplierContracts = contracts.filter(c => c.supplierName === supplierName);
              return (
                <div key={index} className="list-item" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div>
                    <strong>{supplierName}</strong>
                    <div className="list-item-details" style={{marginTop: 6}}>
                      <span style={{marginRight: 10}}>Contracts: {supplierContracts.length}</span>
                    </div>
                  </div>
                  <button className="btn-view" onClick={() => setSelectedSupplier(supplier)}>View</button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="no-data">No suppliers found</p>
        )}
      </div>

      {/* Bank List Section */}
      <div className="banks-section">
        <h3>Bank List</h3>
        {allBanks.length > 0 ? (
          <div className="list-container">
            {allBanks.map((bank, index) => {
              const bankName = bank.name || bank;
              const bankContracts = contracts.filter(c => c.advancePaymentBank === bankName);
              return (
                <div key={index} className="list-item" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                  <div>
                    <strong>{bankName}</strong>
                    <div className="list-item-details" style={{marginTop: 6}}>
                      <span style={{marginRight: 10}}>Guarantees: {bankContracts.length}</span>
                    </div>
                  </div>
                  <button className="btn-view" onClick={() => setSelectedBank(bank)}>View</button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="no-data">No banks found</p>
        )}
      </div>

      {selectedSupplier && (
        <SupplierModal
          supplier={selectedSupplier}
          onClose={() => setSelectedSupplier(null)}
          onUpdate={async (updatedSupplier) => {
            if (updatedSupplier && updatedSupplier.id) {
              // replace in list
              setAllSuppliers(prev => prev.map(s => (s.id === updatedSupplier.id ? updatedSupplier : s)));
            } else {
              const updated = await supplierAPI.getAll();
              setAllSuppliers(updated);
            }
            setSelectedSupplier(null);
          }}
          onDelete={async (deletedId) => {
            if (deletedId) {
              setAllSuppliers(prev => prev.filter(s => s.id !== deletedId));
            } else {
              const updated = await supplierAPI.getAll();
              setAllSuppliers(updated);
            }
          }}
        />
      )}
      {selectedBank && (
        <BankModal
          bank={selectedBank}
          onClose={() => setSelectedBank(null)}
          onUpdate={async (updatedBank) => {
            if (updatedBank && updatedBank.id) {
              setAllBanks(prev => prev.map(b => (b.id === updatedBank.id ? updatedBank : b)));
            } else {
              const updated = await bankAPI.getAll();
              setAllBanks(updated);
            }
            setSelectedBank(null);
          }}
          onDelete={async (deletedId) => {
            if (deletedId) {
              setAllBanks(prev => prev.filter(b => b.id !== deletedId));
            } else {
              const updated = await bankAPI.getAll();
              setAllBanks(updated);
            }
          }}
        />
      )}
    </div>
  );
};

export default Reports;
