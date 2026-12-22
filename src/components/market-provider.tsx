"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { products, type Product } from "@/data/products";

export type CartLine = { product: Product; quantity: number };

type MarketContextValue = {
  cart: CartLine[];
  itemCount: number;
  subtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  changeQuantity: (productId: string, amount: number) => void;
  toast: string;
};

const MarketContext = createContext<MarketContextValue | null>(null);
const CART_KEY = "morrow-market-cart";

export function money(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
        setCart(
          parsed
            .map((line) => ({
              product: products.find((product) => product.id === line.id),
              quantity: Number.isFinite(line.quantity) ? Math.max(0, Math.floor(line.quantity)) : 0,
            }))
            .filter((line): line is CartLine => Boolean(line.product) && line.quantity > 0),
        );
      }
    } catch {
      window.localStorage.removeItem(CART_KEY);
    } finally {
      setCartReady(true);
    }
  }, []);

  useEffect(() => {
    if (!cartReady) return;
    window.localStorage.setItem(
      CART_KEY,
      JSON.stringify(cart.map((line) => ({ id: line.product.id, quantity: line.quantity }))),
    );
  }, [cart, cartReady]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const addToCart = useCallback((product: Product) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...current, { product, quantity: 1 }];
    });
    setToast(`${product.name} added to your bag`);
  }, []);

  const changeQuantity = useCallback((productId: string, amount: number) => {
    setCart((current) =>
      current
        .map((line) => line.product.id === productId ? { ...line, quantity: line.quantity + amount } : line)
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  const value = useMemo(
    () => ({ cart, itemCount, subtotal, cartOpen, setCartOpen, addToCart, changeQuantity, toast }),
    [cart, itemCount, subtotal, cartOpen, addToCart, changeQuantity, toast],
  );

  return (
    <MarketContext.Provider value={value}>
      {children}
      <CartDrawer />
      {toast && <div className="toast" role="status"><Check size={16} />{toast}</div>}
    </MarketContext.Provider>
  );
}

export function useMarket() {
  const context = useContext(MarketContext);
  if (!context) throw new Error("useMarket must be used within MarketProvider");
  return context;
}

function CartDrawer() {
  const { cart, subtotal, itemCount, cartOpen, setCartOpen, changeQuantity } = useMarket();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const deliveryFee = subtotal === 0 || subtotal >= 799 ? 0 : 39;

  useEffect(() => {
    if (!cartOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!cartOpen && !checkoutOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCheckoutOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, checkoutOpen, setCartOpen]);

  const submitCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCheckoutDone(true);
  };

  const closeCheckout = () => {
    setCheckoutOpen(false);
    setCheckoutDone(false);
    setCartOpen(false);
  };

  return (
    <>
      {cartOpen && (
        <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="drawer-header">
              <div><div className="eyebrow"><span /> YOUR LITTLE HAUL</div><h2 id="cart-title">Your bag <span>({itemCount})</span></h2></div>
              <button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X /></button>
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-bag-icon"><ShoppingBag size={27} /></div>
                <h3>Your bag is taking a breather.</h3>
                <p>Choose a few good things to bring home.</p>
                <button className="button button-dark" onClick={() => setCartOpen(false)}>Keep browsing <ArrowRight size={16} /></button>
              </div>
            ) : (
              <>
                <div className="delivery-progress">
                  <div className="progress-copy">{subtotal >= 799 ? "Lovely — you've unlocked free demo delivery." : `Add ${money(799 - subtotal)} more for free demo delivery.`}</div>
                  <div className="progress-track"><span style={{ width: `${Math.min(100, subtotal / 799 * 100)}%` }} /></div>
                </div>
                <div className="cart-lines">
                  {cart.map((line) => (
                    <div className="cart-line" key={line.product.id}>
                      <img src={line.product.image} alt={line.product.name} />
                      <div className="cart-line-info"><strong>{line.product.name}</strong><small>{line.product.unit}</small><b>{money(line.product.price * line.quantity)}</b></div>
                      <div className="quantity-control">
                        <button onClick={() => changeQuantity(line.product.id, -1)} aria-label={`Remove one ${line.product.name}`}><Minus size={13} /></button>
                        <span>{line.quantity}</span>
                        <button onClick={() => changeQuantity(line.product.id, 1)} aria-label={`Add one ${line.product.name}`}><Plus size={13} /></button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  <div><span>Demo delivery</span><strong>{deliveryFee === 0 ? "Free" : money(deliveryFee)}</strong></div>
                  <div className="cart-total"><span>Estimated total</span><strong>{money(subtotal + deliveryFee)}</strong></div>
                  <button className="button button-dark checkout-button" onClick={() => { setCheckoutOpen(true); setCheckoutDone(false); }}>Continue to demo checkout <ArrowRight size={17} /></button>
                  <p>Demonstration only — no order or payment will be processed.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {checkoutOpen && (
        <div className="modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
          <div className="standard-modal checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <button className="close-button modal-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><X /></button>
            {checkoutDone ? (
              <div className="checkout-success">
                <div className="success-mark"><Check /></div>
                <div className="eyebrow"><span /> DEMO COMPLETE</div>
                <h2 id="checkout-title">That was <em>lovely.</em></h2>
                <p>Your demo checkout is complete. No real order was placed and no payment was collected.</p>
                <button className="button button-dark" onClick={closeCheckout}>Back to the market <ArrowRight size={17} /></button>
              </div>
            ) : (
              <>
                <div className="eyebrow"><span /> ALMOST HOME</div>
                <h2 id="checkout-title">A few details, <em>please.</em></h2>
                <p>This is a portfolio checkout preview. It will not process a real order or payment.</p>
                <form className="modal-form" onSubmit={submitCheckout}>
                  <label htmlFor="customer-name">Your name</label>
                  <input id="customer-name" required value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Name" />
                  <label htmlFor="customer-phone">Mobile number</label>
                  <input id="customer-phone" required value={customerPhone} onChange={(event) => setCustomerPhone(event.target.value)} inputMode="tel" pattern="[0-9+() -]{8,18}" placeholder="Phone number" />
                  <label htmlFor="customer-address">Delivery address</label>
                  <textarea id="customer-address" required minLength={10} value={customerAddress} onChange={(event) => setCustomerAddress(event.target.value)} placeholder="House, street, area and PIN code" rows={3} />
                  <div className="checkout-preview-total"><span>Demo total</span><strong>{money(subtotal + deliveryFee)}</strong></div>
                  <button className="button button-dark" type="submit">Place demo order <ArrowRight size={17} /></button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
