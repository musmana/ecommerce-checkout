import { useState, useEffect } from 'react';

const PaymentDetails = ({ paymentMode, onPaymentModeChange, formData, onFormDataChange, errors }) => {
  const [cardErrors, setCardErrors] = useState({});
  const [upiErrors, setUpiErrors] = useState({});

  // Card validation
  const validateCard = (field, value) => {
    const newErrors = { ...cardErrors };
    
    switch (field) {
      case 'cardNumber':
        if (!/^\d{16}$/.test(value.replace(/\s/g, ''))) {
          newErrors.cardNumber = 'Card number must be 16 digits';
        } else {
          delete newErrors.cardNumber;
        }
        break;
      case 'expiry':
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
          newErrors.expiry = 'Expiry must be in MM/YY format';
        } else {
          delete newErrors.expiry;
        }
        break;
      case 'cvv':
        if (!/^\d{3,4}$/.test(value)) {
          newErrors.cvv = 'CVV must be 3 or 4 digits';
        } else {
          delete newErrors.cvv;
        }
        break;
      default:
        break;
    }
    
    setCardErrors(newErrors);
  };

  // UPI validation
  const validateUPI = (value) => {
    const newErrors = { ...upiErrors };
    
    if (!/^[\w.-]+@[\w]+$/.test(value)) {
      newErrors.upiId = 'Invalid UPI ID format (e.g., username@upi)';
    } else {
      delete newErrors.upiId;
    }
    
    setUpiErrors(newErrors);
  };

  useEffect(() => {
    if (paymentMode === 'card' && formData.cardNumber) {
      validateCard('cardNumber', formData.cardNumber);
    }
    if (paymentMode === 'card' && formData.expiry) {
      validateCard('expiry', formData.expiry);
    }
    if (paymentMode === 'card' && formData.cvv) {
      validateCard('cvv', formData.cvv);
    }
    if (paymentMode === 'upi' && formData.upiId) {
      validateUPI(formData.upiId);
    }
  }, [paymentMode, formData]);

  const handleInputChange = (field, value) => {
    onFormDataChange(field, value);
    
    if (paymentMode === 'card') {
      validateCard(field, value);
    } else if (paymentMode === 'upi' && field === 'upiId') {
      validateUPI(value);
    }
  };

  const formatCardNumber = (value) => {
    const numbers = value.replace(/\D/g, '');
    const groups = numbers.match(/.{1,4}/g);
    return groups ? groups.join(' ') : numbers;
  };

  return (
    <div className="form-section">
      <h3 className="section-title">Payment Details</h3>
      
      <div className="payment-options">
        <label className="payment-option">
          <input
            type="radio"
            name="paymentMode"
            value="card"
            checked={paymentMode === 'card'}
            onChange={(e) => onPaymentModeChange(e.target.value)}
          />
          Credit/Debit Card
        </label>
        
        <label className="payment-option">
          <input
            type="radio"
            name="paymentMode"
            value="upi"
            checked={paymentMode === 'upi'}
            onChange={(e) => onPaymentModeChange(e.target.value)}
          />
          UPI
        </label>
        
        <label className="payment-option">
          <input
            type="radio"
            name="paymentMode"
            value="cod"
            checked={paymentMode === 'cod'}
            onChange={(e) => onPaymentModeChange(e.target.value)}
          />
          Cash on Delivery
        </label>
      </div>

      {paymentMode === 'card' && (
        <div className="conditional-fields">
          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              value={formData.cardNumber || ''}
              onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              className={cardErrors.cardNumber ? 'error' : ''}
            />
            {cardErrors.cardNumber && <div className="error-message">{cardErrors.cardNumber}</div>}
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="text"
                value={formData.expiry || ''}
                onChange={(e) => handleInputChange('expiry', e.target.value)}
                placeholder="MM/YY"
                maxLength="5"
                className={cardErrors.expiry ? 'error' : ''}
              />
              {cardErrors.expiry && <div className="error-message">{cardErrors.expiry}</div>}
            </div>
            
            <div className="form-group">
              <label>CVV</label>
              <input
                type="text"
                value={formData.cvv || ''}
                onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                placeholder="123"
                maxLength="4"
                className={cardErrors.cvv ? 'error' : ''}
              />
              {cardErrors.cvv && <div className="error-message">{cardErrors.cvv}</div>}
            </div>
          </div>
        </div>
      )}

      {paymentMode === 'upi' && (
        <div className="conditional-fields">
          <div className="form-group">
            <label>UPI ID</label>
            <input
              type="text"
              value={formData.upiId || ''}
              onChange={(e) => handleInputChange('upiId', e.target.value)}
              placeholder="username@upi"
              className={upiErrors.upiId ? 'error' : ''}
            />
            {upiErrors.upiId && <div className="error-message">{upiErrors.upiId}</div>}
          </div>
        </div>
      )}

      {paymentMode === 'cod' && (
        <div className="conditional-fields">
          <p>Pay when your order is delivered</p>
        </div>
      )}
    </div>
  );
};

export default PaymentDetails;