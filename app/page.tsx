import Image from 'next/image';
import QuoteForm from './components/QuoteForm';
import FunnelTracker from './components/FunnelTracker';
import { HeroQuiz, PickTypeLink, StickyCta, UploadCta, ViewContentObserver } from './components/Interactive';
import { BUSINESS, PATCH_TYPES } from '@/lib/options';
import { withBase } from '@/lib/base';

// Claims on this page are only what qualitybadges.com and the client's onboarding say: in business since 2010,
// everything made in house with no middleman, low minimums, competitive prices, a digital proof with unlimited
// revisions, a photo of a real sample emailed before production, quality control at every step, most orders
// ship in about 5 to 10 days, free shipping included, a free remake or full refund if not satisfied.
// Not claimed: reviews or ratings (the client has no public reviews; the site's testimonials are not used),
// customer counts, fixed prices or a fixed minimum.

const img = (name: string) => withBase(`/assets/qb/${name}.webp`);

const Arrow = () => (
  <span className="cta-arrow">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

// Line icons in the brand cyan, drawn inline so they stay sharp and cost no requests.
const ICONS: Record<string, React.ReactNode> = {
  peak: <path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z M9.5 9l1.8 3" />,
  factory: <path d="M3 21V10l6 4V10l6 4V5h6v16z M7 17h2 M12 17h2 M17 17h2" />,
  pen: <path d="M4 20l4-1 11-11-3-3L5 16z M14 7l3 3" />,
  proof: <path d="M4 5h16v11H4z M8 20h8 M12 16v4 M8.5 10.5l2.2 2.2 4.8-4.8" />,
  loop: <path d="M20 12a8 8 0 1 1-2.3-5.6 M20 4v4h-4" />,
  shield: <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z M8.5 12l2.4 2.4 4.6-4.6" />,
  truck: <path d="M2 7h12v9H2z M14 10h4l3 3v3h-7 M6.5 19a1.8 1.8 0 1 0 0-.1 M17.5 19a1.8 1.8 0 1 0 0-.1" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  lock: <path d="M5 11h14v10H5z M8 11V8a4 4 0 0 1 8 0v3" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <path d="M3 6h18v12H3z M3 7l9 6 9-6" />,
  clock: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2" />,
};
const Ico = ({ n, size = 26 }: { n: keyof typeof ICONS; size?: number }) => (
  <svg className="mk-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>
);

const WaIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z" /></svg>
);

const CtaRow = ({ id, label = 'Get my free quote' }: { id: string; label?: string }) => (
  <div className="cta-row">
    <a href="#quote" className="btn cta-main" data-cta={id}>{label}<Arrow /></a>
    <span>Free quote, digital proof and a real sample photo. Takes about a minute.</span>
  </div>
);

const QUIZ_NOTES: Record<string, string> = {
  emb: 'Raised thread, real texture',
  wov: 'Crisp lines, fine text',
  pvc: 'Rugged and weatherproof',
  che: 'Fuzzy varsity feel',
  lea: 'Engraved premium label',
  sub: 'Photo quality color',
  key: 'Metal keychains and coins',
  stk: 'Vinyl decals for merch',
  uns: 'We will recommend one',
};

// Best uses, from the product descriptions on qualitybadges.com and the client's customer list.
const BEST_FOR: Record<string, string> = {
  emb: 'Logos, uniforms, caps, clubs and merch',
  wov: 'Detailed logos, labels and small lettering',
  pvc: 'Tactical, outdoor gear, bags and bikers',
  che: 'Letterman jackets, teams and streetwear',
  lea: 'Caps, denim and premium apparel',
  sub: 'Photos, gradients and full color art',
  key: 'Clubs, events, gifts and challenge coins',
  stk: 'Brands, merch drops and promotions',
};

const TRUST: [keyof typeof ICONS, string, string][] = [
  ['factory', 'Since 2010', 'All made in house'],
  ['proof', 'Real sample photo', 'before production'],
  ['bolt', 'Ships in 5 to 10 days', 'for most orders'],
  ['truck', 'Free shipping', 'included'],
];

const INCLUDED: [keyof typeof ICONS, string, string][] = [
  ['pen', 'Free digital proof', 'Our designers turn your logo, sketch or idea into a production proof.'],
  ['loop', 'Unlimited revisions', 'Request changes until you love it. Nothing is made before you approve.'],
  ['proof', 'A photo of a real sample', 'We email you a picture of the real sample before the full run starts.'],
  ['shield', 'Quality control at every step', 'Premium materials, checked through production.'],
  ['truck', 'Free shipping included', 'Most orders ship in about 5 to 10 days. Just ask for your date.'],
  ['lock', 'Remake or full refund', 'Not happy? Tell us and we remake your order for free or refund you in full.'],
];

const COMPARE: [string, string][] = [
  ['Resellers pass your order to a factory you never meet', 'Made in our own production facility since 2010'],
  ['You approve a picture and hope', 'A photo of the real sample before the full run'],
  ['Every change costs time', 'Unlimited proof revisions until you love it'],
  ['Weeks of middleman delays', 'Most orders ship in about 5 to 10 days'],
  ['Shipping added at checkout', 'Free shipping included'],
];

const PROCESS = [
  { n: '01', title: 'Send your design', text: 'Logo, sketch or idea, plus size, quantity and deadline.', photo: 'r-boots' },
  { n: '02', title: 'Approve your proof', text: 'Our designers send a digital proof. Unlimited revisions.', photo: 'r-kolves' },
  { n: '03', title: 'See the real sample', text: 'We email a photo of the real sample before the full run.', photo: 'r-battle' },
  { n: '04', title: 'We make and ship', text: 'Produced in house, checked and shipped free.', photo: 'r-packed-1' },
];

const GALLERY = [
  { src: 'g-police', label: 'Embroidered police patch', alt: 'Embroidered City of New York police department shoulder patch' },
  { src: 'g-lion-king', label: 'Embroidered crown lion', alt: 'Embroidered lion head patch with a gold crown' },
  { src: 'g-food-bank', label: 'Woven anniversary patch', alt: 'Woven 40 years food bank patch' },
  { src: 'g-marines', label: 'Military insignia', alt: 'Embroidered skull and stars military insignia patch' },
  { src: 'g-hellmira', label: 'Custom department patch', alt: 'Embroidered Hellmira police patch with a skull' },
  { src: 'g-celtic', label: 'Martial arts club', alt: 'Embroidered Celtic Spirit Martial Arts circle patch' },
  { src: 'g-honor-flight', label: 'Cut to shape', alt: 'Embroidered Central Missouri Honor Flight patch cut to shape' },
  { src: 'g-campfire', label: 'Event patch', alt: 'Embroidered campfire bears event patch for 2025' },
  { src: 'g-just-right', label: 'Brand patch', alt: 'Round embroidered Just Right brand patch' },
  { src: 'g-ramen', label: 'Streetwear patch', alt: 'Embroidered ramen bowl patch measured against a ruler' },
  { src: 'g-cigar', label: 'Club patch', alt: 'Embroidered Cigar Club of Staten Island patch' },
  { src: 'g-trigger', label: 'Gaming patch', alt: 'Round embroidered Trigger Zone patch' },
];

// The client's own customer list from onboarding.
const INDUSTRIES = ['Clothing and streetwear brands', 'Motorcycle clubs', 'Corporate uniforms', 'Sports teams', 'Promotional product companies', 'Police and fire departments', 'Military units', 'Schools', 'Events', 'Martial arts and clubs'];

// Answers as qualitybadges.com gives them, plus the form's own facts.
const FAQ: [string, string][] = [
  ['Can I see a sample before production?', 'Yes. We email you a picture of a real sample before we start production, so you can be sure it is exactly what you want.'],
  ['Do you make the patches yourselves?', 'Yes. Everything is made in house in our own production facility, so you get full process oversight, no middleman delays and direct access to our team.'],
  ['How long does production take?', 'Most orders ship out in about 5 to 10 days, but it can vary with how busy we are. Tell us your deadline in the form and we will give you an estimated delivery date.'],
  ['What if I am not satisfied with my order?', 'Tell us. We either remake your order for free or give you a full refund.'],
  ['What is your minimum order?', 'We keep minimums low so businesses of every size can order. Tell us your quantity in the form and we will confirm what works for your patch type.'],
  ['Can you help if I do not have artwork?', 'Yes. Choose No artwork yet in the form and describe your idea, or send a sketch or photo. Our designers make a digital proof, with unlimited revisions.'],
  ['What artwork formats do you accept?', 'PNG, JPG, PDF, SVG, AI and EPS. A clear image is enough to start.'],
  ['Which backing should I choose?', 'Sew on is the most permanent. Iron on is quick on most fabrics. Velcro makes patches removable. Adhesive is peel and stick. Not sure? Choose Not sure and we will recommend one.'],
  ['Where do you ship?', 'We ship to customers in the USA, Canada, the UK, Europe and Australia. Shipping is included.'],
];

export default function Page() {
  const quizTypes = PATCH_TYPES.map((t) => ({ label: t.label, img: t.img, note: QUIZ_NOTES[t.key] }));
  const products = PATCH_TYPES.filter((t) => t.key !== 'uns');
  const wa = `https://wa.me/${BUSINESS.whatsappTel}?text=${encodeURIComponent(`Hi ${BUSINESS.name}, I would like a quote for custom patches.`)}`;
  return (
    <div className="mk" style={{ minHeight: '100%' }}>
      <div className="mk-ribbon">
        <span>Real sample photo before production</span>
        <i aria-hidden="true" />
        <span>Most orders ship in 5 to 10 days</span>
        <i aria-hidden="true" className="hide-sm" />
        <span className="hide-sm">Free shipping included</span>
      </div>

      <header className="mk-top">
        <div className="mk-top-in">
          <a href="#top" className="mk-logo" aria-label={`${BUSINESS.name} home`}>
            <Image className="qb-logo" src={img('logo-white')} alt={BUSINESS.name} width={129} height={46} priority />
          </a>
          <div className="mk-top-right">
            <a href={wa} target="_blank" rel="noopener" data-cta="header_whatsapp" className="mk-phone hide-sm">
              <WaIcon />
              <span><small>WhatsApp us</small>{BUSINESS.whatsappDisplay}</span>
            </a>
            <a href={`tel:${BUSINESS.phoneTel}`} data-cta="header_phone" className="mk-phone hide-sm">
              <Ico n="phone" size={20} />
              <span><small>Call us</small>{BUSINESS.phoneDisplay}</span>
            </a>
            <a href="#quote" className="btn mk-btn" data-cta="header_quote">Get my&nbsp;<span className="xs-hide">free&nbsp;</span>quote</a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="mk-hero">
          <picture className="mk-hero-bg" aria-hidden="true">
            <img src={img('stitching')} alt="" width={900} height={1100} fetchPriority="high" />
          </picture>
          <div className="mk-hero-shade" aria-hidden="true" />
          <div className="hero-grid wrap">
            <div className="mk-hero-copy">
              <span className="mk-kicker"><span className="mk-dot" aria-hidden="true" />Making patches since 2010. All in house.</span>
              <h1 className="hd">
                Custom patches, <span className="mk-grad">done right,</span> done fast.
              </h1>
              <HeroQuiz types={quizTypes} id="hq-m" className="hq-mobile" />
              <p className="mk-lead">Send your logo, sketch or idea. Approve a free digital proof, see a photo of the real sample, and we make it in our own facility. Embroidered, woven, PVC, chenille, leather, sublimation, keychains and stickers.</p>
              <div className="mk-hero-ctas">
                <a href="#quote" className="btn cta-main" data-cta="hero_quote">Get my free quote<Arrow /></a>
                <UploadCta />
              </div>
              <ul className="mk-checks">
                {['Low minimums', 'Unlimited revisions', 'Free shipping'].map((t) => (
                  <li key={t}><span aria-hidden="true">✓</span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mk-quiz-frame hq-desktop">
              <span className="mk-quiz-tag">Start your quote</span>
              <HeroQuiz types={quizTypes} id="hq-d" />
            </div>
          </div>
          <div className="qb-hero-thread" aria-hidden="true" />
        </section>

        <section className="mk-trust">
          <div className="wrap mk-trust-in">
            {TRUST.map(([i, a, b]) => (
              <div key={a}>
                <Ico n={i} size={30} />
                <span><strong>{a}</strong>{b}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mk-sec qb-sample">
          <div className="wrap qb-sample-in">
            <div className="qb-sample-media">
              <div className="qb-live">
                <video src={withBase('/assets/qb/stitching.mp4')} poster={img('stitch-close')} autoPlay muted loop playsInline preload="metadata" aria-label="Patches stitching on our embroidery machines" />
                <span><i aria-hidden="true" />Our production floor</span>
              </div>
              <img src={img('r-battle')} alt="Embroidered 116th Battle Management patch sample measured against a ruler" width={640} height={640} loading="lazy" />
              <img src={img('r-packed-2')} alt="Finished patch order packed and ready to ship" width={640} height={640} loading="lazy" />
            </div>
            <div className="qb-sample-copy">
              <div className="mk-head">
                <span className="mk-eyebrow">No surprises</span>
                <h2 className="hd mk-h2">See The Real Sample Before We Run Your Order</h2>
              </div>
              <ul className="qb-points">
                <li><span>1</span><span><b>Approve a digital proof</b>Size, colors, border and backing, with unlimited revisions.</span></li>
                <li><span>2</span><span><b>See a photo of the real sample</b>We email you a picture of the real sample before production starts.</span></li>
                <li><span>3</span><span><b>Then we run your order</b>Made in house, checked at every step, shipped free.</span></li>
              </ul>
              <a href="#quote" className="btn cta-main" data-cta="sample_quote">Start my quote<Arrow /></a>
            </div>
          </div>
        </section>

        <section className="mk-sec">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">What we make</span>
              <h2 className="hd mk-h2">Patches, Keychains And Stickers, All Under One Roof</h2>
              <p>Pick the style that fits how it will be used, or choose Not sure and we will recommend one.</p>
            </div>
            <div className="mk-types">
              {products.map((t) => (
                <article className="mk-type" key={t.key}>
                  <div className="mk-type-img">
                    <img src={t.img} alt={`${t.label} made by ${BUSINESS.name}`} width={480} height={480} loading="lazy" decoding="async" />
                  </div>
                  <div className="mk-type-body">
                    <strong className="hd">{t.label}</strong>
                    <span>{t.desc}</span>
                    {BEST_FOR[t.key] && <small><b>Best for:</b> {BEST_FOR[t.key]}</small>}
                    <PickTypeLink type={t.label} text="Get a quote" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-sec mk-included">
          <div className="wrap mk-included-in">
            <div className="mk-head left light">
              <span className="mk-eyebrow">Every order includes</span>
              <h2 className="hd mk-h2">Done Right, Done Fast</h2>
              <p>From your first idea to the box at your door.</p>
              <a href="#quote" className="btn cta-main" data-cta="offer_quote">Get my free proof<Arrow /></a>
              <div className="qb-guarantee"><Ico n="shield" size={30} /><span><strong>Our promise:</strong> if anything is not right, we remake your order for free or refund you in full.</span></div>
            </div>
            <ul className="mk-inc-list">
              {INCLUDED.map(([i, title, text]) => (
                <li key={title}>
                  <span className="mk-inc-ico"><Ico n={i} size={26} /></span>
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mk-sec mk-facility">
          <div className="wrap mk-facility-in">
            <div className="mk-facility-photos" aria-hidden="true">
              <img className="a" src={img('floor')} alt="" width={1400} height={788} loading="lazy" />
              <img className="b" src={img('heads')} alt="" width={900} height={1100} loading="lazy" />
              <img className="c" src={img('r-packed-1')} alt="" width={640} height={640} loading="lazy" />
            </div>
            <div className="mk-facility-copy">
              <span className="mk-eyebrow">Manufacturer, not middleman</span>
              <h2 className="hd mk-h2">We Make Every Patch Ourselves</h2>
              <p>Our own embroidery floor, our own team, since 2010. That means complete control over quality, quick turnaround with no middleman delays, and direct access to the people making your patches.</p>
              <div className="mk-compare" role="table" aria-label={`Typical resellers compared with ${BUSINESS.name}`}>
                {COMPARE.map(([bad, good]) => (
                  <div className="mk-compare-row" role="row" key={bad}>
                    <span role="cell" className="bad">{bad}</span>
                    <span role="cell" className="good"><span aria-hidden="true">✓</span>{good}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mk-sec mk-gallery-sec">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">Real orders</span>
              <h2 className="hd mk-h2">Made On Our Floor</h2>
              <p>For police and fire departments, clubs, brands, teams and events.</p>
            </div>
            <div className="qb-gallery">
              {GALLERY.map((g) => (
                <figure key={g.src}>
                  <img src={img(g.src)} alt={g.alt} width={640} height={640} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
            <CtaRow id="gallery_quote" label="Make my patch" />
          </div>
        </section>

        <section className="mk-sec mk-process-sec">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">From idea to finished patch</span>
              <h2 className="hd mk-h2">How It Works</h2>
            </div>
            <ol className="mk-process">
              {PROCESS.map((s) => (
                <li key={s.n}>
                  <div className="mk-process-img"><img src={img(s.photo)} alt="" width={640} height={640} loading="lazy" /><span className="hd">{s.n}</span></div>
                  <strong className="hd">{s.title}</strong>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="quote" className="quote mk-quote">
          <ViewContentObserver />
          <div className="wrap">
            <span className="mk-eyebrow light">Free quote, no obligation</span>
            <h2 className="hd mk-h2" style={{ color: '#fff' }}>Start Your Patch</h2>
            <p className="mk-quote-sub">Seven quick steps, about a minute. Our team reviews your project and sends your quote and digital proof.</p>
            <QuoteForm />
          </div>
        </section>

        <section className="mk-sec mk-who">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">Who we make for</span>
              <h2 className="hd mk-h2">Patches For Brands, Clubs And Teams</h2>
            </div>
            <ul className="mk-chips">
              {INDUSTRIES.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </section>

        <section className="mk-sec mk-contact-sec">
          <div className="wrap mk-contact">
            <div>
              <span className="mk-eyebrow light">Talk to our team</span>
              <h2 className="hd">Questions About Size, Backing Or Price?</h2>
              <p>Message us on WhatsApp, call or email. You talk directly to the people who make your patches.</p>
            </div>
            <div className="mk-contact-links">
              <a href={wa} target="_blank" rel="noopener" data-cta="local_whatsapp" className="qb-wa"><WaIcon size={24} />WhatsApp {BUSINESS.whatsappDisplay}</a>
              <a href={`tel:${BUSINESS.phoneTel}`} data-cta="local_phone"><Ico n="phone" />Call {BUSINESS.phoneDisplay}</a>
              {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}><Ico n="mail" />{BUSINESS.email}</a>}
            </div>
          </div>
        </section>

        <section className="mk-sec mk-faq-sec">
          <div className="mk-faq-in">
            <div className="mk-head">
              <span className="mk-eyebrow">Good to know</span>
              <h2 className="hd mk-h2">Questions, Answered</h2>
            </div>
            <div className="mk-faq">
              {FAQ.map(([q, a]) => (
                <details className="faq" key={q}>
                  <summary>{q}<span className="plus" aria-hidden="true">+</span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-final">
          <picture className="mk-final-bg" aria-hidden="true">
            <img src={img('floor')} alt="" width={1400} height={788} loading="lazy" />
          </picture>
          <div className="wrap mk-final-in">
            <h2 className="hd">Your Design. <span className="mk-grad">Made Right.</span></h2>
            <p>Tell us what you are making. We take it from proof to real sample to finished patches at your door.</p>
            <a href="#quote" className="btn cta-main" data-cta="final_quote">Get my free quote<Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="mk-footer">
        <div className="wrap mk-footer-in">
          <span className="mk-logo">
            <Image className="qb-logo" src={img('logo-white')} alt={BUSINESS.name} width={129} height={46} />
          </span>
          <div className="mk-footer-links">
            <a href={wa} target="_blank" rel="noopener">WhatsApp {BUSINESS.whatsappDisplay}</a>
            <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
            {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>}
            <a href={BUSINESS.website} target="_blank" rel="noopener">{BUSINESS.websiteLabel}</a>
            <a href={withBase('/privacy')}>Privacy Policy</a>
            <a href={withBase('/terms')}>Terms</a>
          </div>
        </div>
        <p className="mk-copy">{BUSINESS.name}. {BUSINESS.address}.</p>
      </footer>

      <StickyCta />
      <FunnelTracker />
    </div>
  );
}
