import React, { useState } from 'react';
import './Navigation.css';
export default function Navigation({name, onDownload}) {
  const [open, setOpen] = useState(false);
  return <nav className="portfolio-nav wrap" aria-label="Main navigation">
    <a href="#home" className="brand"><span>TF</span><span>{name}</span></a>
    <button type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="portfolio-menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
    <div id="portfolio-menu" className={`nav-links ${open ? 'is-open' : ''}`}>
      <a href="#work" onClick={() => setOpen(false)}>Work</a>
      <a href="#profile" onClick={() => setOpen(false)}>About</a>
      <a href="#contactDetails" onClick={() => setOpen(false)}>Contact</a>
      <button type="button" className="portfolio-button" onClick={() => {onDownload(); setOpen(false);}}>↓ Download CV</button>
    </div>
  </nav>;
}
