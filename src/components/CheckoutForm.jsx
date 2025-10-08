import { useState, useEffect } from 'react';
import PaymentDetails from './PaymentDetails';

const CheckoutForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    paymentMode: 'card',
    cardNumber: '',
    expiry: '',
    cvv: '',
    upiId: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isEditing, setIsEditing] = useState(true);
  const [isFormDisabled, setIsFormDisabled] = useState(false);

  // Validate shipping address
  const validateShipping = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.street.trim()) newErrors.street = 'Street is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Pincode must be 6 digits';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handlePaymentModeChange = (mode) => {
    setFormData(prev => ({
      ...prev,
      paymentMode: mode
    }));
  };

  const simulateAPI = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, orderId: 'ORD' + Date.now() });
      }, 2000);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateShipping()) {
      return;
    }

    setIsFormDisabled(true);

    try {
      const result = await simulateAPI();
      if (result.success) {
        setIsSubmitted(true);
        setIsEditing(false);
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          setIsFormDisabled(false);
          setIsEditing(true);
          setFormData({
            name: '',
            phone: '',
            street: '',
            city: '',
            state: '',
            pincode: '',
            paymentMode: 'card',
            cardNumber: '',
            expiry: '',
            cvv: '',
            upiId: ''
          });
        }, 5000);
      }
    } catch (error) {
      console.error('Order submission failed:', error);
      setIsFormDisabled(false);
    }
  };

  const formatAddress = () => {
    return `${formData.street}, ${formData.city}, ${formData.state} - ${formData.pincode}`;
  };

  return (
    <div className={`checkout-form ${isFormDisabled ? 'form-disabled' : ''}`}>
      {isSubmitted && (
        <div className="success-message">
          <h2>🎉 Order Placed Successfully!</h2>
          <p>Your order has been confirmed. You will be redirected to the home page in 5 seconds.</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="section-title">Shipping Address</h3>
            {!isEditing && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => setIsEditing(true)}
              >
                Edit Address
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="address-display">
              <p><strong>{formData.name}</strong></p>
              <p>Phone: {formData.phone}</p>
              <p>Address: {formatAddress()}</p>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value.replace(/\D/g, ''))}
                  className={errors.phone ? 'error' : ''}
                  maxLength="10"
                />
                {errors.phone && <div className="error-message">{errors.phone}</div>}
              </div>

              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  value={formData.street}
                  onChange={(e) => handleInputChange('street', e.target.value)}
                  className={errors.street ? 'error' : ''}
                />
                {errors.street && <div className="error-message">{errors.street}</div>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <div className="error-message">{errors.city}</div>}
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className={errors.state ? 'error' : ''}
                  />
                  {errors.state && <div className="error-message">{errors.state}</div>}
                </div>
              </div>

              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => handleInputChange('pincode', e.target.value.replace(/\D/g, ''))}
                  className={errors.pincode ? 'error' : ''}
                  maxLength="6"
                />
                {errors.pincode && <div className="error-message">{errors.pincode}</div>}
              </div>
            </>
          )}
        </div>

        <PaymentDetails
          paymentMode={formData.paymentMode}
          onPaymentModeChange={handlePaymentModeChange}
          formData={formData}
          onFormDataChange={handleInputChange}
          errors={errors}
        />

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={isFormDisabled}
        >
          {isFormDisabled ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;