import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Coffee,
  Instagram,
  Leaf,
  MapPin,
  Menu,
  PhoneCall,
  Play,
  Share2,
  Star,
  TreePine,
  Utensils,
  Waves,
  Wind,
  X,
  Youtube,
} from "lucide-react";
import {
  CustomerReviewsSection,
  GoogleMapPanel,
} from "../components/LocationAndReviews";
import {
  AdvanceBookingIcon,
  FarmPackingIcon,
  NoAlcoholSmokeIcon,
  QuietHoursIcon,
  SlowLivingHouseIcon,
  VegKitchenIcon,
} from "../components/RuleIcons";
import { WayShowcase } from "../components/WayShowcase";

// Authentic WhatsApp Custom SVG Icon
function WhatsAppIcon({
  fill = "currentColor",
  className = "w-5 h-5",
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill={fill}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12.031 2C6.516 2 2.029 6.488 2.029 12.003c0 1.838.498 3.565 1.365 5.048L2 22l5.083-1.332A9.97 9.97 0 0 0 12.031 22C17.546 22 22.03 17.514 22.03 12.003 22.03 6.488 17.546 2 12.031 2zm0 18.239a8.21 8.21 0 0 1-4.225-1.168l-.303-.18-3.024.793.807-2.949-.197-.314a8.214 8.214 0 0 1-1.258-4.418c0-4.544 3.696-8.24 8.24-8.24 4.544 0 8.24 3.696 8.24 8.24 0 4.544-3.696 8.24-8.24 8.24zm4.518-6.177c-.248-.124-1.464-.722-1.691-.805-.227-.082-.393-.124-.558.124-.165.248-.64.805-.784.97-.145.165-.289.186-.537.062-.248-.124-1.047-.386-1.994-1.23-.737-.657-1.235-1.47-1.38-1.718-.145-.248-.015-.382.109-.505.111-.111.248-.289.372-.434.124-.145.165-.248.248-.413.082-.165.041-.31-.021-.434-.062-.124-.558-1.343-.765-1.84-.201-.483-.406-.417-.558-.425l-.475-.008c-.165 0-.434.062-.661.31-.227.248-.868.848-.868 2.067s.888 2.397 1.012 2.562c.124.165 1.748 2.669 4.234 3.742.592.255 1.054.408 1.414.522.595.189 1.137.162 1.565.098.477-.071 1.464-.599 1.671-1.178.207-.579.207-1.074.145-1.178-.062-.104-.227-.165-.475-.289z" />
    </svg>
  );
}

const phoneNumber = "9420983371";
const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(
  "Hello Bagayatdar Farmstay, I would like to enquire about a stay."
)}`;
const instagramUrl = "https://www.instagram.com/bagayatdarfarmstay/?hl=en";

const navItems = [
  ["Story", "story"],
  ["Stay", "stay"],
  ["Videos", "videos"],
  ["Reviews", "reviews"],
  ["Experiences", "experiences"],
  ["Visit", "visit"],
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const shareWhatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Check out Bagayatdar Farm Stay in Konkan - a 100-year-old mud house, areca trees and wood-fire meals! ${
      typeof window !== "undefined" ? window.location.origin : ""
    }`
  )}`;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
      const stage = document.getElementById("way-stack-stage");
      if (stage) {
        const rect = stage.getBoundingClientRect();
        setHideHeader(rect.top <= 48 && rect.bottom > 96);
      } else {
        setHideHeader(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div className="site-shell" data-testid="home-page">
      {menuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      <header
        className={`site-header ${isScrolled || menuOpen ? "is-scrolled" : ""} ${
          hideHeader && !menuOpen ? "is-hidden" : ""
        }`}
        data-testid="site-header"
      >
        <div className="header-inner">
          <a
            className="brand-mark"
            href="#top"
            onClick={closeMenu}
            data-testid="brand-home-link"
            aria-label="Bagayatdar Farm Stay — Home"
          >
            <span className="brand-logo-stack">
              <img
                src="/assets/bagayatdar-logo-light.png"
                alt="Bagayatdar Farm Stay"
                className="brand-logo-img brand-logo-light"
                width={615}
                height={200}
              />
              <img
                src="/assets/bagayatdar-logo-dark.png"
                alt=""
                aria-hidden="true"
                className="brand-logo-img brand-logo-dark"
                width={615}
                height={200}
              />
            </span>
          </a>
          <nav
            className={`desktop-nav ${menuOpen ? "mobile-nav-open" : ""}`}
            aria-label="Main navigation"
            data-testid="main-navigation"
          >
            {navItems.map(([label, id]) => (
              <a
                href={`#${id}`}
                key={id}
                onClick={closeMenu}
                data-testid={`nav-${id}-link`}
              >
                {label}
              </a>
            ))}
            <a
              className="header-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="header-whatsapp-link"
            >
              <WhatsAppIcon className="w-4 h-4" fill="currentColor" />
              <span>Call / WhatsApp: 9420983371</span>
            </a>
          </nav>
          <div className="header-actions">
            <a
              className="header-phone"
              href={`tel:${phoneNumber}`}
              data-testid="header-phone-link"
            >
              <span>Call us</span>
            </a>
            <a
              className="header-book-button"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="header-book-button"
            >
              Book now
            </a>
            <button
              className="menu-button"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              data-testid="mobile-menu-button"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" data-testid="hero-section">
          <div className="hero-backdrop" />
          <div className="hero-content page-width">
            <div className="hero-center-stack">
              <p className="eyebrow eyebrow-light" data-testid="hero-eyebrow">
                A farm stay in Konkan
              </p>
              <h1 data-testid="hero-heading">
                Stay in a 100-year-old mud house <em>in Konkan.</em>
              </h1>
              <p className="hero-copy" data-testid="hero-description">
                Areca trees, wood-fire food and a lot of quiet. Come for a
                weekend, or stay longer.
              </p>
              <div className="hero-actions" data-testid="hero-actions">
                <a
                  className="hero-pill-primary"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="hero-book-button"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowUpRight size={17} />
                </a>
                <a
                  className="hero-pill-secondary"
                  href="#stay"
                  data-testid="hero-story-button"
                >
                  <span>See the stay</span>
                  <ArrowDownRight size={17} />
                </a>
              </div>
            </div>

            <div className="hero-bottom-line" data-testid="hero-location">
              <span>
                Scroll down <ArrowDownRight size={15} />
              </span>
              <span>
                Zolambe · Dodamarg
                <br />
                Sindhudurg · Maharashtra
              </span>
            </div>
          </div>
        </section>

        <section
          className="story-section page-width section-grid"
          id="story"
          data-testid="story-section"
        >
          <div
            className="story-image-wrap image-reveal"
            data-testid="story-image"
          >
            <img
              src="https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/fi5ahut7_Screenshot%202026-09-27%20110205.png"
              alt="Green Konkan landscape with a small moss-covered shrine"
              referrerPolicy="no-referrer"
            />
            <span className="image-note">
              Our farm
              <br />
              <em>in Zolambe</em>
            </span>
          </div>
          <div className="story-copy" data-testid="story-copy">
            <p className="eyebrow">Welcome to Bagayatdar</p>
            <h2>
              Welcome to our farm <em>in Zolambe</em>
            </h2>
            <p>
              Bagayatdar is a small farm stay on the Sahyadri side of Konkan, in
              Zolambe village. We restored a 100-year-old mud house so guests can
              stay in it, and we tried to keep it just as it was.
            </p>
            <p>
              Mornings start with tea and bird sounds. Afternoons are slow.
              Dinner comes hot from the chulha.
            </p>
            <p>
              It is not a fancy resort. It is a simple, clean, comfortable place
              in the middle of our areca and coconut farm. Come, sit on the
              verandah and rest.
            </p>
          </div>
        </section>

        {/* Full-bleed sticky scroll-stacking Why Bagayatdar showcase */}
        <WayShowcase />

        <div className="stay-band">
          <section
            className="stay-section page-width section-grid reverse-grid"
            id="stay"
            data-testid="stay-section"
          >
          <div className="story-copy" data-testid="stay-copy">
            <p className="eyebrow">Our rooms</p>
            <h2>
              Where you&apos;ll <em>sleep</em>
            </h2>
            <p>
              We have 3 rooms and cottages. Together they can host up to 25
              guests, so it works for a family trip or a group of friends.
            </p>
            <div className="stay-price-band" data-testid="stay-price-band">
              <div className="stay-price-top">
                <span className="stay-price-label">Booking Price</span>
                <span className="stay-price-pill">Advance booking for weekends</span>
              </div>
              <div className="stay-price-value">
                <strong>₹2,500 – ₹3,000</strong>
                <span>per person</span>
              </div>
              <p className="stay-price-note">
                Typically includes <strong>2 home-cooked meals and breakfast</strong>{" "}
                fresh from the chulha.
              </p>
            </div>
            <div className="stay-facts-grid" data-testid="stay-facts">
              <div>
                <span>Stay Capacity</span>
                <strong>3 Rooms · Up to 25 Guests</strong>
              </div>
              <div>
                <span>Check-in</span>
                <strong>After 12:00 PM</strong>
              </div>
              <div>
                <span>Check-out</span>
                <strong>10:00 AM</strong>
              </div>
              <div>
                <span>Quiet Hours</span>
                <strong>After 10:00 PM, so everyone sleeps well</strong>
              </div>
            </div>
            <div className="stay-details">
              <span>
                <Wind size={18} /> Natural airflow
              </span>
              <span>
                <Leaf size={18} /> Local materials
              </span>
              <span>
                <Coffee size={18} /> Farm breakfast
              </span>
            </div>
            <a
              className="text-link"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="stay-book-link"
            >
              Book your dates on WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
          <div
            className="stay-image-wrap image-reveal"
            data-testid="stay-image"
          >
            <img
              src="https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/e67aiys4_Screenshot%202026-09-27%20110229.png"
              alt="A warm, traditional mud cottage verandah surrounded by green"
              referrerPolicy="no-referrer"
            />
            <span className="image-stamp">
              Stay
              <br />
              slow
            </span>
          </div>
          </section>
        </div>

        <section
          className="rules-section section-sand"
          id="rules"
          data-testid="rules-section"
        >
          <div className="page-width">
            <div className="rules-heading-wrap">
              <p className="eyebrow">Before you visit</p>
              <h2>
                Rules &amp; <em>practical notes</em>
              </h2>
            </div>

            <div className="rules-cards-grid">
              <article
                className="rule-card"
                data-testid="rule-who-should-visit"
              >
                <div className="rule-card-icon">
                  <SlowLivingHouseIcon />
                </div>
                <h3>Slow Living, Not a Hotel</h3>
                <p>
                  There is no AC, TV, Wi-Fi, or room service here. Visit only if
                  you want to unplug and experience quiet, unhurried farm life
                  close to nature.
                </p>
              </article>

              <article className="rule-card" data-testid="rule-veg-kitchen">
                <div className="rule-card-icon">
                  <VegKitchenIcon />
                </div>
                <h3>Strictly Vegetarian Kitchen</h3>
                <p>
                  Every meal is fresh, home-cooked, and 100% vegetarian from our
                  wood-fire chulha. Non-veg food is strictly not permitted on
                  the farm.
                </p>
              </article>

              <article
                className="rule-card"
                data-testid="rule-no-alcohol-smoking"
              >
                <div className="rule-card-icon">
                  <NoAlcoholSmokeIcon />
                </div>
                <h3>No Alcohol or Smoking</h3>
                <p>
                  To preserve a peaceful, family-friendly farm atmosphere,
                  alcohol and smoking are strictly prohibited anywhere on the
                  property.
                </p>
              </article>

              <article className="rule-card" data-testid="rule-quiet-hours">
                <div className="rule-card-icon">
                  <QuietHoursIcon />
                </div>
                <h3>No Loud Music or DJ</h3>
                <p>
                  Speakers, DJs, and party music are not allowed. Quiet hours
                  start at 10:00 PM so everyone wakes up rested to bird sounds.
                </p>
              </article>

              <article className="rule-card" data-testid="rule-advance-booking">
                <div className="rule-card-icon">
                  <AdvanceBookingIcon />
                </div>
                <h3>Advance Weekend Booking</h3>
                <p>
                  With just 3 rooms and cottages, weekends fill up quickly.
                  Please confirm your dates in advance on WhatsApp before
                  travelling.
                </p>
              </article>

              <article className="rule-card" data-testid="rule-pack-simple">
                <div className="rule-card-icon">
                  <FarmPackingIcon />
                </div>
                <h3>Pack Light &amp; Simple</h3>
                <p>
                  Carry airy cotton clothes, comfortable walking footwear for
                  plantation and river trails, and an umbrella during monsoon
                  months.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Clean Typographic Season Section without any random images */}
        <section
          className="season-section page-width"
          data-testid="season-section"
        >
          <div className="section-intro compact-intro">
            <div>
              <p className="eyebrow">When to visit</p>
              <h2>
                Which season <em>should you come?</em>
              </h2>
            </div>
          </div>
          <div className="season-grid">
            {[
              [
                "June to September",
                "Monsoon",
                "Everything turns green and the rain does not stop. Good for people who like rain, hot tea and no plans.",
              ],
              [
                "October to February",
                "Winter",
                "Cool mornings and soft sun. The best time for walks on the farm.",
              ],
              [
                "March to May",
                "Summer",
                "Mango season. Long lunches and afternoon naps.",
              ],
            ].map(([date, title, copy]) => (
              <article
                className="season-card"
                key={title}
                data-testid={`season-${title.toLowerCase()}-card`}
              >
                <span>{date}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="videos-section page-width"
          id="videos"
          data-testid="videos-section"
        >
          <div className="section-intro" data-testid="videos-intro">
            <div>
              <p className="eyebrow">Videos</p>
              <h2>
                See it <em>before you come</em>
              </h2>
            </div>
            <p>Two short films to show you what to expect.</p>
          </div>
          <div className="video-grid">
            <article className="video-card" data-testid="video-card-1">
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/m_KfsUcL9t4"
                  title="How we restored our 100-year-old mud house"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  data-testid="video-embed-1"
                />
                <span className="video-badge">
                  <Play size={13} fill="currentColor" /> Film one
                </span>
              </div>
              <div className="video-copy">
                <h3>How we restored our 100-year-old mud house</h3>
                <p>
                  The full journey of turning an old mud house into a farm stay
                  in Konkan.
                </p>
              </div>
            </article>
            <article className="video-card" data-testid="video-card-2">
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/Pnfg8HPzdWM"
                  title="A day at the farm"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  data-testid="video-embed-2"
                />
                <span className="video-badge">
                  <Play size={13} fill="currentColor" /> Film two
                </span>
              </div>
              <div className="video-copy">
                <h3>A day at the farm</h3>
                <p>
                  The coconut and betel nut plantation, a chulha thali, and a
                  walk by the river stream.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Guest Reviews */}
        <CustomerReviewsSection />

        <section
          className="awards-section page-width"
          id="awards"
          data-testid="awards-section"
        >
          <div className="awards-heading-wrap">
            <p className="eyebrow">Recognition · Award-winning</p>
            <h2>
              Honoured for keeping <em>tourism responsible</em>
            </h2>
          </div>

          <div className="awards-cards-grid" data-testid="awards-photos">
            <article
              className="award-card"
              data-testid="award-irta-2026"
            >
              <div className="award-card-media award-card-media-contain">
                <img
                  src="/assets/aistudio/image_cf8c240b.png"
                  alt="Indian Responsible Tourism State Awards 2026 Maharashtra Chapter — One To Watch Winner for Bagayatdar Farmstay, Zolambe, Sindhudurg"
                  loading="lazy"
                />
              </div>
              <div className="award-card-body">
                <h3>Indian Responsible Tourism Awards 2026</h3>
                <p>
                  Honoured as &ldquo;One to Watch Winner&rdquo; in Sustainable
                  Leadership: Farmstay (Maharashtra Chapter) for responsible
                  rural tourism.
                </p>
              </div>
            </article>

            <article
              className="award-card"
              data-testid="award-maharashtra-icon"
            >
              <div className="award-card-media">
                <img
                  src="/assets/aistudio/image_4014f9e0.png"
                  alt="Bagayatdar Farm Stay hosts receiving the Maharashtra Business Icon Award on stage"
                  loading="lazy"
                />
              </div>
              <div className="award-card-body">
                <h3>Maharashtra Business Icon Award</h3>
                <p>
                  Recognised on stage for restoring our 100-year-old mud house
                  and offering authentic, family-led hospitality in Konkan.
                </p>
              </div>
            </article>

            <article
              className="award-card"
              data-testid="award-ceremony-honour"
            >
              <div className="award-card-media award-card-media-center">
                <img
                  src="/assets/aistudio/image_2c7f8461.png"
                  alt="Bagayatdar Farm Stay host holding the framed Maharashtra Business Icon Award certificate"
                  loading="lazy"
                />
              </div>
              <div className="award-card-body">
                <h3>Rooted in Sindhudurg</h3>
                <p>
                  A proud milestone celebrating sustainable agro-tourism,
                  wood-fire chulha meals, and slow living in Zolambe village.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section
          className="experiences-section section-dark"
          id="experiences"
          data-testid="experiences-section"
        >
          <div className="page-width">
            <div className="section-intro section-intro-light">
              <div>
                <p className="eyebrow eyebrow-light">Things to do</p>
                <h2>
                  What you can do here <em>(or nothing, that&apos;s fine too)</em>
                </h2>
              </div>
            </div>
            <div className="experience-grid">
              {[
                [
                  Waves,
                  "River-side walks",
                  "Follow the stream and listen to the forest.",
                ],
                [
                  TreePine,
                  "See the farm",
                  "See what is growing and what is ready to pick.",
                ],
                [
                  Utensils,
                  "Cook on the chulha",
                  "Sit with us around the fire and learn Konkan cooking.",
                ],
                [
                  Star,
                  "Birds at sunrise",
                  "Start slowly with a cup of tea and a clear sky.",
                ],
                [
                  Coffee,
                  "Chulha chai",
                  "A small fire, a hot cup, and nowhere to go.",
                ],
              ].map(([Icon, title, copy], index) => {
                const ExperienceIcon = Icon;
                return (
                  <article
                    className={`experience-card experience-card-${index + 1}`}
                    key={title as string}
                    data-testid={`experience-card-${index + 1}`}
                  >
                    <ExperienceIcon size={25} />
                    <h3>{title as string}</h3>
                    <p>{copy as string}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="visit-section page-width"
          id="visit"
          data-testid="visit-section"
        >
          <div className="visit-top-grid">
            <div className="visit-copy">
              <p className="eyebrow">Plan your visit</p>
              <h2>
                Planning a trip?
                <br />
                <em>Message us.</em>
              </h2>
              <p>
                We are in Zolambe, Dodamarg (Sindhudurg), where the Sahyadri
                hills meet Konkan. Quiet hours start at 10 PM.
              </p>
              <div className="visit-actions">
                <a
                  className="button button-terracotta"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="visit-book-button"
                >
                  Book your stay on WhatsApp <ArrowUpRight size={17} />
                </a>
                <a
                  className="text-link"
                  href={`tel:${phoneNumber}`}
                  data-testid="visit-phone-link"
                >
                  <PhoneCall size={16} /> Call {phoneNumber}
                </a>
                <a
                  className="text-link visit-share-link"
                  href={shareWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Share2 size={16} /> Share with friends on WhatsApp
                </a>
              </div>
            </div>
            <div className="contact-card" data-testid="contact-card">
              <MapPin size={22} />
              <p className="eyebrow">Visit</p>
              <h3>How to reach us</h3>
              <p>
                Zolambe, Fanaswadi
                <br />
                Near Shree Dattmandir
                <br />
                Dodamarg, Sindhudurg
                <br />
                Maharashtra 416511
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-whatsapp"
                data-testid="contact-whatsapp-link"
              >
                <WhatsAppIcon fill="currentColor" />
                <span>Call / WhatsApp: {phoneNumber}</span>
              </a>
              <div className="contact-instagram-wrap">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-instagram"
                  data-testid="contact-instagram-link"
                >
                  <Instagram size={15} />
                  <span>Instagram: @bagayatdarfarmstay</span>
                </a>
              </div>
            </div>
          </div>

          <GoogleMapPanel />
        </section>
      </main>

      <footer className="site-footer" data-testid="site-footer">
        <div className="page-width footer-inner">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <a
                className="brand-mark footer-brand"
                href="#top"
                data-testid="footer-brand-link"
                aria-label="Bagayatdar Farm Stay — Back to top"
              >
                <img
                  src="/assets/bagayatdar-logo-light.png"
                  alt="Bagayatdar Farm Stay"
                  className="footer-logo-img"
                  width={615}
                  height={200}
                />
              </a>
              <p className="footer-note">
                Come, stay a while. A 100-year-old mud house among areca palms,
                wood-fire meals, and quiet Konkan mornings in Zolambe.
              </p>
              <div className="footer-social-circles">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-circle"
                  aria-label="Follow Bagayatdar Farm Stay on Instagram"
                  data-testid="footer-instagram-link"
                >
                  <Instagram size={17} />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-circle"
                  aria-label="Message Bagayatdar Farm Stay on WhatsApp"
                >
                  <WhatsAppIcon className="w-[17px] h-[17px]" fill="currentColor" />
                </a>
                <a
                  href="https://www.youtube.com/watch?v=m_KfsUcL9t4"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-circle"
                  aria-label="Watch Bagayatdar Farm Stay film on YouTube"
                >
                  <Youtube size={17} />
                </a>
              </div>
            </div>

            <div className="footer-links">
              <h3 className="footer-heading">Quick Links</h3>
              <nav className="footer-links-list" aria-label="Footer navigation">
                {navItems.map(([label, id]) => (
                  <a href={`#${id}`} key={id} data-testid={`footer-${id}-link`}>
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="footer-contact">
              <h3 className="footer-heading">Reach Us</h3>
              <div className="footer-contact-row footer-address-row">
                <MapPin size={17} />
                <p>
                  Zolambe, Fanaswadi, Near Shree Dattmandir, Dodamarg,
                  Sindhudurg, Maharashtra 416511
                </p>
              </div>
              <a
                href={`tel:${phoneNumber}`}
                className="footer-contact-row"
                data-testid="footer-phone-link"
              >
                <PhoneCall size={17} />
                <span>+91 {phoneNumber}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-contact-row"
                data-testid="footer-whatsapp-link"
              >
                <WhatsAppIcon className="w-[17px] h-[17px] shrink-0" fill="currentColor" />
                <span>WhatsApp: {phoneNumber}</span>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Bagayatdar Farm Stay · Made in Konkan</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
