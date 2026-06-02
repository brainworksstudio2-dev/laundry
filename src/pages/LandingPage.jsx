import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LaundryHubLogo from '../components/Logo';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: 'General Laundry',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        service: 'General Laundry',
        message: ''
      });
    }, 3000);
  };

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border-b border-outline-variant/30">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop h-14 flex justify-between items-center">
          <div className="flex items-center gap-sm">
            <LaundryHubLogo size={32} />
            <span className="text-headline-md font-headline-md font-bold text-primary tracking-tight">LaundryHub</span>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-lg">
            <Link to="/book" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">Book Service</Link>
            <Link to="/dashboard" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">Customer Portal</Link>
            <Link to="/track" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">Track Order</Link>
            <Link to="/admin" className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">Admin Console</Link>
          </nav>

          <div className="flex items-center gap-sm">
            <Link 
              to="/book" 
              className="hidden sm:block bg-primary text-on-primary px-lg py-2.5 rounded-full font-label-md hover:scale-[0.98] transition-all"
            >
              Book Now
            </Link>
            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-full bg-primary text-white shadow-md hover:scale-[0.97] transition-all"
              aria-label="Open menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] flex"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          {/* Drawer Panel */}
          <div
            className="relative ml-auto w-[80vw] max-w-xs h-full bg-white shadow-2xl flex flex-col p-xl gap-lg"
            onClick={e => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between mb-md">
              <div className="flex items-center gap-sm">
                <LaundryHubLogo size={28} />
                <span className="text-headline-sm font-bold text-primary">LaundryHub</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
                aria-label="Close menu"
              >
                <span className="material-symbols-outlined text-on-surface-variant">close</span>
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-sm flex-1">
              {[
                { to: '/', label: 'Home', icon: 'home' },
                { to: '/book', label: 'Book Service', icon: 'local_laundry_service' },
                { to: '/dashboard', label: 'Customer Portal', icon: 'dashboard' },
                { to: '/track', label: 'Track Order', icon: 'route' },
                { to: '/admin', label: 'Admin Console', icon: 'monitoring' },
              ].map(({ to, label, icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-md px-md py-3 rounded-xl hover:bg-surface-container-high text-on-surface-variant hover:text-primary transition-colors font-label-md"
                >
                  <span className="material-symbols-outlined text-primary">{icon}</span>
                  {label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <Link
              to="/book"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center bg-primary text-white py-4 rounded-xl font-bold hover:scale-[0.98] transition-all shadow-md"
            >
              Book a Pickup
            </Link>
          </div>
        </div>
      )}

      {/* Main Section */}
      <main className="pt-14">
        {/* Hero Section */}
        <section className="relative bg-surface py-xl md:py-2xl px-margin-mobile md:px-margin-desktop overflow-hidden border-b border-outline-variant/30">
          <div className="max-w-max-width mx-auto grid grid-cols-1 lg:grid-cols-2 gap-2xl items-center relative z-10">
            <div className="flex flex-col gap-lg max-w-xl">
              <span className="bg-secondary-container text-on-secondary-container px-md py-1.5 rounded-full text-label-sm font-bold w-fit">
                #1 PREMIUM LAUNDRY SERVICE IN GHANA
              </span>
              <h1 className="font-headline-xl text-headline-xl text-primary leading-tight">
                Effortless Purity for Your Wardrobe
              </h1>
              <p className="text-body-lg text-on-surface-variant">
                Experience Accra's finest digital laundry service. We pick up, clean, and deliver your garments to your doorstep within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-md mt-md">
                <Link 
                  to="/book" 
                  className="bg-primary text-on-primary px-2xl py-4 rounded-xl font-bold hover:scale-[0.98] transition-transform text-center shadow-lg"
                >
                  Book Pickup
                </Link>
                <Link 
                  to="/track" 
                  className="bg-white text-primary border border-outline-variant px-2xl py-4 rounded-xl font-bold hover:bg-surface-container transition-colors text-center"
                >
                  Track Live Order
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-3xl transform rotate-2"></div>
              <img 
                className="w-full rounded-2xl shadow-2xl relative z-10" 
                alt="Washing machines facility" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqZc8EDkh4DS1ArXarIyArpXgby-mkU7FrHDFva0nNPOPOLz1YZOnWMNoz6bwO5vCnNK0B0YMC0-WwCwJh_Aoh-EVYpTDXxle66zAkeDFlhs_8AsON_Ry2cJACjVWaIgpX125kUQ95mzfcLevcSuU1DRG827R--Kyr_zJIK2YVV1zC14ssOPQGZF095e5ZojcluCf7exRSXDL8ILWltCy1M6zI-2mMv84LoSNQIVNy0Kb-YIMVeIIVwlSvOir3-9XQfYGVijdcCi5d" 
              />
            </div>
          </div>
        </section>

        {/* Services Section (Bento Grid) */}
        <section className="py-xl md:py-2xl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
          <div className="flex flex-col gap-md mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-primary">Tailored Fabric Care</h2>
            <p className="text-on-surface-variant max-w-xl">
              From delicate silks to daily wear, our specialized cleaning processes ensure your items stay fresh and last longer.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-lg auto-rows-[280px]">
            {/* Washing */}
            <div className="md:col-span-8 bg-white p-lg rounded-2xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant flex flex-col justify-between group overflow-hidden relative">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-primary">local_laundry_service</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-2">Premium Washing</h3>
                <p className="text-on-surface-variant max-w-sm">Deep cleaning using eco-friendly detergents that preserve color and fiber integrity.</p>
              </div>
              <img 
                className="absolute -right-20 bottom-0 w-1/2 h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none" 
                alt="Washing Machine Detail"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqZc8EDkh4DS1ArXarIyArpXgby-mkU7FrHDFva0nNPOPOLz1YZOnWMNoz6bwO5vCnNK0B0YMC0-WwCwJh_Aoh-EVYpTDXxle66zAkeDFlhs_8AsON_Ry2cJACjVWaIgpX125kUQ95mzfcLevcSuU1DRG827R--Kyr_zJIK2YVV1zC14ssOPQGZF095e5ZojcluCf7exRSXDL8ILWltCy1M6zI-2mMv84LoSNQIVNy0Kb-YIMVeIIVwlSvOir3-9XQfYGVijdcCi5d" 
              />
            </div>
            {/* Ironing */}
            <div className="md:col-span-4 bg-white p-lg rounded-2xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] border border-outline-variant flex flex-col items-center text-center justify-center gap-md">
              <div className="w-16 h-16 rounded-full bg-primary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined text-primary scale-150">iron</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary">Professional Ironing</h3>
              <p className="text-on-surface-variant">Crisp, crease-free results for your professional attire.</p>
            </div>
            {/* Dry Cleaning */}
            <div className="md:col-span-4 bg-primary text-on-primary p-lg rounded-2xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-white">dry_cleaning</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-white mb-2">Dry Cleaning</h3>
                <p className="text-primary-fixed/80">Gentle care for sensitive materials like wool, silk, and wedding dresses.</p>
              </div>
              <Link to="/book" className="text-on-primary font-bold flex items-center gap-2 group">
                Learn More <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
            {/* Folding */}
            <div className="md:col-span-8 bg-surface-container-low p-lg rounded-2xl border border-outline-variant flex items-center gap-lg">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
                  <span className="material-symbols-outlined text-primary">check_box</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-2">Wash & Fold</h3>
                <p className="text-on-surface-variant">Perfectly folded and bundled laundry ready to go straight into your closet.</p>
              </div>
              <div className="hidden sm:block w-1/3 h-full overflow-hidden rounded-xl">
                <img 
                  className="w-full h-full object-cover" 
                  alt="Neatly folded clothes" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg0Q9GHDRHU3eDaL2ldl86DbyedYgJJbHlbveuKkse3cNenazXOw-TWgjHP8_MidE-MmbAU_ul5cKNP3exJa9R2sXpDx5w_bhCJ8OP2M-Fzs7kDJbkJoeEkUZmRANtNAl7pKLTn7tNL3bZJmJKDGV_Lww8RS1Hwg2rL8FqerBiQafA_amx-Jz3W-hdM2Po4BqEXuX6PtIhVIruBrPb2qA6A0QY-VZ4OTgfbB5zJgqfJqevBd0SNkjfTqpV4MYL7JemNWVTc_CDfJYE" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-surface-container-lowest py-2xl">
          <div className="max-w-max-width mx-auto px-margin-desktop">
            <div className="text-center mb-2xl">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Seamless Process</h2>
              <p className="text-on-surface-variant">Four simple steps to a fresher wardrobe.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-xl relative">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-10 left-1/8 right-1/8 h-0.5 border-t-2 border-dashed border-outline-variant z-0"></div>
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center gap-md relative z-10 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-[32px] text-primary">event_note</span>
                </div>
                <h4 className="font-bold text-lg text-primary">Step 1: Book online</h4>
                <p className="text-on-surface-variant text-sm">Schedule a pickup through our portal in seconds.</p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center text-center gap-md relative z-10 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-[32px] text-primary">move_to_inbox</span>
                </div>
                <h4 className="font-bold text-lg text-primary">Step 2: Pickup from home</h4>
                <p className="text-on-surface-variant text-sm">Our agent arrives at your preferred time to collect.</p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center text-center gap-md relative z-10 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-[32px] text-primary">bubbles</span>
                </div>
                <h4 className="font-bold text-lg text-primary">Step 3: We clean</h4>
                <p className="text-on-surface-variant text-sm">Expert cleaners treat your clothes with premium care.</p>
              </div>
              {/* Step 4 */}
              <div className="flex flex-col items-center text-center gap-md relative z-10 group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center border border-outline-variant group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-[32px] text-primary">task_alt</span>
                </div>
                <h4 className="font-bold text-lg text-primary">Step 4: Delivered in 24h</h4>
                <p className="text-on-surface-variant text-sm">Fresh, clean clothes delivered back to your doorstep.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-2xl bg-background overflow-hidden">
          <div className="max-w-max-width mx-auto px-margin-desktop">
            <div className="mb-xl">
              <h2 className="font-headline-lg text-headline-lg text-primary">What our clients say</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              {/* Testimonial 1 */}
              <div className="bg-white p-lg rounded-2xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-[#FBBF24] mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="italic text-on-surface-variant mb-6">
                    "LaundryHub has literally changed my life. As a busy professional in Accra, I no longer worry about my weekly wash. The pickup is always on time!"
                  </p>
                </div>
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container">
                    <img 
                      className="w-full h-full object-cover" 
                      alt="Abena Mensah avatar" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD4_PCSxJbpmsbmg7CBp0dLaSmk-6UuaJjrIsIfam4A1zSdw51jQzIbCKx0sDmgIAEbupcRdpsrGtwtaKnb6yNMSii4NfobRmdSmtH0fpz7Fr0QXT9w_BaW0mr1v-eg64eBK_JU8CNJt4nFOptcRPY_UG7xkV1UZzBuifObaZnQ4bTiO6LAVsX5UBVOqM-NM-tysqLYokG4CfCw6ymPD8JMrW2EtM6kBSF0au9UKL1vAzQVIo1QKSYTwlJ2mUU_xrNhopWcS2gHhfM" 
                    />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary">Abena Mensah</h5>
                    <p className="text-xs text-on-surface-variant">Marketing Executive</p>
                  </div>
                </div>
              </div>
              {/* Testimonial 2 */}
              <div className="bg-white p-lg rounded-2xl shadow-[0px_4px_20px_rgba(30,58,138,0.05)] flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-[#FBBF24] mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="italic text-on-surface-variant mb-6">
                    "The ironing service is exceptional. My shirts have never looked this crisp. The tracking feature gives me peace of mind."
                  </p>
                </div>
                <div className="flex items-center gap-md">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container">
                    <img 
                      className="w-full h-full object-cover" 
                      alt="Kwame Boateng avatar" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxXNe5VX7OGmYs0wY-PghPLl35AUkdmjrnq9Fn1-SIqRQ-24cY8pOyp3rpJQno20bMD-h4HnSXppqlWiL0pbqEN4jWkiMra5NRJknx1wM9-kif7AzoNMco5MtlvxCN86urSwS8kwaPLN0c99G0LNfrr646vvJb0IR8JlyHZTJdVC6lgzVGAYtr9FK_jNI0fQmSqxBQcso2KPTbLqr_KuS2B12aWqIQH-GNaaY2B8yrwxtbaNA8CVovWcM1yvg9GG8FnZK0Dff7GOWQ" 
                    />
                  </div>
                  <div>
                    <h5 className="font-bold text-primary">Kwame Boateng</h5>
                    <p className="text-xs text-on-surface-variant">Banker</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-xl md:py-2xl max-w-3xl mx-auto px-margin-mobile md:px-margin-desktop">
          <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-xl">Frequently Asked Questions</h2>
          <div className="space-y-md">
            <details className="group bg-white rounded-xl border border-outline-variant overflow-hidden" open>
              <summary className="flex justify-between items-center p-md cursor-pointer list-none font-bold text-primary group-open:bg-surface-container-low transition-colors">
                How long does a standard wash take?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="p-md text-on-surface-variant border-t border-outline-variant">
                Our standard turnaround time is 24 hours. We also offer express 6-hour service for urgent orders placed before 10 AM.
              </div>
            </details>
            <details className="group bg-white rounded-xl border border-outline-variant overflow-hidden">
              <summary className="flex justify-between items-center p-md cursor-pointer list-none font-bold text-primary group-open:bg-surface-container-low transition-colors">
                What areas do you cover in Ghana?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="p-md text-on-surface-variant border-t border-outline-variant">
                We currently operate throughout Greater Accra and Kumasi. We are expanding to Takoradi and Tamale later this year.
              </div>
            </details>
            <details className="group bg-white rounded-xl border border-outline-variant overflow-hidden">
              <summary className="flex justify-between items-center p-md cursor-pointer list-none font-bold text-primary group-open:bg-surface-container-low transition-colors">
                How do I pay for the service?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
              </summary>
              <div className="p-md text-on-surface-variant border-t border-outline-variant">
                We accept Mobile Money (MTN, Telecel, AT), Debit/Credit Cards, and Cash on Delivery.
              </div>
            </details>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-xl md:py-2xl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2xl bg-white rounded-3xl overflow-hidden shadow-xl border border-outline-variant">
            <div className="p-xl bg-primary text-on-primary">
              <h2 className="font-headline-lg text-headline-lg mb-lg">Get in Touch</h2>
              <p className="mb-2xl text-primary-fixed/80">Have questions about our bulk pricing or corporate services? Our team is here to help.</p>
              <div className="space-y-lg">
                <div className="flex gap-md items-start">
                  <span className="material-symbols-outlined text-primary-fixed">location_on</span>
                  <div>
                    <h6 className="font-bold">Accra Office</h6>
                    <p className="text-sm opacity-80">15 Spintex Road, Accra, Ghana</p>
                  </div>
                </div>
                <div className="flex gap-md items-start">
                  <span className="material-symbols-outlined text-primary-fixed">phone_iphone</span>
                  <div>
                    <h6 className="font-bold">Phone Support</h6>
                    <p className="text-sm opacity-80">+233 24 000 0000</p>
                  </div>
                </div>
                <div className="flex gap-md items-start">
                  <span className="material-symbols-outlined text-primary-fixed">mail</span>
                  <div>
                    <h6 className="font-bold">Email Us</h6>
                    <p className="text-sm opacity-80">support@laundryhub.com.gh</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-xl">
              {formSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-md py-xl">
                  <div className="w-16 h-16 rounded-full bg-tertiary-fixed-dim/20 text-on-tertiary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-3xl font-bold">check_circle</span>
                  </div>
                  <h3 className="font-headline-md text-primary">Message Sent Successfully!</h3>
                  <p className="text-on-surface-variant max-w-xs">Thank you for reaching out. A LaundryHub representative will contact you shortly.</p>
                </div>
              ) : (
                <form className="space-y-md" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-md">
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">First Name</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                        placeholder="John" 
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="text-label-sm font-label-sm text-on-surface-variant">Last Name</label>
                      <input 
                        className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                        placeholder="Doe" 
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="text-label-sm font-label-sm text-on-surface-variant">Email Address</label>
                    <input 
                      className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                      placeholder="john@example.com" 
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="text-label-sm font-label-sm text-on-surface-variant">Service Interested In</label>
                    <select 
                      className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                    >
                      <option>General Laundry</option>
                      <option>Dry Cleaning</option>
                      <option>Corporate Contract</option>
                      <option>Express Delivery</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="text-label-sm font-label-sm text-on-surface-variant">Message</label>
                    <textarea 
                      className="w-full rounded-lg border-outline-variant focus:ring-primary focus:border-primary px-3 py-2 border" 
                      placeholder="How can we help you?" 
                      rows="4"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                  <button className="w-full bg-primary text-on-primary py-4 rounded-lg font-bold hover:scale-[0.98] transition-transform" type="submit">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-2xl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto flex flex-col md:flex-row justify-between gap-lg bg-surface-container-highest border-t border-outline-variant">
        <div className="flex flex-col gap-md max-w-xs">
          <div className="flex items-center gap-sm">
            <LaundryHubLogo size={24} />
            <span className="text-headline-sm font-headline-sm font-bold text-primary">LaundryHub</span>
          </div>
          <p className="text-body-md text-on-surface-variant">
            Professional garment care across Ghana. Freshness delivered to your doorstep.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-xl">
          <div className="flex flex-col gap-sm">
            <p className="font-label-md font-bold text-on-surface">Services</p>
            <Link to="/book" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Premium Wash</Link>
            <Link to="/book" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Dry Cleaning</Link>
            <Link to="/book" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Ironing Only</Link>
          </div>
          <div className="flex flex-col gap-sm">
            <p className="font-label-md font-bold text-on-surface">Customer Portal</p>
            <Link to="/dashboard" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Active Orders</Link>
            <Link to="/track" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Track Order</Link>
            <Link to="/book" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Schedule Pickup</Link>
          </div>
          <div className="flex flex-col gap-sm col-span-2 md:col-span-1">
            <p className="font-label-md font-bold text-on-surface">Company</p>
            <a href="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">About Us</a>
            <a href="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Ghana Locations</a>
            <Link to="/admin" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">Lead Admin Console</Link>
          </div>
        </div>
        <div className="flex flex-col md:items-end justify-between">
          <div className="flex gap-md">
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">social_leaderboard</span>
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">camera</span>
          </div>
          <p className="text-label-sm text-on-surface-variant mt-xl">© 2024 LaundryHub Ghana. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
