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
    title: "A sign to slow down",
    caption: "The blue sign that welcomes you home.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/9n356unv_Screenshot%202026-09-27%20112022.png",
    alt: "Guests gathered in the traditional open farmstay space",
    title: "Evenings together",
    caption: "Stories, chai and the soft Konkan night.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/j1jplk41_Screenshot%202026-09-27%20110244.png",
    alt: "Guest beside the Bagayatdar Farmstay sign",
    title: "A warm welcome",
    caption: "The little details make the stay yours.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/e67aiys4_Screenshot%202026-09-27%20110229.png",
    alt: "Wooden loungers and chairs on the quiet farmstay verandah",
    title: "Room to breathe",
    caption: "Unhurried afternoons under a thatched roof.",
  },
  {
    src: "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/fi5ahut7_Screenshot%202026-09-27%20110205.png",
    alt: "Green Konkan landscape with a small moss-covered shrine",
    title: "The land around us",
    caption: "Walk out into a living, rain-washed landscape.",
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
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const closeMenu = () => setMenuOpen(false);

  const shareWhatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Check out Bagayatdar Farm Stay in Konkan — quiet cottages, areca palms & wood-fire meals! ${
      typeof window !== "undefined" ? window.location.origin : ""
    }`
  )}`;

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
      <header className="site-header" data-testid="site-header">
        <div className="header-inner">
          <a
            className="brand-mark"
            href="#top"
            onClick={closeMenu}
            data-testid="brand-home-link"
          >
            <span className="brand-initial">B</span>
            <span>
              <strong>BAGAYATDAR</strong>
              <small>FARM STAY · KONKAN</small>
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
              <PhoneCall size={15} />
              <span>9420983371</span>
            </a>
            <a
              className="button button-dark header-book-button"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="header-book-button"
            >
              Book on WhatsApp <ArrowUpRight size={16} />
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
              Come back to <em>the land.</em>
            </h1>
            <p className="hero-copy" data-testid="hero-description">
              Stay among areca palms, red earth and the kind of quiet you carry
              home.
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
                href="#story"
                data-testid="hero-story-button"
              >
                Discover Bagayatdar <ArrowDownRight size={17} />
              </a>
            </div>

            <div className="hero-bottom-line" data-testid="hero-location">
              <span>
                Scroll to wander <ArrowDownRight size={15} />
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
              Since the soil
              <br />
              <em>remembers</em>
            </span>
          </div>
          <div className="story-copy" data-testid="story-copy">
            <p className="eyebrow">Welcome to Bagayatdar</p>
            <h2>
              A stay shaped by <em>where you are.</em>
            </h2>
            <p>
              Bagayatdar is a small farm stay rooted in the everyday beauty of
              Konkan. Here, mornings begin with the light through the palms,
              afternoons move at the pace of the farm, and dinner is best enjoyed
              while it is still warm from the wood fire.
            </p>
            <p>
              There is no performance of luxury here. Just generous space,
              thoughtful comfort and a place that lets you be fully present.
            </p>
            <a className="text-link" href="#visit" data-testid="story-read-link">
              Read our story <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* The Bagayatdar Way using ONLY authentic Farmstay photos */}
        <section className="way-section section-sand" data-testid="way-section">
          <div className="page-width">
            <div className="section-intro" data-testid="way-intro">
              <div>
                <p className="eyebrow">The Bagayatdar way</p>
                <h2>
                  Not a resort. <em>A way of living.</em>
                </h2>
              </div>
              <p>Four simple reasons to take the longer route.</p>
            </div>
            <div className="way-grid">
              {[
                [
                  "01",
                  "Heritage mud cottages",
                  "Earth, lime, timber and quiet corners made for unhurried days.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/e67aiys4_Screenshot%202026-09-27%20110229.png",
                ],
                [
                  "02",
                  "Areca & spice forest",
                  "Walk beneath a living canopy where every season has its own scent.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/fi5ahut7_Screenshot%202026-09-27%20110205.png",
                ],
                [
                  "03",
                  "A true digital pause",
                  "Trade notifications for bird calls, long conversations and deep sleep.",
                  "https://customer-assets-39nsmqrw.emergentagent.net/job_74382471-2196-4f20-9d51-0ab7307284d2/artifacts/9n356unv_Screenshot%202026-09-27%20112022.png",
                ],
                [
                  "04",
                  "Food from the fire",
                  "Simple, generous meals shaped by the farm, the coast and the season.",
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
                      Find your way in <ChevronRight size={15} />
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
            <p className="eyebrow">Your room in the landscape</p>
            <h2>
              Sleep close <em>to the earth.</em>
            </h2>
            <p>
              Our 3 heritage rooms and cottages comfortably host up to 25 guests
              for slow mornings, afternoon naps and quiet evenings connected to
              the forest outside.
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
                <strong>After 10:00 PM</strong>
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
              View our stays on WhatsApp <ArrowUpRight size={16} />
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
              <p className="eyebrow">The year at Bagayatdar</p>
              <h2>
                Every season <em>has a different story.</em>
              </h2>
            </div>
          </div>
          <div className="season-grid">
            {[
              [
                "June — September",
                "Monsoon",
                "green",
                "When the forest deepens and the rain turns every path into a small adventure.",
              ],
              [
                "October — February",
                "Winter",
                "light",
                "Cool mornings, golden afternoons and the best walks beneath the palms.",
              ],
              [
                "March — May",
                "Summer",
                "slow",
                "Mangoes, long lunches and the soft rhythm of a Konkan summer.",
              ],
            ].map(([date, title, accent, copy]) => (
              <article
                className="season-card"
                key={title}
                data-testid={`season-${title.toLowerCase()}-card`}
              >
                <span>{date}</span>
                <h3>
                  {title} <em>{accent}</em>
                </h3>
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
                <p className="eyebrow">A glimpse of the good life</p>
                <h2>
                  The details <em>stay with you.</em>
                </h2>
              </div>
              <p>
                Real moments from the farmstay, shared by the people who have
                wandered in.
              </p>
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
                    Stories from the areca palms, daily chulha cooking &amp;
                    guest reels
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
              <p className="eyebrow">See the feeling</p>
              <h2>
                Experience Bagayatdar <em>on video.</em>
              </h2>
            </div>
            <p>Take a little piece of Konkan with you before you arrive.</p>
          </div>
          <div className="video-grid">
            <article className="video-card" data-testid="video-card-1">
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/m_KfsUcL9t4"
                  title="Bagayatdar Farmstay Restoration and Tour"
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
                <h3>Bagayatdar Farmstay Restoration &amp; Tour</h3>
                <p>
                  Watch the heartwarming journey of restoring a 100-year-old mud
                  house into an eco-farmstay in Konkan.
                </p>
              </div>
            </article>
            <article className="video-card" data-testid="video-card-2">
              <div className="video-frame">
                <iframe
                  src="https://www.youtube.com/embed/Pnfg8HPzdWM"
                  title="A Day in Konkan Farmstay Experience and Food Forest"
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
                <h3>A Day in Konkan — Farmstay Experience</h3>
                <p>
                  Explore the lush coconut and betel nut plantation, authentic
                  chulivarchi thali and river stream walks.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Live Google Customer Reviews */}
        <CustomerReviewsSection />

        <section
          className="experiences-section section-dark"
          id="experiences"
          data-testid="experiences-section"
        >
          <div className="page-width">
            <div className="section-intro section-intro-light">
              <div>
                <p className="eyebrow eyebrow-light">The good kind of busy</p>
                <h2>
                  Days that leave a mark. <em>Not a trace.</em>
                </h2>
              </div>
              <p>
                Follow your curiosity, or do absolutely nothing. Both are very
                much allowed.
              </p>
            </div>
            <div className="experience-grid">
              {[
                [
                  Waves,
                  "River-side walks",
                  "Follow the stream and listen for the forest moving.",
                ],
                [
                  TreePine,
                  "A farm in motion",
                  "See what is growing, changing and ready to share.",
                ],
                [
                  Utensils,
                  "Cooking the Konkan way",
                  "Gather around the chulha for food with a story.",
                ],
                [
                  Star,
                  "Birds at first light",
                  "Begin slowly, with a cup of tea and a full sky.",
                ],
                [
                  Coffee,
                  "Chulivarchi chai",
                  "A small fire, a hot cup and nowhere else to be.",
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
              <p className="eyebrow">Your next quiet weekend</p>
              <h2>
                Come as you are.
                <br />
                <em>Leave a little lighter.</em>
              </h2>
              <p>
                Find us in Zolambe, Dodamarg (Sindhudurg) — where the Western
                Ghats meet the coast and peaceful quiet hours begin after 10 PM.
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
                  <Share2 size={16} /> Share with Friends on WhatsApp
                </a>
              </div>
            </div>
            <div className="contact-card" data-testid="contact-card">
              <MapPin size={22} />
              <p className="eyebrow">Come find us</p>
              <h3>Zolambe, Fanaswadi</h3>
              <p>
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
                  <span>Instagram: @bagayatdarfarmstay ↗</span>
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
            >
              <span className="brand-initial">B</span>
              <span>
                <strong>BAGAYATDAR</strong>
                <small>FARM STAY · KONKAN</small>
              </span>
            </a>
            <p className="footer-note">A quiet place to return to yourself.</p>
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
          <span>© 2025 Bagayatdar Farm Stay</span>
          <span>
            Made with care in Konkan <Heart size={13} fill="currentColor" />
          </span>
        </div>
      </footer>

      {/* Floating Sticky WhatsApp Pill */}
      <a
        className="whatsapp-sticky"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        data-testid="whatsapp-sticky-btn"
        aria-label="Call or Chat on WhatsApp with Bagayatdar Farmstay: 9420983371"
      >
        <span className="whatsapp-icon">
          <WhatsAppIcon fill="#0f766e" />
        </span>
        <span>
          <strong>CALL / WHATSAPP</strong>
          <small>9420983371</small>
        </span>
        <ArrowUpRight size={17} />
      </a>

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
