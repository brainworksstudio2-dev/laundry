import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { OrderContext } from '../context/OrderContext';

const steps = [
  'Pending',
  'Pickup Scheduled',
  'Picked Up',
  'Washing',
  'Ironing',
  'Ready',
  'Out for Delivery',
  'Delivered'
];

const TrackOrderPage = () => {
  const { activeOrder, orders, setActiveOrderId } = useContext(OrderContext);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Map pin jitter simulation
  useEffect(() => {
    const timer = setInterval(() => {
      const moveX = (Math.random() - 0.5) * 8;
      const moveY = (Math.random() - 0.5) * 8;
      setMapOffset({ x: moveX, y: moveY });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  if (!activeOrder) {
    return (
      <div className="bg-background text-on-background min-h-screen">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <main className="lg:ml-56 p-margin-mobile md:p-margin-desktop text-center">
          <div className="flex items-center gap-sm lg:hidden mb-sm px-margin-mobile pt-md border-b border-outline-variant/10 pb-md bg-white">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-md hover:scale-[0.97] transition-all"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <span className="font-bold text-primary">Track Order</span>
          </div>
          <div className="py-2xl px-margin-mobile">
            <h2 className="text-headline-md text-primary font-bold">No Active Bookings found</h2>
            <p className="text-on-surface-variant mt-sm">Please book a laundry service first.</p>
            <Link to="/book" className="mt-md inline-block bg-primary text-on-primary px-xl py-3 rounded-full font-bold">
              Book Now
            </Link>
          </div>
        </main>
      </div>
    );
  }

  // Find index of current status
  const currentStepIndex = steps.indexOf(activeOrder.status);

  const getStepIcon = (stepName) => {
    switch (stepName) {
      case 'Pending': return 'pending_actions';
      case 'Pickup Scheduled': return 'event_available';
      case 'Picked Up': return 'move_to_inbox';
      case 'Washing': return 'local_laundry_service';
      case 'Ironing': return 'iron';
      case 'Ready': return 'inventory_2';
      case 'Out for Delivery': return 'moped';
      case 'Delivered': return 'task_alt';
      default: return 'help';
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="lg:ml-56 min-h-screen px-margin-mobile md:px-margin-desktop py-lg pb-24 lg:pb-lg">
        {/* Header */}
        <header className="mb-lg">
          <div className="flex items-center gap-sm lg:hidden mb-sm bg-white p-sm rounded-xl border border-outline-variant/15 shadow-sm">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-md hover:scale-[0.97] transition-all"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <span className="font-bold text-primary">Track Order</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <nav className="flex items-center gap-xs text-on-surface-variant mb-sm">
                <Link to="/dashboard" className="text-label-sm font-label-sm hover:underline">Bookings</Link>
                <span className="material-symbols-outlined text-sm">chevron_right</span>
                <span className="text-label-sm font-label-sm text-primary font-bold">Tracking</span>
              </nav>
              
              <div className="flex items-center gap-md">
                <h1 className="font-headline-lg text-headline-lg text-primary">
                  Order {activeOrder.id} Status: {activeOrder.status}
                </h1>
                
                {/* Active Order Selector Dropdown */}
                <select 
                  className="bg-white border border-outline-variant/50 rounded-lg px-2 py-1 text-xs font-bold text-primary focus:ring-1 focus:ring-primary"
                  value={activeOrder.id}
                  onChange={(e) => setActiveOrderId(e.target.value)}
                >
                  {orders.map(o => (
                    <option key={o.id} value={o.id}>{o.id} ({o.status})</option>
                  ))}
                </select>
              </div>
              <p className="text-body-md text-on-surface-variant mt-sm">
                Your items are in custody. Current Stage: <span className="font-bold text-primary">{activeOrder.status}</span>.
              </p>
            </div>
            
            <div className="bg-primary text-on-primary px-lg py-md rounded-xl shadow-lg flex items-center gap-md">
              <span className="material-symbols-outlined text-3xl">schedule</span>
              <div>
                <p className="text-label-sm uppercase tracking-wider opacity-80">Estimated Delivery</p>
                <p className="font-headline-md text-headline-md">{activeOrder.estimatedDelivery}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Journey Timeline Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <section className="lg:col-span-8 bg-white p-lg rounded-2xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)] overflow-hidden relative">
            <div className="flex items-center justify-between mb-xl">
              <h2 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary">route</span>
                Order Journey
              </h2>
              <span className="bg-tertiary-container text-on-tertiary-container px-md py-1 rounded-full text-label-sm font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-on-tertiary-container animate-pulse"></span>
                LIVE UPDATING
              </span>
            </div>
            
            {/* Scrollable Timeline */}
            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-lg px-4 md:px-0 scroll-hide overflow-x-auto pb-4 z-10">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-1/2 left-6 right-6 h-1 bg-surface-container -translate-y-1/2 z-0">
                <div 
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}
                ></div>
              </div>

              {/* Connector line for mobile (vertical) */}
              <div className="md:hidden absolute top-4 bottom-4 left-6 w-[3px] bg-surface-container z-0">
                <div 
                  className="w-full bg-primary transition-all duration-500"
                  style={{ height: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}
                ></div>
              </div>

              {steps.map((stepName, index) => {
                const isCompleted = index < currentStepIndex;
                const isActive = index === currentStepIndex;
                const isPending = index > currentStepIndex;

                return (
                  <div key={stepName} className="flex flex-row md:flex-col items-center gap-md md:gap-sm z-10 min-w-max relative">
                    {/* Circle Indicator wrapped in a fixed-width container for vertical alignment */}
                    <div className="w-12 flex justify-center items-center shrink-0">
                      <div 
                        className={`rounded-full flex items-center justify-center border-4 border-white transition-all ${
                          isCompleted ? 'w-8 h-8 bg-primary text-on-primary shadow-md' :
                          isActive ? 'w-12 h-12 bg-primary-container text-on-primary-container timeline-pulse' :
                          'w-8 h-8 bg-surface-container text-on-surface-variant opacity-50'
                        }`}
                      >
                        {isCompleted ? (
                          <span className="material-symbols-outlined text-sm">check</span>
                        ) : (
                          <span className={`material-symbols-outlined text-sm ${isActive ? 'animate-spin-slow text-primary' : ''}`}>
                            {getStepIcon(stepName)}
                          </span>
                        )}
                      </div>
                    </div>
                    <span 
                      className={`text-label-sm font-bold ${
                        isCompleted ? 'text-on-surface' :
                        isActive ? 'text-primary scale-105' :
                        'text-on-surface-variant opacity-40'
                      }`}
                    >
                      {stepName}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Accra Map */}
          <section className="lg:col-span-4 bg-white rounded-2xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)] overflow-hidden min-h-[300px] relative group">
            <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur px-md py-sm rounded-lg shadow-sm border border-outline-variant/20">
              <p className="text-label-sm font-bold text-primary">Rider Location: East Legon</p>
            </div>
            
            <div className="w-full h-full bg-surface-container flex items-center justify-center relative min-h-[320px]">
              <img 
                alt="Accra street map overlay" 
                className="w-full h-full object-cover grayscale opacity-45 mix-blend-multiply absolute inset-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU1YS7rgzCWR7cjOJq8PLdJT9EsqcUO98vyh9LAab8l5ET-tKNfZXfRwhwk7jMR0xdy3hDAKdkdASszhwSqNc4IjMCwQ1OBXpxHeaPeZC-V2GBIuyIb0O35RlV8uQ1UC_EM_xFkX4WtX89PF34LORpgYWK4fBD2cbDU-I7E-yd2rAzFln5F63aEsPT5Ll_cfTQ6bCbfI0B6SL-1VkNwN9WWaLb5jcctV47jBuFux_nWIvC_QxAH04_yS864E1AlyEJW6Km6lRbYv36" 
              />
              
              {/* Pulsing Pin Overlay */}
              <div 
                className="absolute z-10 transition-transform duration-1000 ease-out"
                style={{ 
                  transform: `translate(${mapOffset.x}px, ${mapOffset.y}px)`,
                  top: '48%',
                  left: '42%'
                }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-primary rounded-full animate-ping opacity-25"></div>
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-xl">
                    <span className="material-symbols-outlined">delivery_dining</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Rider profile details */}
          <section className="lg:col-span-4 bg-white p-lg rounded-2xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)] flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-md border-4 border-primary-fixed shadow-md">
              <img 
                alt="Delivery Rider Portrait" 
                className="w-full h-full object-cover" 
                src={activeOrder.rider?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBhP6JHcAeSs0fXVwuq58VgBJMxV5kNI8whUw1FlbawlM49PDfxA9LkMuPqDHJxuNmNGKBSU0hvnCijnbgMYSmxNXgq7qlCSsHqKcgrHUN_kWU-DBvqyVwFcL6dCqrbdy7lBy5z2YjEcsAwKxwLuY-qN5QWpPmUwx7bMFSN83XB6poU_Bf3qLSh6Y81Hfw77ugp8PzN8rEkff4lGrz01V3L-Ifj5Axcw3y1FcXq8aU1i2VN1N6Dkp42mdgoQHdaYcze7b-eJWQFqbGs"} 
              />
            </div>
            <h3 className="font-headline-md text-headline-md">{activeOrder.rider?.name || 'Emmanuel Tetteh'}</h3>
            <div className="flex items-center gap-xs text-on-tertiary-container bg-tertiary-fixed-dim/20 px-sm py-xs rounded-full mt-xs">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="text-label-sm">{activeOrder.rider?.rating || '4.9'} Rider Rating</span>
            </div>
            
            <div className="w-full h-[1px] bg-outline-variant my-lg"></div>
            <div className="w-full flex flex-col gap-sm">
              <a 
                href={`tel:${activeOrder.id}`} 
                className="w-full bg-primary text-on-primary font-bold py-md rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-md"
              >
                <span className="material-symbols-outlined">call</span>
                Contact Rider
              </a>
              <button 
                onClick={() => alert('Message dispatch portal is coming soon!')}
                className="w-full bg-surface-container-high text-on-surface font-bold py-md rounded-xl hover:bg-surface-variant transition-all flex items-center justify-center gap-md"
              >
                <span className="material-symbols-outlined">chat_bubble</span>
                Send Message
              </button>
            </div>
          </section>

          {/* Invoice itemized breakdown details */}
          <section className="lg:col-span-8 bg-white p-lg rounded-2xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)]">
            <h3 className="font-headline-md text-headline-md mb-lg">Order Breakdown</h3>
            <div className="space-y-md">
              {activeOrder.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-md bg-surface-container-low rounded-xl">
                  <div className="flex items-center gap-md">
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">checkroom</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{item.name}</p>
                      <p className="text-xs text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                  <span className="font-headline-sm text-headline-sm text-primary">GH₵ {item.price.toFixed(2)}</span>
                </div>
              ))}

              <div className="pt-lg flex justify-between items-end border-t border-outline-variant/30">
                <div>
                  <p className="text-on-surface-variant text-label-sm uppercase tracking-widest">Total Paid</p>
                  <p className="text-xs text-tertiary font-bold">via {activeOrder.paymentMethod || 'Mobile Money'}</p>
                </div>
                <p className="font-headline-xl text-headline-xl text-primary">GH₵ {activeOrder.total?.toFixed(2)}</p>
              </div>
            </div>
          </section>
        </div>

        {/* FAB Support Agent */}
        <button 
          onClick={() => alert('Support Representative Chat is initiating...')}
          className="fixed bottom-margin-mobile right-margin-mobile lg:bottom-margin-desktop lg:right-margin-desktop w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
        >
          <span className="material-symbols-outlined">support_agent</span>
        </button>
      </main>
    </div>
  );
};

export default TrackOrderPage;
