import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center glass-light"
      style={{ backdropFilter: 'blur(14px)' }}
    >
      <span className="text-white font-serif text-2xl font-bold tracking-wide">
        💜 Proposal
      </span>
      <div className="hidden md:flex gap-8 text-white/80 font-medium">
        <Link to="/" className="hover:text-white transition">Home</Link>
        <Link to="/proposal" className="hover:text-white transition">Proposal</Link>
        <Link to="/celebration" className="hover:text-white transition">Celebration</Link>
      </div>
      <button className="md:hidden text-white text-2xl" onClick={() => setOpen(!open)}>
        ☰
      </button>
      {open && (
        <div className="absolute top-16 right-4 glass rounded-3xl p-6 flex flex-col gap-4 text-white/90 w-48">
          <Link to="/" onClick={() => setOpen(false)} className="hover:text-white">Home</Link>
          <Link to="/proposal" onClick={() => setOpen(false)} className="hover:text-white">Proposal</Link>
          <Link to="/celebration" onClick={() => setOpen(false)} className="hover:text-white">Celebration</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;