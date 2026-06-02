import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import LaundryHubLogo from '../components/Logo';
import { OrderContext } from '../context/OrderContext';

const AdminConsole = () => {
  const { orders, updateOrderStatus } = useContext(OrderContext);
  const [isAdminSidebarOpen, setIsAdminSidebarOpen] = useState(false);

  // Dynamic metrics calculations
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 42000); // Seed GH₵ 42000 base
  const activeCustomers = new Set(orders.map(o => o.clientName)).size;
  const completedDeliveries = orders.filter(o => o.status === 'Delivered').length;

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="bg-background text-on-background min-h-screen">
      <AdminSidebar isOpen={isAdminSidebarOpen} onClose={() => setIsAdminSidebarOpen(false)} />

      <main className="lg:ml-56 min-h-screen pb-2xl">
        {/* TopAppBar Context */}
        <header className="h-14 flex items-center justify-between px-margin-mobile md:px-margin-desktop bg-white shadow-[0px_4px_20px_rgba(30,58,138,0.05)] sticky top-0 z-40">
          <div className="flex items-center gap-md">
            <button 
              onClick={() => setIsAdminSidebarOpen(true)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-md hover:scale-[0.97] transition-all mr-xs"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <h2 className="font-headline-md text-headline-md font-bold text-primary truncate max-w-[200px] md:max-w-none">Analytics & Operations Overview</h2>
          </div>
          <div className="flex items-center gap-lg">
            <div className="relative hidden md:block">
              <input 
                className="bg-surface-container-low border border-outline-variant/50 rounded-full px-xl py-2 font-body-md text-body-md focus:ring-2 focus:ring-primary focus:outline-none w-64 pl-10" 
                placeholder="Search orders..." 
                type="text"
              />
              <span className="material-symbols-outlined absolute left-3 top-2 text-outline">search</span>
            </div>
            <button className="relative p-2 text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
            </button>
          </div>
        </header>

        <div className="px-margin-mobile md:px-margin-desktop py-lg space-y-lg">
          {/* Bento Stat Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
            {/* Stat Card 1 */}
            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <div className="p-2 bg-primary-container/10 rounded-lg">
                  <span className="material-symbols-outlined text-primary">shopping_basket</span>
                </div>
                <span className="text-on-tertiary-container font-label-sm bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full text-[10px] font-bold">+12%</span>
              </div>
              <p className="text-label-md font-label-md text-on-surface-variant">Total Orders</p>
              <h3 className="text-headline-lg font-headline-lg">{totalOrders}</h3>
            </div>
            {/* Stat Card 2 */}
            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <div className="p-2 bg-tertiary-container/10 rounded-lg">
                  <span className="material-symbols-outlined text-on-tertiary-container">account_balance_wallet</span>
                </div>
                <span className="text-on-tertiary-container font-label-sm bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full text-[10px] font-bold">+8.4%</span>
              </div>
              <p className="text-label-md font-label-md text-on-surface-variant">Revenue</p>
              <h3 className="text-headline-lg font-headline-lg">GH₵ {totalRevenue.toLocaleString()}</h3>
            </div>
            {/* Stat Card 3 */}
            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <div className="p-2 bg-secondary-container/10 rounded-lg">
                  <span className="material-symbols-outlined text-on-secondary-container">group</span>
                </div>
                <span className="text-on-tertiary-container font-label-sm bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full text-[10px] font-bold">Live</span>
              </div>
              <p className="text-label-md font-label-md text-on-surface-variant">Active Customers</p>
              <h3 className="text-headline-lg font-headline-lg">{activeCustomers}</h3>
            </div>
            {/* Stat Card 4 */}
            <div className="bg-white p-lg rounded-xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant/30 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-md">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                </div>
                <span className="text-on-tertiary-container font-label-sm bg-tertiary-fixed-dim/20 px-2 py-0.5 rounded-full text-[10px] font-bold">Out</span>
              </div>
              <p className="text-label-md font-label-md text-on-surface-variant">Completed Deliveries</p>
              <h3 className="text-headline-lg font-headline-lg">{completedDeliveries}</h3>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
            {/* Line Chart Mockup */}
            <div className="lg:col-span-2 bg-white p-lg rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)]">
              <div className="flex justify-between items-center mb-xl">
                <h4 className="font-headline-sm text-headline-sm text-primary">Revenue Trend (30 Days)</h4>
                <button 
                  onClick={() => alert('Operational analytics exported to Accra operations!')}
                  className="flex items-center gap-2 text-label-md font-label-md text-on-surface-variant border border-outline-variant px-md py-1.5 rounded-lg hover:bg-surface-container transition-colors"
                >
                  Export <span className="material-symbols-outlined text-sm">download</span>
                </button>
              </div>
              <div className="h-64 flex items-end justify-between gap-1 relative pt-4">
                <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                  <span className="material-symbols-outlined text-[180px]">show_chart</span>
                </div>
                <div className="w-4 bg-primary-container/20 rounded-t h-1/4"></div>
                <div className="w-4 bg-primary-container/30 rounded-t h-2/4"></div>
                <div className="w-4 bg-primary-container/40 rounded-t h-3/5"></div>
                <div className="w-4 bg-primary rounded-t h-4/5"></div>
                <div className="w-4 bg-primary-container/30 rounded-t h-2/5"></div>
                <div className="w-4 bg-primary rounded-t h-3/4"></div>
                <div className="w-4 bg-primary rounded-t h-full"></div>
                <div className="w-4 bg-primary-container/40 rounded-t h-2/4"></div>
                <div className="w-4 bg-primary-container/20 rounded-t h-1/4"></div>
                <div className="w-4 bg-primary-container/50 rounded-t h-3/4"></div>
                <div className="w-4 bg-primary rounded-t h-5/6"></div>
                <div className="w-4 bg-primary-container/20 rounded-t h-1/4"></div>
                <div className="w-4 bg-primary rounded-t h-4/6"></div>
              </div>
              <div className="flex justify-between mt-md px-1 text-label-sm text-on-surface-variant">
                <span>Day 1</span>
                <span>Day 10</span>
                <span>Day 20</span>
                <span>Today</span>
              </div>
            </div>

            {/* Service distribution pie chart mock */}
            <div className="bg-white p-lg rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)] flex flex-col">
              <h4 className="font-headline-sm text-headline-sm text-primary mb-xl">Service Distribution</h4>
              <div className="flex-1 flex items-center justify-center relative py-4">
                <div className="w-40 h-40 rounded-full border-[16px] border-primary flex items-center justify-center relative">
                  <div className="absolute inset-0 w-full h-full rounded-full border-[16px] border-secondary border-l-transparent border-b-transparent border-r-transparent transform rotate-45"></div>
                  <div className="absolute inset-0 w-full h-full rounded-full border-[16px] border-tertiary-fixed-dim border-t-transparent border-l-transparent border-b-transparent transform -rotate-12"></div>
                  <div className="text-center">
                    <span className="font-headline-md text-headline-md block leading-none">72%</span>
                    <span className="text-label-sm text-on-surface-variant">Wash & Fold</span>
                  </div>
                </div>
              </div>
              <div className="mt-lg space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2 text-label-md font-label-md text-on-surface-variant">
                    <span className="w-3 h-3 rounded-full bg-primary"></span> Wash & Fold
                  </span>
                  <span className="font-bold">72%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2 text-label-md font-label-md text-on-surface-variant">
                    <span className="w-3 h-3 rounded-full bg-secondary"></span> Dry Cleaning
                  </span>
                  <span className="font-bold">18%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="flex items-center gap-2 text-label-md font-label-md text-on-surface-variant">
                    <span className="w-3 h-3 rounded-full bg-tertiary-fixed-dim"></span> Ironing Only
                  </span>
                  <span className="font-bold">10%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table Operations */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
            {/* Orders Table editor */}
            <div className="lg:col-span-3 bg-white rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)] overflow-hidden">
              <div className="p-lg flex justify-between items-center border-b border-outline-variant/30">
                <h4 className="font-headline-sm text-headline-sm text-primary">Manage Operations Status</h4>
                <span className="text-label-sm text-on-surface-variant">Change values in dropdown to update live timeline</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-surface-container-low text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">
                    <tr>
                      <th className="px-lg py-md">Customer</th>
                      <th className="px-lg py-md">Date</th>
                      <th className="px-lg py-md">Service</th>
                      <th className="px-lg py-md">Set Order Status</th>
                      <th className="px-lg py-md">Payment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/30">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-surface-container-high transition-colors">
                        <td className="px-lg py-md font-label-md font-bold">
                          {o.clientName}
                          <span className="block text-[10px] text-primary mt-0.5">{o.id}</span>
                        </td>
                        <td className="px-lg py-md text-on-surface-variant font-body-md">{o.date}</td>
                        <td className="px-lg py-md font-body-md truncate max-w-[150px]">{o.serviceName}</td>
                        <td className="px-lg py-md">
                          <select 
                            className="bg-secondary-container/30 text-on-secondary-container border border-outline-variant/30 rounded-lg px-2.5 py-1 text-label-sm font-label-sm focus:ring-1 focus:ring-primary cursor-pointer"
                            value={o.status}
                            onChange={(e) => handleStatusChange(o.id, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Pickup Scheduled">Pickup Scheduled</option>
                            <option value="Picked Up">Picked Up</option>
                            <option value="Washing">Washing</option>
                            <option value="Ironing">Ironing</option>
                            <option value="Ready">Ready</option>
                            <option value="Out for Delivery">Out for Delivery</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                        <td className="px-lg py-md">
                          <span className={`px-2 py-1 rounded-lg text-label-sm font-label-sm ${
                            o.paymentStatus === 'Paid' ? 'bg-tertiary-container/10 text-on-tertiary-container' : 'bg-error-container/20 text-on-error-container'
                          }`}>
                            {o.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent activity feeds */}
            <div className="bg-white p-lg rounded-xl border border-outline-variant/30 shadow-[0px_4px_20px_rgba(30,58,138,0.05)]">
              <h4 className="font-headline-sm text-headline-sm text-primary mb-lg">Recent Activity</h4>
              <div className="space-y-md">
                <div className="flex gap-md">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-sm">person_add</span>
                  </div>
                  <div>
                    <p className="text-label-md font-label-md text-on-surface">New customer signup</p>
                    <p className="text-label-sm text-on-surface-variant">John Teye just joined</p>
                    <span className="text-[10px] text-outline">2 mins ago</span>
                  </div>
                </div>
                
                <div className="flex gap-md">
                  <div className="w-8 h-8 rounded-full bg-tertiary-container/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-on-tertiary-container text-sm">payments</span>
                  </div>
                  <div>
                    <p className="text-label-md font-label-md text-on-surface">Payment confirmed</p>
                    <p className="text-label-sm text-on-surface-variant">GH₵ 150.00 from Ama S.</p>
                    <span className="text-[10px] text-outline">15 mins ago</span>
                  </div>
                </div>

                <div className="flex gap-md">
                  <div className="w-8 h-8 rounded-full bg-secondary-container/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-on-secondary-container text-sm">task_alt</span>
                  </div>
                  <div>
                    <p className="text-label-md font-label-md text-on-surface">Order #LH-8790 completed</p>
                    <p className="text-label-sm text-on-surface-variant">Yaw assigned for delivery</p>
                    <span className="text-[10px] text-outline">45 mins ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accra logistics stats banner */}
        <section className="px-margin-desktop mt-lg">
          <div className="bg-primary text-on-primary p-xl rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/20 rounded-full -mr-20 -mt-20"></div>
            <div className="relative z-10 max-w-xl">
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-md">Operational Growth in Accra</h3>
              <p className="font-body-md text-body-md opacity-90 mb-lg">
                We've seen a 25% increase in orders from the East Legon and Cantonments areas this month. Allocation of more pickup vehicles to these zones is active.
              </p>
              <div className="flex gap-md">
                <div className="bg-primary-container p-md rounded-xl text-center flex-1">
                  <span className="block font-headline-md text-headline-md">480</span>
                  <span className="text-label-sm">Active in Accra</span>
                </div>
                <div className="bg-primary-container p-md rounded-xl text-center flex-1">
                  <span className="block font-headline-md text-headline-md">120</span>
                  <span className="text-label-sm">Active in Kumasi</span>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 w-full md:w-80 h-48 bg-surface-container rounded-xl overflow-hidden shadow-xl border border-outline-variant">
              <img 
                alt="Ghana Map Visualization" 
                className="w-full h-full object-cover grayscale opacity-30 absolute inset-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU1YS7rgzCWR7cjOJq8PLdJT9EsqcUO98vyh9LAab8l5ET-tKNfZXfRwhwk7jMR0xdy3hDAKdkdASszhwSqNc4IjMCwQ1OBXpxHeaPeZC-V2GBIuyIb0O35RlV8uQ1UC_EM_xFkX4WtX89PF34LORpgYWK4fBD2cbDU-I7E-yd2rAzFln5F63aEsPT5Ll_cfTQ6bCbfI0B6SL-1VkNwN9WWaLb5jcctV47jBuFux_nWIvC_QxAH04_yS864E1AlyEJW6Km6lRbYv36" 
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-on-primary text-4xl">map</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Admin Footer */}
      <footer className="lg:ml-56 w-auto py-2xl px-margin-mobile md:px-margin-desktop bg-surface-container-highest border-t border-outline-variant">
        <div className="max-w-max-width mx-auto flex flex-col md:flex-row justify-between gap-lg px-0">
          <div className="flex flex-col gap-sm">
            <div className="flex items-center gap-sm text-primary font-bold">
              <LaundryHubLogo size={24} />
              <span className="text-headline-md font-headline-md font-bold">LaundryHub</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">© 2024 LaundryHub Ghana. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-xl">
            <div className="space-y-sm">
              <p className="font-label-md text-label-md font-bold text-primary">Resources</p>
              <ul className="space-y-base text-label-sm text-on-surface-variant">
                <li className="hover:text-primary cursor-pointer transition-colors">Documentation</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Help Center</li>
              </ul>
            </div>
            <div className="space-y-sm">
              <p className="font-label-md text-label-md font-bold text-primary">Contact</p>
              <ul className="space-y-base text-label-sm text-on-surface-variant">
                <li className="hover:text-primary cursor-pointer transition-colors">Email Support</li>
                <li className="hover:text-primary cursor-pointer transition-colors">+233 24 000 0000</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdminConsole;
