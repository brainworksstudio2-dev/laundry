import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { OrderContext } from '../context/OrderContext';

const servicePricing = [
  { id: 'wash_fold', name: 'Premium Wash & Fold', desc: 'Clothes washed, dried, and folded', price: 10, category: 'Laundry' },
  { id: 'ironing', name: 'Professional Ironing', desc: 'Shirts, dresses, and trousers pressed', price: 8, category: 'Ironing' },
  { id: 'dry_clean', name: 'Dry Cleaning', desc: 'Suits, coats, and delicate materials', price: 40, category: 'Dry Clean' },
  { id: 'bulk_wash', name: 'Bulk Wash (10kg)', desc: 'Large batch washing (duvets, towels)', price: 120, category: 'Bulk' }
];

const BookingPage = () => {
  const navigate = useNavigate();
  const { addOrder } = useContext(OrderContext);

  const [step, setStep] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [quantities, setQuantities] = useState({
    wash_fold: 0,
    ironing: 0,
    dry_clean: 0,
    bulk_wash: 0
  });

  const [schedule, setSchedule] = useState({
    pickupDate: '',
    pickupSlot: 'Morning (8:00 AM - 12:00 PM)',
    deliveryDate: '',
    deliverySlot: 'Morning (8:00 AM - 12:00 PM)'
  });

  const [delivery, setDelivery] = useState({
    name: 'Kofi Arhin',
    phone: '+233 24 123 4567',
    address: 'Block B, East Legon Residential',
    city: 'Accra',
    notes: ''
  });

  const [payment, setPayment] = useState({
    method: 'Mobile Money',
    provider: 'MTN Mobile Money',
    momoNumber: '+233 24 123 4567'
  });

  const handleQtyChange = (id, delta) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta)
    }));
  };

  const calculateSubtotal = () => {
    return Object.entries(quantities).reduce((acc, [id, qty]) => {
      const item = servicePricing.find(p => p.id === id);
      return acc + (item.price * qty);
    }, 0);
  };

  const handleNextStep = () => {
    if (step === 1 && calculateSubtotal() === 0) {
      alert('Please select at least one item to proceed.');
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    
    const subtotal = calculateSubtotal();
    if (subtotal === 0) return;

    // Generate random order ID
    const randomId = `#LH-${Math.floor(1000 + Math.random() * 9000)}`;
    const selectedItems = Object.entries(quantities)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => {
        const pricing = servicePricing.find(p => p.id === id);
        return {
          name: pricing.name,
          desc: `${qty} items`,
          price: pricing.price * qty
        };
      });

    const newOrder = {
      id: randomId,
      clientName: delivery.name,
      serviceName: selectedItems.map(item => item.name).join(' & '),
      status: 'Pending',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: selectedItems,
      total: subtotal,
      estimatedDelivery: schedule.deliveryDate ? `${schedule.deliveryDate} (${schedule.deliverySlot.split(' ')[0]})` : 'Tomorrow, 5:30 PM',
      paymentStatus: payment.method === 'Mobile Money' ? 'Paid' : 'Pending',
      paymentMethod: payment.method
    };

    addOrder(newOrder);
    navigate('/track');
  };

  const subtotal = calculateSubtotal();

  return (
    <div className="bg-background text-on-background min-h-screen">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className="lg:ml-56 min-h-screen px-margin-mobile md:px-margin-desktop py-lg pb-24 lg:pb-lg">
        {/* TopNavBar */}
        <header className="sticky top-0 w-full z-30 flex justify-between items-center bg-white px-margin-mobile md:px-margin-desktop h-14 shadow-[0px_4px_20px_rgba(30,58,138,0.05)] rounded-2xl mb-lg">
          <div className="flex items-center gap-sm">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-md hover:scale-[0.97] transition-all mr-xs"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <span className="material-symbols-outlined text-primary text-2xl font-bold">add_shopping_cart</span>
            <h2 className="font-headline-md text-headline-md text-primary font-bold">Book a Service</h2>
          </div>
          <div className="flex items-center gap-md">
            <span className="bg-primary-fixed text-on-primary-fixed px-md py-1 rounded-full text-label-sm font-bold">
              Ghana Portal
            </span>
          </div>
        </header>

        {/* Wizard Steps Indicators */}
        <div className="max-w-3xl mx-auto mb-xl px-md">
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-surface-container -translate-y-1/2 z-0">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              ></div>
            </div>
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex flex-col items-center gap-xs relative z-10">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all border-4 border-white ${
                    step >= s ? 'bg-primary text-on-primary shadow-lg' : 'bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {s}
                </div>
                <span className={`text-[10px] md:text-[11px] font-bold text-center block ${
                  step === s ? 'text-primary' : 'hidden sm:inline text-on-surface-variant'
                }`}>
                  {s === 1 && 'Services'}
                  {s === 2 && 'Schedule'}
                  {s === 3 && 'Delivery'}
                  {s === 4 && 'Payment'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Wizard Forms Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-outline-variant/30 shadow-xl overflow-hidden">
          <div className="p-xl">
            {step === 1 && (
              <div className="space-y-lg">
                <div>
                  <h3 className="font-headline-sm text-primary mb-1">Select Garment Services</h3>
                  <p className="text-sm text-on-surface-variant">Choose items and quantities for your laundry basket.</p>
                </div>
                
                <div className="space-y-md">
                  {servicePricing.map((item) => (
                    <div key={item.id} className="flex flex-col sm:flex-row gap-md sm:items-center justify-between p-md bg-surface-container-low rounded-xl border border-outline-variant/20 hover:border-primary/25 transition-all">
                      <div className="flex-1 pr-sm">
                        <span className="text-[10px] uppercase font-bold text-primary tracking-widest bg-primary-fixed/20 px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                        <h4 className="font-bold text-on-surface mt-1">{item.name}</h4>
                        <p className="text-xs text-on-surface-variant">{item.desc}</p>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-md w-full sm:w-auto border-t border-outline-variant/20 pt-sm sm:pt-0 sm:border-t-0">
                        <span className="font-bold text-primary font-headline-sm">
                          GH₵ {item.price}
                        </span>
                        <div className="flex items-center bg-white rounded-lg border border-outline-variant/50 p-1 shadow-sm">
                          <button 
                            type="button"
                            onClick={() => handleQtyChange(item.id, -1)}
                            className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-surface-container-high transition-colors text-outline font-bold"
                          >
                            -
                          </button>
                          <span className="w-10 text-center font-bold">{quantities[item.id]}</span>
                          <button 
                            type="button"
                            onClick={() => handleQtyChange(item.id, 1)}
                            className="w-8 h-8 rounded-md flex items-center justify-center hover:bg-surface-container-high transition-colors text-primary font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-lg">
                <div>
                  <h3 className="font-headline-sm text-primary mb-1">Pickup & Delivery Schedule</h3>
                  <p className="text-sm text-on-surface-variant">Select dates and time slots convenient for you in Accra.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  {/* Pickup */}
                  <div className="space-y-md p-md bg-surface-container-low rounded-2xl border border-outline-variant/20">
                    <h4 className="font-bold text-primary flex items-center gap-sm">
                      <span className="material-symbols-outlined text-md">local_shipping</span> Pickup Details
                    </h4>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Select Date</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border bg-white" 
                        type="date"
                        value={schedule.pickupDate}
                        onChange={(e) => setSchedule(prev => ({ ...prev, pickupDate: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Time Window</label>
                      <select 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border bg-white"
                        value={schedule.pickupSlot}
                        onChange={(e) => setSchedule(prev => ({ ...prev, pickupSlot: e.target.value }))}
                      >
                        <option>Morning (8:00 AM - 12:00 PM)</option>
                        <option>Afternoon (12:00 PM - 4:00 PM)</option>
                        <option>Evening (4:00 PM - 8:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Delivery */}
                  <div className="space-y-md p-md bg-surface-container-low rounded-2xl border border-outline-variant/20">
                    <h4 className="font-bold text-primary flex items-center gap-sm">
                      <span className="material-symbols-outlined text-md">task_alt</span> Delivery Details
                    </h4>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Select Date</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border bg-white" 
                        type="date"
                        value={schedule.deliveryDate}
                        onChange={(e) => setSchedule(prev => ({ ...prev, deliveryDate: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Time Window</label>
                      <select 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border bg-white"
                        value={schedule.deliverySlot}
                        onChange={(e) => setSchedule(prev => ({ ...prev, deliverySlot: e.target.value }))}
                      >
                        <option>Morning (8:00 AM - 12:00 PM)</option>
                        <option>Afternoon (12:00 PM - 4:00 PM)</option>
                        <option>Evening (4:00 PM - 8:00 PM)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-lg">
                <div>
                  <h3 className="font-headline-sm text-primary mb-1">Customer Delivery Details</h3>
                  <p className="text-sm text-on-surface-variant">Provide address details for Ghana dispatch riders.</p>
                </div>

                <div className="space-y-md">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Full Name</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                        type="text"
                        placeholder="Kofi Arhin"
                        value={delivery.name}
                        onChange={(e) => setDelivery(prev => ({ ...prev, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Ghana Phone Number</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                        type="tel"
                        placeholder="+233 24 123 4567"
                        value={delivery.phone}
                        onChange={(e) => setDelivery(prev => ({ ...prev, phone: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="text-label-sm font-label-sm text-on-surface-variant">Delivery Address</label>
                    <input 
                      className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                      type="text"
                      placeholder="e.g. Block B, East Legon Residential"
                      value={delivery.address}
                      onChange={(e) => setDelivery(prev => ({ ...prev, address: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-md">
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">City</label>
                      <select 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border"
                        value={delivery.city}
                        onChange={(e) => setDelivery(prev => ({ ...prev, city: e.target.value }))}
                      >
                        <option>Accra</option>
                        <option>Kumasi</option>
                        <option>Takoradi</option>
                        <option>Cape Coast</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Special Landmark Notes</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                        type="text"
                        placeholder="e.g. Near the ECG transformer"
                        value={delivery.notes}
                        onChange={(e) => setDelivery(prev => ({ ...prev, notes: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-lg">
                <div>
                  <h3 className="font-headline-sm text-primary mb-1">Confirm and Pay</h3>
                  <p className="text-sm text-on-surface-variant">Select payment and complete booking.</p>
                </div>

                <div className="space-y-lg">
                  <div className="p-md bg-surface-container-low rounded-xl space-y-sm border border-outline-variant/20">
                    <h4 className="font-bold text-primary">Select Payment Provider</h4>
                    <div className="grid grid-cols-2 gap-md">
                      <label className="flex items-center gap-md p-md bg-white rounded-lg border border-outline-variant/30 cursor-pointer hover:border-primary/50 transition-colors">
                        <input 
                          type="radio" 
                          name="pay_method" 
                          checked={payment.method === 'Mobile Money'}
                          onChange={() => setPayment(prev => ({ ...prev, method: 'Mobile Money' }))}
                        />
                        <div>
                          <span className="font-bold text-sm block">Mobile Money</span>
                          <span className="text-xs text-on-surface-variant">MTN, Telecel, AT</span>
                        </div>
                      </label>
                      <label className="flex items-center gap-md p-md bg-white rounded-lg border border-outline-variant/30 cursor-pointer hover:border-primary/50 transition-colors">
                        <input 
                          type="radio" 
                          name="pay_method"
                          checked={payment.method === 'Cash on Delivery'}
                          onChange={() => setPayment(prev => ({ ...prev, method: 'Cash on Delivery' }))}
                        />
                        <div>
                          <span className="font-bold text-sm block">Cash on Delivery</span>
                          <span className="text-xs text-on-surface-variant">Pay when delivered</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {payment.method === 'Mobile Money' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-md p-md bg-surface-container-low rounded-xl border border-outline-variant/20">
                      <div className="flex flex-col gap-xs">
                        <label className="text-label-sm font-label-sm text-on-surface-variant">Provider</label>
                        <select 
                          className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border bg-white"
                          value={payment.provider}
                          onChange={(e) => setPayment(prev => ({ ...prev, provider: e.target.value }))}
                        >
                          <option>MTN Mobile Money</option>
                          <option>Telecel Cash</option>
                          <option>AT Money</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-xs">
                        <label className="text-label-sm font-label-sm text-on-surface-variant">Wallet Number</label>
                        <input 
                          className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                          type="tel"
                          value={payment.momoNumber}
                          onChange={(e) => setPayment(prev => ({ ...prev, momoNumber: e.target.value }))}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Checkout pricing and navigation footer */}
          <div className="bg-surface-container-low px-xl py-lg border-t border-outline-variant/30 flex justify-between items-center flex-wrap gap-md">
            <div>
              <p className="text-xs text-on-surface-variant uppercase font-bold tracking-wider">Total Booking Amount</p>
              <h3 className="font-headline-md text-primary font-bold">GH₵ {subtotal.toFixed(2)}</h3>
            </div>
            
            <div className="flex gap-md">
              {step > 1 && (
                <button 
                  type="button" 
                  onClick={handlePrevStep}
                  className="px-lg py-3 rounded-xl border border-outline-variant hover:bg-surface-container-high transition-colors font-bold text-on-surface-variant"
                >
                  Back
                </button>
              )}
              {step < 4 ? (
                <button 
                  type="button" 
                  onClick={handleNextStep}
                  className="px-xl py-3 rounded-xl bg-primary text-on-primary font-bold hover:scale-[0.98] transition-transform shadow-lg"
                >
                  Continue
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={handleSubmitBooking}
                  className="px-xl py-3 rounded-xl bg-primary text-on-primary font-bold hover:scale-[0.98] transition-transform shadow-lg"
                >
                  Place Order (MoMo Checkout)
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookingPage;
