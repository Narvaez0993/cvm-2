'use client';

import { useCallback, useEffect, useState } from 'react';
import type { NavLink } from '../../domain/entities/NavLink';
import {
  type ClinicContact,
  telLink,
  whatsappLink,
} from '../../domain/value-objects/ClinicContact';

interface NavProps {
  navLinks: readonly NavLink[];
  contact: ClinicContact;
}

export function Nav({ navLinks, contact }: NavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const open = useCallback(() => setIsOpen(true), []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape' && isOpen) close();
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('menu-open');
    };
  }, [isOpen, close]);

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top" aria-label="CVM">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marca/logo-cvm.png" alt="CVM" />
            <div className="brand-text">
              Clínica Veterinaria
              <br />
              <em>de Medellín</em>
              <small>Laureles · Medellín</small>
            </div>
          </a>
          <nav>
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-actions">
            <a className="btn btn-primary" href="#contacto">
              Agendar cita
            </a>
            <button
              className="menu-toggle"
              type="button"
              onClick={open}
              aria-label="Menú"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={isOpen ? 'mobile-menu open' : 'mobile-menu'}
        aria-hidden={!isOpen}
      >
        <div className="mm-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/marca/logo-cvm.png" alt="CVM" />
          <button className="mm-close" type="button" onClick={close} aria-label="Cerrar">
            ✕
          </button>
        </div>

        <div className="mm-cta">
          <a className="mm-cta-primary" href="#contacto" onClick={close}>
            <span className="lbl">Agendar cita</span>
            <span>→</span>
          </a>
          <a className="mm-cta-urg" href={telLink(contact.direct)} onClick={close}>
            <span
              className="urg-pulse"
              style={{
                background: 'var(--ink)',
                width: 10,
                height: 10,
                borderRadius: '50%',
                flexShrink: 0,
                position: 'relative',
              }}
            />
            <span>
              <span className="l">Urgencias · 24/7</span>
              <span className="num">{contact.direct}</span>
            </span>
          </a>
        </div>

        <nav className="mm-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              <span className="mm-n">{link.number}</span>
              <span>{link.label}</span>
              <span>→</span>
            </a>
          ))}
        </nav>

        <div className="mm-foot">
          <span>
            WhatsApp · <a href={whatsappLink(contact)}>{contact.whatsapp}</a>
          </span>
          <span>
            PBX · <a href={telLink(contact.pbx)}>{contact.pbx}</a>
          </span>
          <span>{contact.instagramHandle}</span>
        </div>
      </div>
    </>
  );
}
