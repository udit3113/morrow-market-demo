import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "The Journal | Morrow Market",
  description: "Small, practical notes for a more thoughtful everyday kitchen — from seasonal produce to simple meal planning.",
};

const stories = [
  {
    id: "weekday-lunches",
    number: "01",
    category: "THE EVERYDAY TABLE",
    title: "A little planning. A lot more good lunches.",
    intro: "A good lunch does not need a complicated plan. A few thoughtful ingredients, ready when you are, can make the middle of the day feel easier.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1500&q=88&auto=format&fit=crop",
    alt: "A colourful, nourishing lunch bowl with fresh ingredients",
    paragraphs: [
      "Start with one useful base. Cook a little rice, roast a tray of vegetables or wash a handful of greens when you have a quiet moment. Those small preparations become the beginning of several different meals.",
      "Keep one fresh element in reach: citrus, herbs, cucumber or a ripe tomato. It adds brightness without asking for much time. A simple dressing of olive oil, lemon and a pinch of salt can bring the whole plate together.",
      "And leave room for leftovers. A good lunch is often a clever second act for something you already made the night before."
    ],
    tips: ["Prepare one base, not a whole week's menu.", "Wash and dry greens before storing them.", "Keep a bright dressing or fresh herb ready to finish the plate."],
  },
  {
    id: "seasonal-eating",
    number: "02",
    category: "SEASONAL NOTES",
    title: "Why the best things have their season.",
    intro: "Eating with the season is less about rules and more about noticing what looks, smells and tastes especially good right now.",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1400&q=88&auto=format&fit=crop",
    alt: "Fresh seasonal ingredients arranged for home cooking",
    paragraphs: [
      "Seasonal produce gives everyday cooking a natural rhythm. Some weeks call for crisp greens and citrus; others are made for roots, warming soups and slow afternoons in the kitchen.",
      "A simple way to begin is to choose one ingredient that looks especially lovely at the market, then build a meal around it. Keep the preparation uncomplicated so its natural flavour has room to shine.",
      "There is no need to follow a perfect calendar. Availability changes by place and weather. Let the market in front of you be the guide."
    ],
    tips: ["Choose produce that looks fresh and feels right for the dish.", "Try one unfamiliar seasonal ingredient at a time.", "Keep recipes flexible and let what is available lead."],
  },
  {
    id: "thoughtful-kitchen",
    number: "03",
    category: "GOOD TO KNOW",
    title: "Small choices that make a good kitchen.",
    intro: "A thoughtful kitchen is not necessarily a bigger one. It is a place where the useful things are easy to find, easy to enjoy and less likely to go to waste.",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=1400&q=88&auto=format&fit=crop",
    alt: "Fresh fruit arranged on a bright kitchen table",
    paragraphs: [
      "Give everyday staples a clear place. Keep the ingredients you use most often visible and group items that belong together. A little order makes cooking feel less like searching and more like getting started.",
      "Store produce according to what it needs. Some items prefer the fridge; others keep better at room temperature. Check what you already have before shopping, and bring older ingredients forward so they are used first.",
      "Most of all, buy with a plan that can bend. A shorter, more considered list often serves a household better than a trolley full of good intentions."
    ],
    tips: ["Keep a small 'use first' area in the fridge.", "Check your pantry before writing a shopping list.", "Choose quantities that suit your week, not an ideal week."],
  },
];

export default function JournalPage() {
  return (
    <main className="journal-page">
      <section className="journal-page-hero section-shell">
        <Link href="/" className="journal-back-link"><ArrowLeft size={15} /> Back to the market</Link>
        <div className="eyebrow"><span /> THE MORROW JOURNAL</div>
        <div className="journal-page-title-row">
          <h1>Little notes for<br /><em>better everyday.</em></h1>
          <p>Thoughtful ideas for the everyday table: seasonal ingredients, simple habits and small ways to enjoy the good things already around you.</p>
        </div>
        <div className="journal-page-index"><span>THREE NOTES TO START WITH</span><span>FOOD · SEASONS · EVERYDAY LIVING</span></div>
      </section>

      <div className="journal-stories">
        {stories.map((story, index) => (
          <article className={`journal-story ${index % 2 ? "journal-story-reverse" : ""}`} id={story.id} key={story.id}>
            <div className="journal-story-image"><img src={story.image} alt={story.alt} loading={index === 0 ? "eager" : "lazy"} /><span>{story.number} / 03</span></div>
            <div className="journal-story-copy">
              <div className="eyebrow"><span /> {story.category}</div>
              <h2>{story.title}</h2>
              <p className="journal-story-intro">{story.intro}</p>
              {story.paragraphs.map((paragraph) => <p className="journal-story-body" key={paragraph}>{paragraph}</p>)}
              <div className="journal-takeaway">
                <div className="journal-takeaway-label"><Leaf size={15} /> A FEW THINGS TO TRY</div>
                <ul>{story.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
              </div>
              {index < stories.length - 1 && <Link className="journal-next-link" href={`#${stories[index + 1].id}`}>Next note <ArrowDownIcon /></Link>}
            </div>
          </article>
        ))}
      </div>

      <section className="journal-page-closing section-shell">
        <div className="eyebrow"><span /> TAKE THE GOOD WITH YOU</div>
        <h2>A little more care.<br /><em>A lot more good.</em></h2>
        <p>That is the Morrow idea: make thoughtful choices feel simple, every day.</p>
        <div className="journal-closing-actions"><Link className="button button-dark" href="/#categories">Explore the market <ArrowUpRight size={16} /></Link><Link className="text-link" href="/">Back to home <ArrowRight size={15} /></Link></div>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand-block"><Link className="brand" href="/" aria-label="Morrow Market home"><span className="brand-symbol"><span /><span /><span /></span><span className="brand-word">morrow<span>market</span></span></Link><p>Good food. Good days.<br />A more thoughtful kind of grocery shop.</p></div><div className="footer-column"><small>THE MARKET</small><Link href="/shop/fruits">Fruits</Link><Link href="/shop/vegetables">Vegetables</Link><Link href="/shop/dairy">Dairy</Link></div><div className="footer-column"><small>THE MORROW WAY</small><Link href="/#difference">What makes us different</Link><Link href="/#our-standard">Our standard</Link><Link href="/#top">Back to top</Link></div><div className="footer-note"><span>✳</span><p>Take the good<br />with you.</p><small>FICTIONAL PORTFOLIO BRAND · MADE WITH CARE</small></div></div>
        <div className="footer-bottom"><span>© 2026 MORROW MARKET. A TECHDYNAMITE CONCEPT PROJECT.</span><span>FRESH THINKING, EVERY DAY.</span><Link href="/">BACK TO TOP ↑</Link></div>
      </footer>
    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowRight size={15} />;
}
