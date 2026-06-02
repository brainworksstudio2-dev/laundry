import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import LaundryHubLogo from '../components/Logo';
import { OrderContext } from '../context/OrderContext';

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const { orders, activeOrder, setActiveOrderId } = useContext(OrderContext);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Dynamic calculations based on state
  const pendingOrders = orders.filter(o => o.status === 'Pending' || o.status === 'Pickup Scheduled').length;
  const processingOrders = orders.filter(o => o.status === 'Picked Up' || o.status === 'Washing' || o.status === 'Ironing' || o.status === 'Ready').length;
  const totalSpent = orders.reduce((acc, o) => acc + o.total, 450); // Seed GH₵ 450 base

  const handleRowClick = (orderId) => {
    setActiveOrderId(orderId);
    navigate('/track');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-xs px-sm py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
            Pending
          </span>
        );
      case 'Washing':
      case 'Ironing':
        return (
          <span className="inline-flex items-center gap-xs px-sm py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
            {status}
          </span>
        );
      case 'Ready':
      case 'Out for Delivery':
        return (
          <span className="inline-flex items-center gap-xs px-sm py-1 rounded-full bg-tertiary-fixed-dim/20 text-on-tertiary-container text-label-sm">
            <span className="material-symbols-outlined text-[14px] animate-bounce">local_shipping</span>
            {status}
          </span>
        );
      case 'Delivered':
        return (
          <span className="inline-flex items-center gap-xs px-sm py-1 rounded-full bg-green-100 text-green-700 text-label-sm">
            <span className="material-symbols-outlined text-[14px]">task_alt</span>
            Delivered
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-xs px-sm py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm">
            {status}
          </span>
        );
    }
  };

  const getServiceIcon = (service) => {
    if (service.includes('Dry')) return 'dry_cleaning';
    if (service.includes('Iron')) return 'iron';
    return 'laundry';
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="lg:ml-56 min-h-screen">
        {/* TopAppBar */}
        <header className="sticky top-0 w-full z-30 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-14 bg-white shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border-b border-outline-variant/20">
          <div className="flex items-center gap-lg flex-1">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-md hover:scale-[0.97] transition-all mr-xs"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <div className="relative w-full max-w-md hidden md:block">
              <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline">search</span>
              <input 
                className="w-full pl-12 pr-md py-2.5 bg-surface-container-low border-none rounded-full focus:ring-2 focus:ring-primary/20 text-body-md" 
                placeholder="Search orders, services..." 
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-md">
            <button className="p-sm text-on-surface-variant hover:bg-surface-container rounded-full transition-colors relative">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <div className="h-8 w-[1px] bg-outline-variant mx-xs"></div>
            <Link 
              to="/book" 
              className="flex items-center gap-sm bg-primary text-on-primary px-lg py-sm rounded-full font-label-md hover:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-white">add</span>
              <span>New Booking</span>
            </Link>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-margin-mobile md:p-margin-desktop max-w-max-width mx-auto">
          {/* Welcome Header */}
          <section className="mb-xl flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">Good morning, Kwesi!</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">Your fresh clothes are just a few clicks away.</p>
            </div>
            <div className="flex gap-sm">
              <button className="px-lg py-2.5 border border-outline-variant rounded-xl font-label-md text-on-surface-variant hover:bg-surface-container-high transition-all flex items-center gap-sm">
                <span className="material-symbols-outlined">history</span>
                View History
              </button>
            </div>
          </section>

          {/* Stats Bento Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl">
            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-primary bg-primary-fixed p-sm rounded-lg">pending_actions</span>
                <span className="text-label-sm text-on-tertiary-container bg-tertiary-fixed-dim/20 px-sm py-0.5 rounded-full">Updated now</span>
              </div>
              <p className="text-label-md text-on-surface-variant mt-sm">Pending Orders</p>
              <p className="font-headline-md text-headline-md text-on-surface">{pendingOrders}</p>
            </div>
            
            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-secondary bg-secondary-container p-sm rounded-lg">autorenew</span>
                <span className="text-label-sm text-on-surface-variant bg-surface-container px-sm py-0.5 rounded-full">Active Cleaning</span>
              </div>
              <p className="text-label-md text-on-surface-variant mt-sm">Processing</p>
              <p className="font-headline-md text-headline-md text-on-surface">{processingOrders}</p>
            </div>

            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-tertiary-container bg-tertiary-fixed-dim p-sm rounded-lg">payments</span>
                <span className="text-label-sm text-on-tertiary-container bg-tertiary-fixed-dim/20 px-sm py-0.5 rounded-full">Total Lifetime</span>
              </div>
              <p className="text-label-md text-on-surface-variant mt-sm">Total Spent</p>
              <p className="font-headline-md text-headline-md text-on-surface">GH₵ {totalSpent}</p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
            {/* Main Activity Column */}
            <div className="lg:col-span-2 space-y-lg">
              {/* Tracking Widget */}
              {activeOrder && (
                <div className="bg-primary text-on-primary p-lg rounded-xl shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-lg">
                      <div>
                        <p className="font-label-sm text-primary-fixed opacity-80 uppercase tracking-wider">Active Order {activeOrder.id}</p>
                        <h3 className="font-headline-md text-headline-md">{activeOrder.status} in Progress</h3>
                      </div>
                      <span className="material-symbols-outlined text-headline-lg opacity-20">local_laundry_service</span>
                    </div>
                    <div className="space-y-sm">
                      <div className="flex justify-between text-label-sm">
                        <span>Cleaning Stage</span>
                        <span>{activeOrder.progress}% Complete</span>
                      </div>
                      <div className="w-full h-2 bg-primary-container rounded-full overflow-hidden">
                        <div 
                          className="bg-tertiary-fixed-dim h-full rounded-full shadow-[0_0_8px_rgba(74,225,118,0.5)] transition-all duration-500"
                          style={{ width: `${activeOrder.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center mt-sm">
                        <p className="text-label-sm opacity-90 italic">Estimated delivery: {activeOrder.estimatedDelivery}</p>
                        <Link to="/track" className="bg-white/20 text-on-primary px-4 py-1.5 rounded-full text-label-sm font-bold hover:bg-white/30 transition-colors">
                          Track Live Map
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <span className="material-symbols-outlined text-[200px]">waves</span>
                  </div>
                </div>
              )}

              {/* Recent Bookings Table */}
              <div className="bg-white rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 overflow-hidden">
                <div className="p-lg border-b border-outline-variant/30 flex justify-between items-center">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Recent Bookings</h3>
                  <button className="text-primary font-label-md hover:underline transition-all">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-surface-container-low">
                      <tr>
                        <th className="px-lg py-md font-label-sm text-on-surface-variant uppercase tracking-wider">Order ID</th>
                        <th className="px-lg py-md font-label-sm text-on-surface-variant uppercase tracking-wider">Service</th>
                        <th className="px-lg py-md font-label-sm text-on-surface-variant tracking-wider">Status</th>
                        <th className="px-lg py-md font-label-sm text-on-surface-variant uppercase tracking-wider">Date</th>
                        <th className="px-lg py-md font-label-sm text-on-surface-variant uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/30">
                      {orders.map((o) => (
                        <tr key={o.id} className="hover:bg-surface-container-low transition-colors group">
                          <td className="px-lg py-md font-label-md text-on-surface font-bold">{o.id}</td>
                          <td className="px-lg py-md">
                            <div className="flex items-center gap-sm">
                              <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center">
                                <span className="material-symbols-outlined text-[18px] text-on-secondary-container">
                                  {getServiceIcon(o.serviceName)}
                                </span>
                              </div>
                              <span className="text-body-md text-on-surface-variant truncate max-w-[150px]">{o.serviceName}</span>
                            </div>
                          </td>
                          <td className="px-lg py-md">{getStatusBadge(o.status)}</td>
                          <td className="px-lg py-md text-body-md text-on-surface-variant">{o.date}</td>
                          <td className="px-lg py-md">
                            <button 
                              onClick={() => handleRowClick(o.id)}
                              className="text-primary font-bold text-xs hover:underline"
                            >
                              Track
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar Content Column */}
            <div className="space-y-lg">
              {/* Quick Actions */}
              <div className="bg-surface-container-low p-lg rounded-xl flex flex-col gap-md">
                <h4 className="font-label-md text-on-surface-variant uppercase tracking-wider">Quick Actions</h4>
                <Link 
                  to="/book" 
                  className="flex items-center gap-md p-md bg-white rounded-xl hover:shadow-md transition-all group border border-outline-variant/30"
                >
                  <div className="w-12 h-12 rounded-full bg-primary-fixed group-hover:bg-primary transition-colors flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-primary-fixed group-hover:text-on-primary">add_shopping_cart</span>
                  </div>
                  <div className="text-left">
                    <p className="font-label-md font-bold text-on-surface">Book New Service</p>
                    <p className="text-label-sm text-on-surface-variant">Standard or Express</p>
                  </div>
                </Link>
                
                <Link 
                  to="/track" 
                  className="flex items-center gap-md p-md bg-white rounded-xl hover:shadow-md transition-all group border border-outline-variant/30"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary-fixed group-hover:bg-secondary transition-colors flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-fixed group-hover:text-on-secondary">schedule</span>
                  </div>
                  <div className="text-left">
                    <p className="font-label-md font-bold text-on-surface">Schedule Pickup</p>
                    <p className="text-label-sm text-on-surface-variant">Available till 6 PM</p>
                  </div>
                </Link>
              </div>

              {/* Notifications */}
              <div className="bg-white p-lg rounded-xl border border-outline-variant/30">
                <div className="flex justify-between items-center mb-md">
                  <h4 className="font-label-md text-on-surface-variant uppercase tracking-wider">Notifications</h4>
                  <span className="w-5 h-5 bg-error text-on-error text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
                </div>
                <div className="space-y-md">
                  <div className="flex gap-md p-sm rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border-l-4 border-tertiary-fixed-dim">
                    <div className="shrink-0 pt-1">
                      <span className="material-symbols-outlined text-tertiary-container">local_shipping</span>
                    </div>
                    <div>
                      <p className="text-label-md text-on-surface leading-tight font-medium">Your laundry is out for delivery</p>
                      <p className="text-label-sm text-on-surface-variant mt-1">Driver: Kofi Mensah (3 mins away)</p>
                    </div>
                  </div>
                  <div className="flex gap-md p-sm rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border-l-4 border-primary">
                    <div className="shrink-0 pt-1">
                      <span className="material-symbols-outlined text-primary">event_available</span>
                    </div>
                    <div>
                      <p className="text-label-md text-on-surface leading-tight font-medium">Pickup scheduled for 2:00 PM</p>
                      <p className="text-label-sm text-on-surface-variant mt-1">Please have items bagged & ready.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Promotional Card */}
              <div className="relative h-48 rounded-xl overflow-hidden group shadow-lg">
                <img 
                  alt="Dry Cleaning Promo" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuXe6VZXlm6osSRxroWpzi1FFQZNze-ez6SMkeg1RqgC7l-AjaoDleFtrSbsNk2t0By5lFI-Vx_w1HHHkP-DMvxtYKMSQYtNSPqgPUdlshZzYaQu5i0qbbwHvw1Hw5p2UAqM2jijEWPCDIhWTAb1TB66lEF6-IQuwlyPU9vkyRSSUGe42JMwJ4cQslo9WJrFol1AfkO2qcU5PSzi6JdjXHkCMYbTrH86AZNYEOOhmmkFuZRSNt5KvjK4t3n-sYnwyBgUqdG1mqxhlF" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-lg text-on-primary">
                  <p className="text-label-sm font-bold uppercase tracking-widest text-primary-fixed">Special Offer</p>
                  <h5 className="font-headline-sm text-headline-sm leading-tight">Refer a friend & get GH₵ 20 off</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="lg:ml-56 w-auto py-2xl px-margin-mobile md:px-margin-desktop bg-surface-container-highest border-t border-outline-variant">
        <div className="max-w-max-width mx-auto flex flex-col md:flex-row justify-between gap-lg px-0">
          <div className="max-w-xs">
            <div className="flex items-center gap-sm mb-md text-primary font-bold">
              <LaundryHubLogo size={24} />
              <span className="text-headline-md font-headline-md font-bold">LaundryHub</span>
            </div>
            <p className="text-body-md text-on-surface-variant">Professional garment care across Ghana. Freshness delivered to your doorstep.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-xl">
            <div className="flex flex-col gap-sm">
              <p className="font-label-md font-bold text-on-surface">Support</p>
              <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Help Center</a>
              <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Contact</a>
            </div>
            <div className="flex flex-col gap-sm">
              <p className="font-label-md font-bold text-on-surface">Company</p>
              <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">About Us</a>
              <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            </div>
            <div className="flex flex-col gap-sm">
              <p className="font-label-md font-bold text-on-surface">Console</p>
              <Link to="/admin" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Operations</Link>
            </div>
          </div>
          <div className="flex flex-col md:items-end justify-between">
            <p className="text-label-sm text-on-surface-variant mt-xl">© 2024 LaundryHub Ghana. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CustomerDashboard;
