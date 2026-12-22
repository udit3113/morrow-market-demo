import Link from "next/link";
import { ArrowUpRight, Heart, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { categories } from "@/data/products";

const marketFilm = "https://www.pexels.com/video/fresh-produce-display-in-modern-grocery-store-31858797/";

export default function Home() {
  return (
    <main id="top">
      <section className="hero-section morrow-hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> A MORE THOUGHTFUL GROCERY SHOP</div>
          <h1>Good food.<br /><em>Good days.</em></h1>
          <p className="hero-description">The everyday things, chosen a little better. Fresh produce, lovely essentials and the small details that make a good shop feel great.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="#categories">
              Explore the market <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-proof"><span><Leaf size={15} /> Thoughtfully selected</span><span><Truck size={16} /> Delivered with care</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-main"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=90&auto=format&fit=crop" alt="A colourful display of fresh market produce" /></div>
          <div className="hero-photo-small"><img src="https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=700&q=85&auto=format&fit=crop" alt="Fresh fruit and ingredients ready for the kitchen" /></div>
          <div className="hero-note"><span>THE MORROW EDIT</span><strong>Fresh looks<br />good on you.</strong></div>
          <div className="hero-stamp"><Sparkles size={17} /><span>GOOD<br />THINGS<br />INSIDE</span></div>
        </div>
      </section>

      <div className="ticker" aria-label="Morrow Market values"><div className="ticker-track"><span>THE GOOD STUFF, EVERY DAY</span><i>✳</i><span>FRESH FROM TRUSTED SOURCES</span><i>✳</i><span>LESS FUSS, MORE FLAVOUR</span><i>✳</i><span>THE GOOD STUFF, EVERY DAY</span><i>✳</i><span>FRESH FROM TRUSTED SOURCES</span></div></div>

      <section className="category-section section-shell" id="categories" aria-labelledby="category-heading">
        <div className="section-heading compact-heading"><div><div className="eyebrow"><span /> AROUND THE MARKET</div><h2 id="category-heading">Choose your<br /><em>good things.</em></h2></div><p>Three little corners of the market. Choose one to explore the full selection.</p></div>
        <div className="category-grid category-grid-three">
          {categories.map((category, index) => (
            <Link key={category.slug} href={`/shop/${category.slug}`} className={`category-card category-card-${index + 1}`}>
              <img src={category.image} alt={`Browse ${category.label.toLowerCase()}`} loading="lazy" /><span className="category-shade" />
              <span className="category-card-copy"><small>{category.count} · THE DAILY SELECTION</small><strong>{category.label}</strong><span className="category-card-cta">Explore selection <ArrowUpRight size={16} /></span></span>
            </Link>
          ))}
        </div>
        <p className="category-note"><span>✳</span> Browse by category. Search and product details live inside each selection.</p>
      </section>

      <section className="standards-intro section-shell" id="difference" aria-labelledby="difference-heading">
        <div className="standards-heading">
          <div className="eyebrow"><span /> WHAT MAKES US DIFFERENT</div>
          <h2 id="difference-heading">Good groceries.<br /><em>No guesswork.</em></h2>
          <p>What makes Morrow different is the care behind the everyday. We believe a good grocery shop should feel considered from the first pick to the moment it reaches your kitchen.</p>
        </div>
        <div className="standards-grid">
          <article className="standard-card"><span className="standard-index">01</span><div className="standard-icon"><Sparkles size={21} /></div><h3>Clean by nature.</h3><p>A tidy, thoughtful market experience, with care for how everyday essentials are presented, packed and handled.</p><span className="standard-rule" /></article>
          <article className="standard-card"><span className="standard-index">02</span><div className="standard-icon"><ShieldCheck size={21} /></div><h3>Quality comes first.</h3><p>We look for good-looking produce, sound packaging and the little signs of quality that make choosing easier.</p><span className="standard-rule" /></article>
          <article className="standard-card"><span className="standard-index">03</span><div className="standard-icon"><Heart size={21} /></div><h3>Handled with care.</h3><p>From careful selection to a considered doorstep hand-off, every part of the experience should feel looked after.</p><span className="standard-rule" /></article>
        </div>
      </section>

      <section className="market-film-section" id="our-standard" aria-labelledby="our-standard-heading">
        <div className="market-film-copy">
          <div className="eyebrow eyebrow-light"><span /> OUR STANDARD</div>
          <h2 id="our-standard-heading">Freshness is<br /><em>in the details.</em></h2>
          <p>A little look at the kind of market experience Morrow believes in: fresh displays, clean presentation and thoughtful choices.</p>
          <a className="button button-light" href={marketFilm} target="_blank" rel="noreferrer">Watch market footage <ArrowUpRight size={17} /></a>
          <a className="film-credit" href={marketFilm} target="_blank" rel="noreferrer">Sample stock footage by Sarah O’Shea via Pexels. This is not footage of an operating Morrow store. <span>View source ↗</span></a>
        </div>
        <a className="market-film-poster" href={marketFilm} target="_blank" rel="noreferrer" aria-label="Watch sample fresh produce display footage on Pexels">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=88&auto=format&fit=crop" alt="Fresh produce display in a modern market" loading="lazy" />
          <span className="film-play"><ArrowUpRight size={25} /></span>
          <span className="film-poster-caption"><span>MARKET MOMENT · 00:04</span><strong>See freshness in motion</strong></span>
        </a>
      </section>

      <section className="journal-section section-shell" id="journal-preview">
        <div className="section-heading journal-heading"><div><div className="eyebrow"><span /> A NOTE FROM MORROW</div><h2>Little notes for<br /><em>better everyday.</em></h2></div><div className="journal-intro-side"><p>Simple ideas for making the most of what's in season, keeping a thoughtful kitchen and enjoying the everyday.</p><Link className="text-link" href="/journal">Read the journal <ArrowUpRight size={15} /></Link></div></div>
        <div className="journal-grid">
          <Link className="journal-card journal-large" href="/journal#weekday-lunches" aria-label="Read: A little planning. A lot more good lunches."><div className="journal-image"><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=85&auto=format&fit=crop" alt="A colourful nourishing salad on a table" loading="lazy" /><span>THE EVERYDAY TABLE</span></div><div className="journal-meta"><span>01 / MAKE IT SIMPLE</span><span>01</span></div><h3>A little planning. A lot more good lunches.</h3><p>Three easy ways to make weekday eating feel a little less like a task.</p><span className="journal-read-link">Read the note <ArrowUpRight size={14} /></span></Link>
          <Link className="journal-card" href="/journal#seasonal-eating" aria-label="Read: Why the best things have their season."><div className="journal-image"><img src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=900&q=85&auto=format&fit=crop" alt="Fresh ingredients prepared for a meal" loading="lazy" /><span>SEASONAL NOTES</span></div><div className="journal-meta"><span>02 / EAT WITH THE SEASON</span><span>02</span></div><h3>Why the best things have their season.</h3><p>A reminder to follow the flavour, not the calendar.</p><span className="journal-read-link">Read the note <ArrowUpRight size={14} /></span></Link>
          <Link className="journal-card" href="/journal#thoughtful-kitchen" aria-label="Read: Small choices that make a good kitchen."><div className="journal-image"><img src="https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&q=85&auto=format&fit=crop" alt="Fresh fruit arranged on a kitchen table" loading="lazy" /><span>GOOD TO KNOW</span></div><div className="journal-meta"><span>03 / KEEP IT THOUGHTFUL</span><span>03</span></div><h3>Small choices that make a good kitchen.</h3><p>Simple staples, less waste and a little more care.</p><span className="journal-read-link">Read the note <ArrowUpRight size={14} /></span></Link>
        </div>
      </section>

      <section className="morrow-closing section-shell">
        <div><div className="eyebrow"><span /> A GOOD PLACE TO BEGIN</div><h2>Make room for<br /><em>the good stuff.</em></h2><p>Choose a category, find a few favourites and make the everyday feel a little better.</p></div>
        <Link className="button button-dark" href="#categories">Explore the market <ArrowUpRight size={17} /></Link>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand-block"><a className="brand" href="/" aria-label="Morrow Market home"><span className="brand-symbol"><span /><span /><span /></span><span className="brand-word">morrow<span>market</span></span></a><p>Good food. Good days.<br />A more thoughtful kind of grocery shop.</p></div><div className="footer-column"><small>THE MARKET</small><Link href="/shop/fruits">Fruits</Link><Link href="/shop/vegetables">Vegetables</Link><Link href="/shop/dairy">Dairy</Link></div><div className="footer-column"><small>THE MORROW WAY</small><Link href="/#difference">What makes us different</Link><Link href="/#our-standard">Our standard</Link><Link href="/#top">Back to top</Link></div><div className="footer-note"><span>✳</span><p>Take the good<br />with you.</p><small>FICTIONAL PORTFOLIO BRAND · MADE WITH CARE</small></div></div>
        <div className="footer-bottom"><span>© 2026 MORROW MARKET. A TECHDYNAMITE CONCEPT PROJECT.</span><span>FRESH THINKING, EVERY DAY.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
