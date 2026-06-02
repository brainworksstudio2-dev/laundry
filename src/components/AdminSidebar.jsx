import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import LaundryHubLogo from './Logo';

const AdminSidebar = ({ isOpen, onClose }) => {
  const activeClass = "flex items-center gap-md bg-primary text-on-primary rounded-lg px-md py-sm font-bold shadow-sm scale-95 duration-150";
  const inactiveClass = "flex items-center gap-md text-on-surface-variant px-md py-sm hover:text-primary transition-colors hover:bg-primary-fixed rounded-lg";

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

      {/* Admin Sidebar Navigation */}
      <aside className={`
        fixed left-0 top-0 h-screen py-md px-sm border-r bg-surface shadow-[0px_4px_20px_rgba(30,58,138,0.05)] w-56 z-50 flex flex-col
        transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="mb-xl px-md flex justify-between items-center">
          <div>
            <Link to="/" className="flex items-center gap-sm text-headline-sm font-headline-sm font-bold text-primary" onClick={handleLinkClick}>
              <LaundryHubLogo size={28} />
              <span>Admin Console</span>
            </Link>
            <p className="text-label-sm text-on-surface-variant">LaundryHub Operations</p>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-sm text-on-surface-variant hover:bg-surface-container rounded-full transition-colors flex items-center justify-center"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          <NavLink 
            to="/admin" 
            className={({ isActive }) => isActive ? activeClass : inactiveClass}
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">monitoring</span>
            <span className="font-label-md text-label-md">Analytics & Orders</span>
          </NavLink>

          <Link 
            to="/dashboard" 
            className="flex items-center gap-md text-on-surface-variant px-md py-sm hover:text-primary transition-colors hover:bg-primary-fixed rounded-lg"
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">person</span>
            <span className="font-label-md text-label-md">Customer Portal</span>
          </Link>

          <a 
            href="/"
            className="flex items-center gap-md text-on-surface-variant px-md py-sm hover:text-primary transition-colors hover:bg-primary-fixed rounded-lg"
            onClick={handleLinkClick}
          >
            <span className="material-symbols-outlined">home</span>
            <span className="font-label-md text-label-md">Back to Website</span>
          </a>
        </nav>

        <div className="mt-auto p-md glass-card rounded-xl flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
            <img 
              alt="Admin Avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbCI2g2wW-Wsg9hDp8wnjbK8Id3PpxFiCxUePvUEPeRaXFUkCx5D0s9eVrgSMtnyN5FDTYiTkJupBT1TzeI26iJtw_rfDDmcrTGGap2D8GFNy09MVXYrLwqT_4md0Mh0XmBZhRPX5BraOHEl0uhcCn1LlFuSTr732MfdPDYXrm1Y5dOkqkwIgsVslGhCc_zHhLpSeOuv6SZoKL9pUbHSapuG_AzVGmJjWoXtAowqXfeJnqsUIW-SQNn9uDh01Xo6RsU02emO5B-Efk" 
            />
          </div>
          <div>
            <p className="font-label-md text-label-md font-bold text-on-surface leading-tight">Kwame Mensah</p>
            <p className="font-label-sm text-label-sm text-on-surface-variant">Lead Administrator</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
