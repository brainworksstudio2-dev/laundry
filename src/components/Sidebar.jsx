import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import LaundryHubLogo from './Logo';

const Sidebar = ({ isOpen, onClose }) => {
  const activeClass = "flex items-center gap-md bg-secondary-container text-on-secondary-container rounded-lg px-md py-sm font-bold opacity-90 scale-[0.98]";
  const inactiveClass = "flex items-center gap-md text-on-surface-variant px-md py-sm hover:bg-surface-container-high transition-colors rounded-lg";

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/40 z-40 backdrop-blur-xs transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed left-0 top-0 h-screen py-md px-sm border-r bg-surface border-outline-variant w-56 z-50 flex flex-col
        transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="mb-xl px-md flex justify-between items-center">
          <div>
            <Link to="/" className="flex items-center gap-sm text-headline-sm font-headline-sm font-bold text-primary" onClick={handleLinkClick}>
              <LaundryHubLogo size={28} />
              <span>LaundryHub</span>
            </Link>
            <p className="text-label-sm text-on-surface-variant opacity-70">Customer Portal</p>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-sm text-on-surface-variant hover:bg-surface-container rounded-full transition-colors flex items-center justify-center"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex flex-col gap-sm flex-grow">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Overview</span>
          </NavLink>

          <NavLink 
            to="/book" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">local_laundry_service</span>
            <span className="font-label-md text-label-md">Book Service</span>
          </NavLink>

          <NavLink 
            to="/track" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">route</span>
            <span className="font-label-md text-label-md">Track Order</span>
          </NavLink>

          <NavLink 
            to="/admin" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">monitoring</span>
            <span className="font-label-md text-label-md">Ops Console</span>
          </NavLink>

          <a 
            href="/"
            className="flex items-center gap-md text-on-surface-variant px-md py-sm hover:bg-surface-container-high transition-colors rounded-lg mt-auto"
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">home</span>
            <span className="font-label-md text-label-md">Back to Website</span>
          </a>
        </nav>

        <div className="mt-8 px-md py-md bg-surface-container-low rounded-xl flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-bold">
            KA
          </div>
          <div>
            <p className="font-label-md text-label-md font-bold leading-tight">Kofi Arhin</p>
            <p className="text-xs text-on-surface-variant">Silver Member</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
