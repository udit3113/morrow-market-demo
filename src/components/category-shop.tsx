"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import { categories, products, type Category } from "@/data/products";
import { money, useMarket } from "@/components/market-provider";

function CategoryProductCard({ product }: { product: (typeof products)[number] }) {
  const { addToCart, cart, changeQuantity } = useMarket();
  const quantity = cart.find((line) => line.product.id === product.id)?.quantity ?? 0;

  return (
    <article className="category-product-card">
      <div className="category-product-photo" style={{ backgroundColor: product.tone }}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="category-product-tag">{product.tag}</span>}
        {quantity > 0 ? (
          <div className="product-quantity-control" role="group" aria-label={`${quantity} ${product.name} in bag`}>
            <button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}><Minus size={14} /></button>
            <span>{quantity}</span>
            <button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}><Plus size={14} /></button>
          </div>
        ) : (
          <button type="button" className="category-add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to your bag`} title={`Add ${product.name} to your bag`}><Plus size={15} /><span className="sr-only">Add to bag</span></button>
        )}
      </div>
      <div className="category-product-info">
        <div><h2>{product.name}</h2><p>{product.detail}</p></div>
        <div className="category-product-price"><strong>{money(product.price)}</strong><span>{product.unit}</span></div>
      </div>
    </article>
  );
}

export function CategoryShop({ category }: { category: Category }) {
  const [searchTerm, setSearchTerm] = useState("");
  const currentProducts = useMemo(
    () => products.filter((product) => product.category === category.label),
    [category.label],
  );
  const visibleProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return currentProducts;
    return currentProducts.filter((product) => `${product.name} ${product.detail} ${product.unit}`.toLowerCase().includes(query));
  }, [currentProducts, searchTerm]);

  return (
    <main className="category-page">
      <section className="category-page-hero">
        <div className="category-page-copy">
          <Link href="/#categories" className="back-to-categories"><ArrowLeft size={15} /> All categories</Link>
          <div className="eyebrow"><span /> {category.eyebrow}</div>
          <h1>{category.headline.split("\n").map((line, index) => <span key={line}>{index === 1 ? <em>{line}</em> : line}{index === 0 && <br />}</span>)}</h1>
          <p>{category.description}</p>
          <div className="category-page-meta"><span>{category.count}</span><span className="meta-divider" /><span>Thoughtfully selected for the everyday</span></div>
        </div>
        <div className="category-page-image"><img src={category.image} alt={`Fresh ${category.label.toLowerCase()} at Morrow Market`} /></div>
      </section>

      <section className="category-listing section-shell" aria-labelledby="category-products-heading">
        <div className="category-listing-top">
          <div>
            <div className="eyebrow"><span /> THE MORROW SELECTION</div>
            <h2 id="category-products-heading">The good <em>picks.</em></h2>
            <p className="category-listing-description">A thoughtful little selection. Find what you need, then add it to your bag.</p>
          </div>
          <div className="category-shortcuts" aria-label="Browse another category">
            {categories.map((item) => (
              <Link key={item.slug} href={`/shop/${item.slug}`} className={item.slug === category.slug ? "active" : ""}>{item.label}</Link>
            ))}
          </div>
        </div>

        <div className="category-search-row">
          <label className="category-search" htmlFor="category-search-input">
            <Search size={18} />
            <input id="category-search-input" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder={`Search ${category.label.toLowerCase()}…`} />
            {searchTerm && <button type="button" aria-label="Clear search" onClick={() => setSearchTerm("")}><X size={16} /></button>}
          </label>
          <span className="category-result-count">{visibleProducts.length} {visibleProducts.length === 1 ? "item" : "items"}</span>
        </div>

        {visibleProducts.length ? (
          <div className="category-product-grid">
            {visibleProducts.map((product) => <CategoryProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="category-empty-state">
            <Search size={25} />
            <h3>No matches in this selection.</h3>
            <p>Try a different word or clear your search.</p>
            <button className="button button-dark" onClick={() => setSearchTerm("")}>Clear search <X size={15} /></button>
          </div>
        )}

        <div className="category-page-bottom"><ShoppingBag size={16} /><span>Good choices, at your own pace.</span><Link href="/#categories">Explore another category <ArrowUpRight size={15} /></Link></div>
      </section>
    </main>
  );
}
