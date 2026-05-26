import React, { useState } from 'react';
import { useTicketStore } from '../store/useTicketStore';
import { TICKET_PRIORITIES } from '../constants';
import styles from './TicketForm.module.css';

const TicketForm = ({ onClose }) => {
  const { addTicket } = useTicketStore();
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    customerEmail: '',
    priority: TICKET_PRIORITIES.LOW
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Invalid email format';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const success = await addTicket(formData);
    setLoading(false);
    
    if (success) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Create New Ticket</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Subject</label>
            <input 
              type="text" 
              value={formData.subject}
              onChange={e => setFormData({...formData, subject: e.target.value})}
              placeholder="E.g., Cannot login to dashboard"
            />
            {errors.subject && <span className={styles.error}>{errors.subject}</span>}
          </div>

          <div className={styles.formGroup}>
            <label>Description</label>
            <textarea 
              rows="4"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
              placeholder="Detailed description of the issue..."
            />
            {errors.description && <span className={styles.error}>{errors.description}</span>}
          </div>

          <div className={styles.formGroup}>
            <label>Customer Email</label>
            <input 
              type="email" 
              value={formData.customerEmail}
              onChange={e => setFormData({...formData, customerEmail: e.target.value})}
              placeholder="customer@example.com"
            />
            {errors.customerEmail && <span className={styles.error}>{errors.customerEmail}</span>}
          </div>

          <div className={styles.formGroup}>
            <label>Priority</label>
            <select 
              value={formData.priority}
              onChange={e => setFormData({...formData, priority: e.target.value})}
            >
              {Object.values(TICKET_PRIORITIES).map(p => (
                <option key={p} value={p}>{p.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.btnSecondary} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className={styles.btnPrimary} disabled={loading}>
              {loading ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketForm;
