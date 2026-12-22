"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ChevronDown, MapPin, Menu, ShoppingBag, X } from "lucide-react";
import { useMarket } from "@/components/market-provider";

function BrandMark() {
  return (
    <Link className="brand" href="/" aria-label="Morrow Market home">
      <span className="brand-symbol" aria-hidden="true"><span /><span /><span /></span>
      <span className="brand-word">morrow<span>market</span></span>
    </Link>
  );
}

export function SiteHeader() {
  const { itemCount, setCartOpen } = useMarket();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [postcode, setPostcode] = useState("452001");
  const [deliveryLabel, setDeliveryLabel] = useState("Indore, MP");
  const [locationMessage, setLocationMessage] = useState("");

  const submitLocation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(postcode)) {
      setLocationMessage("Enter a valid 6-digit PIN code.");
      return;
    }
    setDeliveryLabel(`PIN ${postcode}`);
    setLocationMessage("Saved for this storefront demo. Availability is not verified.");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!locationOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locationOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setLocationOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 760) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <div className="announcement"><span className="announcement-dot" /> GOOD THINGS, BROUGHT TO YOUR DOOR <span className="announcement-divider">✳</span> A MORE THOUGHTFUL GROCERY SHOP</div>
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav
            id="main-navigation"
            className={`main-nav ${mobileMenuOpen ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            <Link href="/#categories" onClick={closeMenu}>Shop categories</Link>
            <Link href="/#difference" onClick={closeMenu}>What makes us different</Link>
            <Link href="/#our-standard" onClick={closeMenu}>Our standard</Link>
          </nav>
          <div className="header-actions">
            <button className="delivery-button" onClick={() => { setLocationOpen(true); setLocationMessage(""); }} aria-label="Choose delivery PIN code">
              <MapPin size={16} /><span><small>DELIVERY AREA</small>{deliveryLabel}</span><ChevronDown size={14} />
            </button>
            <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${itemCount} items`}>
              <ShoppingBag size={18} /><span className="bag-label">Bag</span><span className="bag-count">{itemCount}</span>
            </button>
            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              aria-controls="main-navigation"
              type="button"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {locationOpen && (
        <div className="modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setLocationOpen(false); }}>
          <div className="standard-modal" role="dialog" aria-modal="true" aria-labelledby="location-title">
            <button className="close-button modal-close" onClick={() => setLocationOpen(false)} aria-label="Close"><X /></button>
            <div className="modal-icon"><MapPin /></div>
            <div className="eyebrow"><span /> YOUR NEIGHBOURHOOD</div>
            <h2 id="location-title">Good things, <em>near you.</em></h2>
            <p>Enter a PIN code to personalise this storefront demo. Delivery availability is not verified.</p>
            <form className="modal-form" onSubmit={submitLocation}>
              <label htmlFor="delivery-postcode">6-digit PIN code</label>
              <input id="delivery-postcode" value={postcode} onChange={(event) => setPostcode(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required />
              <button className="button button-dark" type="submit">Save location <ChevronDown size={16} /></button>
              {locationMessage && <p className="form-message" role="status">{locationMessage}</p>}
              {locationMessage.startsWith("Saved") && <button className="text-link" type="button" onClick={() => setLocationOpen(false)}>Done</button>}
            </form>
          </div>
        </div>
      )}
    </>
  );
}
