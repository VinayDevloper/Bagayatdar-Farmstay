import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  Coffee,
  Heart,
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
} from "lucide-react";
import {
  CustomerReviewsSection,
  GoogleMapPanel,
} from "../components/LocationAndReviews";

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

// ONLY authentic photographs from Bagayatdar Farmstay
const galleryImages = [
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/uy8rxc85_Screenshot%202026-09-27%20112057.png",
    alt: "Bagayatdar Farmstay signboard in the warm evening light",
    title: "Our blue signboard",
    caption: "You'll know you have reached.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/9n356unv_Screenshot%202026-09-27%20112022.png",
    alt: "Guests gathered in the traditional open farmstay space",
    title: "Evenings together",
    caption: "Chai and stories after sunset.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/j1jplk41_Screenshot%202026-09-27%20110244.png",
    alt: "Guest beside the Bagayatdar Farmstay sign",
    title: "A warm welcome",
    caption: "Come in, we have been waiting.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/e67aiys4_Screenshot%202026-09-27%20110229.png",
    alt: "Wooden loungers and chairs on the quiet farmstay verandah",
    title: "The verandah",
    caption: "Best seat in the house.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/fi5ahut7_Screenshot%202026-09-27%20110205.png",
    alt: "Green Konkan landscape with a small moss-covered shrine",
    title: "Around the farm",
    caption: "Green hills and a small shrine nearby.",
  },
] as const;

const navItems = [
  ["Story", "story"],
  ["Stay", "stay"],
  ["Gallery", "gallery"],
  ["Videos", "videos"],
  ["Reviews", "reviews"],
  ["Experiences", "experiences"],
  ["Visit", "visit"],
] as const;

type GalleryImage = (typeof galleryImages)[number];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const closeMenu = () => setMenuOpen(false);

  const shareWhatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Check out Bagayatdar Farm Stay in Konkan - a 100-year-old mud house, areca trees and wood-fire meals! ${
      typeof window !== "undefined" ? window.location.origin : ""
    }`
  )}`;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <div className="site-shell" data-testid="home-page">
      <header
        className={`site-header ${isScrolled || menuOpen ? "is-scrolled" : ""}`}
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
            <p className="eyebrow eyebrow-light" data-testid="hero-eyebrow">
              A farm stay in Konkan
            </p>
            <h1 data-testid="hero-heading">
              Stay in a 100-year-old mud house <em>in Konkan.</em>
            </h1>
            <p className="hero-copy" data-testid="hero-description">
              Areca trees, wood-fire food and a lot of quiet. Come for a weekend,
              or stay longer.
            </p>
            <div className="hero-actions" data-testid="hero-actions">
              <a
                className="button button-terracotta"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="hero-book-button"
              >
                Book on WhatsApp <ArrowUpRight size={17} />
              </a>
              <a
                className="button button-outline-light"
                href="#stay"
                data-testid="hero-story-button"
              >
                See the stay <ArrowDownRight size={17} />
              </a>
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
            <a className="text-link" href="#visit" data-testid="story-read-link">
              Know more about us <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* Why Bagayatdar using ONLY authentic Farmstay photos */}
        <section className="way-section section-sand" data-testid="way-section">
          <div className="page-width">
            <div className="section-intro" data-testid="way-intro">
              <div>
                <p className="eyebrow">Why Bagayatdar</p>
                <h2>
                  What you&apos;ll <em>find here</em>
                </h2>
              </div>
            </div>
            <div className="way-grid">
              {[
                [
                  "01",
                  "Old mud cottages",
                  "Thick mud walls, wood and local materials. Simple rooms where you can sleep well.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/e67aiys4_Screenshot%202026-09-27%20110229.png",
                ],
                [
                  "02",
                  "Areca and coconut farm",
                  "Walk through the plantation. Ask us what is growing this season.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/fi5ahut7_Screenshot%202026-09-27%20110205.png",
                ],
                [
                  "03",
                  "Phone-free days",
                  "Put the phone down for a day. Talk, nap, listen to the birds.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/9n356unv_Screenshot%202026-09-27%20112022.png",
                ],
                [
                  "04",
                  "Food from the chulha",
                  "Meals cooked on a wood fire with what the farm and the coast give us. Homely and filling.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/j1jplk41_Screenshot%202026-09-27%20110244.png",
                ],
              ].map(([number, title, copy, image]) => (
                <article
                  className="way-card"
                  key={number}
                  data-testid={`way-card-${number}`}
                >
                  <div className="way-image">
                    <img
                      src={image}
                      alt={title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div className="way-card-body">
                    <span className="card-number">{number}</span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                    <a
                      href="#experiences"
                      data-testid={`way-card-${number}-link`}
                    >
                      Know more <ChevronRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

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
              Ask for rates on WhatsApp <ArrowUpRight size={16} />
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

        {/* Authentic Gallery with Instagram banner */}
        <section
          className="gallery-section section-sand"
          id="gallery"
          data-testid="gallery-section"
        >
          <div className="page-width">
            <div className="section-intro" data-testid="gallery-intro">
              <div>
                <p className="eyebrow">Gallery</p>
                <h2>
                  A few moments <em>from the farm</em>
                </h2>
              </div>
              <p>Photos from us and our guests.</p>
            </div>

            {/* Instagram Banner */}
            <div
              className="gallery-instagram-banner"
              data-testid="gallery-instagram-banner"
            >
              <div className="gallery-instagram-info">
                <div className="instagram-avatar-ring">
                  <Instagram size={20} />
                </div>
                <div>
                  <strong>@bagayatdarfarmstay on Instagram</strong>
                  <small>
                    Daily chulha cooking, farm life and guest reels
                  </small>
                </div>
              </div>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="instagram-follow-btn"
                data-testid="gallery-instagram-follow-btn"
              >
                Follow on Instagram <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <button
                  className={`gallery-tile gallery-tile-${index + 1}`}
                  key={image.src}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  data-testid={`gallery-image-${index + 1}`}
                  aria-label={`Open ${image.title}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <span className="gallery-overlay">
                    <strong>{image.title}</strong>
                    <small>{image.caption}</small>
                  </span>
                </button>
              ))}
            </div>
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
        <div className="page-width footer-grid">
          <div>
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
            <p className="footer-note">Come, stay a while.</p>
          </div>
          <div className="footer-links">
            <span className="eyebrow eyebrow-light">Wander around</span>
            {navItems.map(([label, id]) => (
              <a href={`#${id}`} key={id} data-testid={`footer-${id}-link`}>
                {label}
              </a>
            ))}
          </div>
          <div className="footer-contact">
            <span className="eyebrow eyebrow-light">Reach out</span>
            <a href={`tel:${phoneNumber}`} data-testid="footer-phone-link">
              {phoneNumber}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="footer-whatsapp-link"
            >
              Call / WhatsApp: {phoneNumber}
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-instagram-link"
              data-testid="footer-instagram-link"
            >
              <Instagram size={14} /> Instagram: @bagayatdarfarmstay
            </a>
            <p>Zolambe, Dodamarg, Sindhudurg, Maharashtra</p>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Bagayatdar Farm Stay · Made in Konkan</span>
          <span>
            <Heart size={13} fill="currentColor" /> Zolambe · Sindhudurg
          </span>
        </div>
      </footer>

      {/* Lightbox for Gallery */}
      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          data-testid="gallery-lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedImage(null);
            }
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            data-testid="gallery-lightbox-close"
          >
            <X size={22} />
          </button>
          <div className="lightbox-content">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              referrerPolicy="no-referrer"
              data-testid="gallery-lightbox-image"
            />
            <p>
              {selectedImage.title}{" "}
              <span>— {selectedImage.caption}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
