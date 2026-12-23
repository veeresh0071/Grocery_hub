import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, MapPin, Clock, CreditCard, CheckCircle, Plus } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/store';
import { useToastStore } from '../store/toastStore';
import { formatPrice } from '../utils/format';
import { DELIVERY_FEES, INDIAN_STATES } from '../constants/india';
import { validateIndianPincode } from '../utils/format';
import { paymentService } from '../services/paymentService';

const STEPS = ['address', 'delivery', 'payment', 'review'];
const DELIVERY_SLOTS = [
  { id: '1', time: '10:00 AM - 1:00 PM', available: true },
  { id: '2', time: '1:00 PM - 4:00 PM', available: true },
  { id: '3', time: '4:00 PM - 7:00 PM', available: true },
  { id: '4', time: '7:00 PM - 10:00 PM', available: false },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { user, addAddress, savedAddresses } = useAuthStore();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const { addToast } = useToastStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [showAddressForm, setShowAddressForm] = useState(savedAddresses.length === 0);
  const [selectedAddress, setSelectedAddress] = useState(savedAddresses.find(a => a.isDefault) || null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);

  const [addressForm, setAddressForm] = useState({
    label: 'Home',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [addressErrors, setAddressErrors] = useState({});

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">Your cart is empty</p>
        <button onClick={() => navigate('/cart')} className="btn-primary">
          Back to Cart
        </button>
      </div>
    );
  }

  const totalPrice = getTotalPrice();
  const deliveryFee = totalPrice >= DELIVERY_FEES.FREE_ABOVE ? 0 : DELIVERY_FEES.STANDARD_FEE;
  const tax = (totalPrice) * 0.05;
  const finalTotal = totalPrice + deliveryFee + tax;

  const validateAddress = () => {
    const errors = {};
    if (!addressForm.address) errors.address = 'Address is required';
    if (!addressForm.city) errors.city = 'City is required';
    if (!addressForm.state) errors.state = 'State is required';
    if (!validateIndianPincode(addressForm.pincode)) {
      errors.pincode = 'Valid 6-digit pincode required';
    }
    return errors;
  };

  const handleAddAddress = () => {
    const errors = validateAddress();
    if (Object.keys(errors).length > 0) {
      setAddressErrors(errors);
      return;
    }

    const newAddress = addAddress(addressForm);
    setSelectedAddress(newAddress);
    setShowAddressForm(false);
    addToast('Address added successfully', 'success');
  };

  const handleNextStep = () => {
    if (currentStep === 0 && !selectedAddress) {
      addToast('Please select or add an address', 'error');
      return;
    }
    if (currentStep === 1 && !selectedSlot) {
      addToast('Please select a delivery slot', 'error');
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      if (paymentMethod === 'cod') {
        // COD: Create order directly
        const response = await paymentService.createOrder({
          items,
          address_id: selectedAddress.id,
          delivery_slot: selectedSlot.time,
          payment_method: 'cod',
        });

        clearCart();
        addToast('Order placed successfully!', 'success');
        navigate(`/order-success/${response.order.id}`);
      } else if (paymentMethod === 'razorpay' || paymentMethod === 'upi' || paymentMethod === 'card') {
        // Razorpay: Create order and open checkout
        const response = await paymentService.createOrder({
          items,
          address_id: selectedAddress.id,
          delivery_slot: selectedSlot.time,
          payment_method: 'razorpay',
        });

        // Load Razorpay script
        await paymentService.loadRazorpayScript();

        // Open Razorpay checkout
        const razorpayOptions = {
          key: response.order.razorpay_key_id,
          amount: Math.round(response.order.total * 100),
          currency: response.order.currency,
          order_id: response.order.razorpay_order_id,
          name: 'GroceryHub',
          description: `Order for ${items.length} item(s)`,
          handler: async (paymentResponse) => {
            try {
              // Verify payment on backend
              const verifyResponse = await paymentService.verifyPayment({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
              });

              clearCart();
              addToast('Payment successful!', 'success');
              navigate(`/order-success/${verifyResponse.order_id}`);
            } catch (error) {
              addToast(`Payment verification failed: ${error.message}`, 'error');
            }
          },
          prefill: {
            name: user.name,
            email: user.email,
          },
          theme: {
            color: '#16a34a',
          },
          modal: {
            ondismiss: () => {
              setLoading(false);
              addToast('Payment cancelled', 'info');
            },
          },
        };

        const razorpayCheckout = new window.Razorpay(razorpayOptions);
        razorpayCheckout.open();
      }
    } catch (error) {
      addToast(`Order creation failed: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Steps Header */}
      <div className="flex justify-between mb-8">
        {STEPS.map((step, idx) => (
          <div
            key={step}
            className="flex flex-col items-center flex-1"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 transition ${
                idx < currentStep
                  ? 'bg-green-600 text-white'
                  : idx === currentStep
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {idx < currentStep ? <CheckCircle className="w-6 h-6" /> : idx + 1}
            </div>
            <span className="text-sm font-medium text-center capitalize">
              {step === 'address' && 'Address'}
              {step === 'delivery' && 'Delivery'}
              {step === 'payment' && 'Payment'}
              {step === 'review' && 'Review'}
            </span>
            {idx < STEPS.length - 1 && (
              <div
                className={`absolute w-12 h-0.5 mt-5 transition ${
                  idx < currentStep ? 'bg-green-600' : 'bg-gray-200'
                }`}
                style={{ marginTop: '30px', marginLeft: '60px' }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Address */}
          {currentStep === 0 && (
            <div className="card p-6 space-y-6">
              <h2 className="text-2xl font-bold flex items-center space-x-2">
                <MapPin className="w-6 h-6 text-primary-600" />
                <span>Delivery Address</span>
              </h2>

              {/* Saved Addresses */}
              {savedAddresses.length > 0 && (
                <div className="space-y-3">
                  <p className="font-medium text-gray-900">Saved Addresses</p>
                  {savedAddresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`flex p-4 border-2 rounded-lg cursor-pointer transition ${
                        selectedAddress?.id === addr.id
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddress?.id === addr.id}
                        onChange={() => setSelectedAddress(addr)}
                        className="mr-4"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">{addr.label}</p>
                        <p className="text-sm text-gray-600">{addr.address}</p>
                        <p className="text-sm text-gray-600">
                          {addr.city}, {addr.state} - {addr.pincode}
                        </p>
                      </div>
                      {addr.isDefault && (
                        <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                          Default
                        </span>
                      )}
                    </label>
                  ))}
                </div>
              )}

              {/* Add New Address */}
              {showAddressForm ? (
                <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold">Add New Address</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Label</label>
                      <select
                        value={addressForm.label}
                        onChange={(e) =>
                          setAddressForm({ ...addressForm, label: e.target.value })
                        }
                        className="input-field"
                      >
                        <option>Home</option>
                        <option>Office</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Pincode</label>
                      <input
                        type="text"
                        value={addressForm.pincode}
                        onChange={(e) =>
                          setAddressForm({ ...addressForm, pincode: e.target.value })
                        }
                        placeholder="123456"
                        className={`input-field ${addressErrors.pincode ? 'border-red-300' : ''}`}
                      />
                      {addressErrors.pincode && (
                        <p className="text-red-600 text-sm mt-1">{addressErrors.pincode}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <textarea
                      value={addressForm.address}
                      onChange={(e) =>
                        setAddressForm({ ...addressForm, address: e.target.value })
                      }
                      placeholder="Street address"
                      rows="3"
                      className={`input-field ${addressErrors.address ? 'border-red-300' : ''}`}
                    />
                    {addressErrors.address && (
                      <p className="text-red-600 text-sm mt-1">{addressErrors.address}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">City</label>
                      <input
                        type="text"
                        value={addressForm.city}
                        onChange={(e) =>
                          setAddressForm({ ...addressForm, city: e.target.value })
                        }
                        placeholder="City"
                        className={`input-field ${addressErrors.city ? 'border-red-300' : ''}`}
                      />
                      {addressErrors.city && (
                        <p className="text-red-600 text-sm mt-1">{addressErrors.city}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">State</label>
                      <select
                        value={addressForm.state}
                        onChange={(e) =>
                          setAddressForm({ ...addressForm, state: e.target.value })
                        }
                        className={`input-field ${addressErrors.state ? 'border-red-300' : ''}`}
                      >
                        <option value="">Select State</option>
                        {INDIAN_STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      {addressErrors.state && (
                        <p className="text-red-600 text-sm mt-1">{addressErrors.state}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={handleAddAddress}
                      className="btn-primary flex-1"
                    >
                      Save Address
                    </button>
                    <button
                      onClick={() => setShowAddressForm(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="btn-secondary w-full flex items-center justify-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add New Address</span>
                </button>
              )}
            </div>
          )}

          {/* Step 2: Delivery Slot */}
          {currentStep === 1 && (
            <div className="card p-6 space-y-6">
              <h2 className="text-2xl font-bold flex items-center space-x-2">
                <Clock className="w-6 h-6 text-primary-600" />
                <span>Select Delivery Slot</span>
              </h2>

              <div className="space-y-3">
                <p className="font-medium text-gray-900">Choose your preferred delivery time</p>
                {DELIVERY_SLOTS.map((slot) => (
                  <label
                    key={slot.id}
                    className={`flex p-4 border-2 rounded-lg cursor-pointer transition ${
                      selectedSlot?.id === slot.id
                        ? 'border-primary-600 bg-primary-50'
                        : slot.available
                        ? 'border-gray-200 hover:border-gray-300'
                        : 'border-gray-200 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <input
                      type="radio"
                      name="slot"
                      checked={selectedSlot?.id === slot.id}
                      onChange={() => setSelectedSlot(slot)}
                      disabled={!slot.available}
                      className="mr-4"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{slot.time}</p>
                      {!slot.available && (
                        <p className="text-sm text-gray-500">Not available</p>
                      )}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Payment Method */}
          {currentStep === 2 && (
            <div className="card p-6 space-y-6">
              <h2 className="text-2xl font-bold flex items-center space-x-2">
                <CreditCard className="w-6 h-6 text-primary-600" />
                <span>Payment Method</span>
              </h2>

              <div className="space-y-3">
                {[
                  { id: 'cod', name: 'Cash on Delivery', icon: '💵', desc: 'Pay when you receive your order' },
                  { id: 'razorpay', name: 'Pay Online (UPI / Cards / Netbanking / Wallets)', icon: '�️', desc: 'Secure payment via Razorpay' },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex p-4 border-2 rounded-lg cursor-pointer transition ${
                      paymentMethod === method.id
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-4"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{method.icon}</span>
                        <span className="font-semibold">{method.name}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{method.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {paymentMethod === 'razorpay' && (
                <div className="space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm font-medium text-blue-900">✓ TEST MODE</p>
                  <p className="text-xs text-blue-800">
                    Use test card: 4111 1111 1111 1111 | Exp: Any future date | CVV: Any 3 digits
                  </p>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="space-y-3 p-4 bg-green-50 rounded-lg border border-green-200">
                  <p className="text-sm font-medium text-green-900">✓ Cash on Delivery Selected</p>
                  <p className="text-xs text-green-800">
                    You'll pay the amount when you receive your order at your doorstep.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 3 && (
            <div className="card p-6 space-y-6">
              <h2 className="text-2xl font-bold">Review Order</h2>

              {/* Address */}
              <div className="border-b pb-4">
                <p className="font-semibold mb-2">Delivery Address</p>
                <p className="text-gray-600">
                  {selectedAddress?.address}, {selectedAddress?.city},
                  {selectedAddress?.state} - {selectedAddress?.pincode}
                </p>
              </div>

              {/* Slot */}
              <div className="border-b pb-4">
                <p className="font-semibold mb-2">Delivery Slot</p>
                <p className="text-gray-600">{selectedSlot?.time}</p>
              </div>

              {/* Payment */}
              <div className="border-b pb-4">
                <p className="font-semibold mb-2">Payment Method</p>
                <p className="text-gray-600 capitalize">
                  {paymentMethod === 'cod' && 'Cash on Delivery'}
                  {paymentMethod === 'upi' && 'UPI'}
                  {paymentMethod === 'card' && 'Credit/Debit Card'}
                </p>
              </div>

              {/* Items */}
              <div>
                <p className="font-semibold mb-3">Order Items</p>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.name} x {item.quantity}</span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="card p-6 h-fit sticky top-20">
          <h3 className="text-lg font-bold mb-4">Order Summary</h3>

          <div className="space-y-3 pb-4 border-b border-gray-200">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee</span>
              {deliveryFee > 0 ? (
                <span>{formatPrice(deliveryFee)}</span>
              ) : (
                <span className="text-green-600 font-medium">Free</span>
              )}
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
          </div>

          <div className="flex justify-between text-lg font-bold py-4">
            <span>Total</span>
            <span className="text-primary-600">{formatPrice(finalTotal)}</span>
          </div>

          <div className="space-y-3">
            {currentStep < 3 ? (
              <button
                onClick={handleNextStep}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                <span>Next Step</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="btn-primary w-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            )}

            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="btn-secondary w-full"
              >
                Previous
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
