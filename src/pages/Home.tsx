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

function WhatsAppIcon({
  fill = "currentColor",
  size = 20,
}: {
  fill?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={fill}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.031 2C6.516 2 2.029 6.488 2.029 12.003c0 1.838.498 3.565 1.365 5.048L2 22l5.083-1.332A9.97 9.97 0 0 0 12.031 22C17.546 22 22.03 17.514 22.03 12.003 22.03 6.488 17.546 2 12.031 2zm0 18.239a8.21 8.21 0 0 1-4.225-1.168l-.303-.18-3.024.793.807-2.949-.197-.314a8.214 8.214 0 0 1-1.258-4.418c0-4.544 3.696-8.24 8.24-8.24 4.544 0 8.24 3.696 8.24 8.24 0 4.544-3.696 8.24-8.24 8.24zm4.518-6.177c-.248-.124-1.464-.722-1.691-.805-.227-.082-.393-.124-.558.124-.165.248-.64.805-.784.97-.145.165-.289.186-.537.062-.248-.124-1.047-.386-1.994-1.23-.737-.657-1.235-1.47-1.38-1.718-.145-.248-.015-.382.109-.505.111-.111.248-.289.372-.434.124-.145.165-.248.248-.413.082-.165.041-.31-.021-.434-.062-.124-.558-1.343-.765-1.84-.201-.483-.406-.417-.558-.425l-.475-.008c-.165 0-.434.062-.661.31-.227.248-.868.848-.868 2.067s.888 2.397 1.012 2.562c.124.165 1.748 2.669 4.234 3.742.592.255 1.054.408 1.414.522.595.189 1.137.162 1.565.098.477-.071 1.464-.599 1.671-1.178.207-.579.207-1.074.145-1.178-.062-.104-.227-.165-.475-.289z" />
    </svg>
  );
}

// Click-to-load YouTube Facade: avoids ~1.5MB of YouTube scripts on initial load
function VideoFacade({
  videoId,
  title,
  badge,
  fallbackSrc,
}: {
  videoId: string;
  title: string;
  badge: string;
  fallbackSrc: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
  );

  if (loaded) {
    return (
      <div className="video-frame">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video-frame">
      <button
        type="button"
        className="video-facade-btn"
        onClick={() => setLoaded(true)}
        aria-label={`Play video: ${title}`}
      >
        <img
          src={imgSrc}
          alt={title}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
          }}
        />
        <span className="video-scrim">
          <span className="video-play-circle">
            <Play size={22} fill="currentColor" style={{ marginLeft: 2 }} />
          </span>
        </span>
        <span className="video-badge">
          <Play size={12} fill="currentColor" /> {badge}
        </span>
      </button>
    </div>
  );
}

const phoneNumber = "9420983371";
const formattedPhone = "94209 83371";
const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(
  "Hello Bagayatdar Farmstay, I would like to enquire about a stay."
)}`;
const instagramUrl = "https://www.instagram.com/bagayatdarfarmstay/?hl=en";

const shareWhatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
  "Check out Bagayatdar Farm Stay in Konkan — quiet cottages, areca palms & wood-fire meals! Look at this: https://ais-pre-4spw36gbwtcga6baom34yi-37577800825.asia-southeast1.run.app"
)}`;

// Optimized local WebP assets (total 273 KB across all 5 authentic photos)
const galleryImages = [
  {
    src: "/images/signboard.webp",
    alt: "Bagayatdar Farmstay signboard in the warm evening light",
    title: "A sign to slow down",
    caption: "The blue sign that welcomes you home.",
  },
  {
    src: "/images/evenings.webp",
    alt: "Guests gathered in the traditional open farmstay space",
    title: "Evenings together",
    caption: "Stories, chai and the soft Konkan night.",
  },
  {
    src: "/images/welcome.webp",
    alt: "Guest beside the Bagayatdar Farmstay sign",
    title: "A warm welcome",
    caption: "The little details make the stay yours.",
  },
  {
    src: "/images/verandah.webp",
    alt: "Wooden loungers and chairs on the quiet farmstay verandah",
    title: "Room to breathe",
    caption: "Unhurried afternoons under a thatched roof.",
  },
  {
    src: "/images/landscape.webp",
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
  ["Visit", "visit"],
] as const;

type GalleryImage = (typeof galleryImages)[number];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  return (
    <div className="site-shell" data-testid="home-page">
      {/* 3-Zone Top Bar */}
      <header className="site-header" data-testid="site-header">
        <div className="header-inner">
          <a
            className="brand-mark"
            href="#top"
            onClick={closeMenu}
            data-testid="brand-home-link"
          >
            <span className="brand-initial" aria-hidden="true">
              B
            </span>
            <span>BAGAYATDAR</span>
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
            <div className="mobile-drawer-actions">
              <a
                className="mobile-drawer-btn"
                style={{ background: "#0f766e", color: "#fff" }}
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                <WhatsAppIcon size={17} /> Chat on WhatsApp ({formattedPhone})
              </a>
              <a
                className="mobile-drawer-btn"
                style={{
                  border: "1px solid rgba(27, 67, 50, 0.25)",
                  color: "#1b4332",
                }}
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                <Instagram size={16} /> @bagayatdarfarmstay
              </a>
            </div>
          </nav>

          <div className="header-actions">
            <a
              className="header-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="header-book-button"
            >
              Book Stay <ArrowUpRight size={15} />
            </a>
            <button
              className="menu-button"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              data-testid="mobile-menu-button"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Split Editorial Hero (Fast LCP, Crisp Authentic Framing) */}
        <section className="hero-section" data-testid="hero-section">
          <div className="page-width hero-grid">
            <div className="hero-text-col">
              <p className="eyebrow eyebrow-light" data-testid="hero-eyebrow">
                Zolambe, Sindhudurg · Konkan Farm Stay
              </p>
              <h1 data-testid="hero-heading">
                Come back to <em>the land.</em>
              </h1>
              <p className="hero-copy" data-testid="hero-description">
                Stay among areca palms, red earth and the kind of quiet you
                carry home.
              </p>
              <div className="hero-actions" data-testid="hero-actions">
                <a
                  className="button button-terracotta"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="hero-book-button"
                >
                  Book via WhatsApp <ArrowUpRight size={17} />
                </a>
                <a
                  className="button button-outline-light"
                  href="#story"
                  data-testid="hero-story-button"
                >
                  Explore the stay <ArrowDownRight size={17} />
                </a>
              </div>
              <div className="hero-meta-strip" data-testid="hero-location">
                <span>18° 20&apos; N · 73° 55&apos; E</span>
                <span className="hero-meta-sep" aria-hidden="true">
                  /
                </span>
                <span>Western Ghats, Maharashtra</span>
                <span className="hero-meta-sep" aria-hidden="true">
                  /
                </span>
                <span>Direct family host</span>
              </div>
            </div>

            <div className="hero-media-col">
              <div className="hero-frame-primary">
                <img
                  src="/images/signboard.webp"
                  alt="Hand-painted Bagayatdar Farmstay wooden signboard against terracotta mud pillars"
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="hero-frame-secondary-stack">
                <div className="hero-frame-secondary">
                  <img
                    src="/images/landscape.webp"
                    alt="Lush green Konkan landscape and moss-covered shrine in Zolambe"
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="hero-caption-card">
                  <strong>Unhurried Konkan living</strong>
                  <span>
                    Heritage mud cottages, wood-fired meals, and forest trails
                    near Sawantwadi.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section
          className="story-section page-width section-grid lazy-section"
          id="story"
          data-testid="story-section"
        >
          <div data-testid="story-image">
            <div className="media-frame">
              <img
                src="/images/landscape.webp"
                alt="Green Konkan landscape with a small moss-covered shrine"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="media-caption-bar">
              <span>Zolambe · Since the soil remembers</span>
              <span>Rain-washed foothills</span>
            </div>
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
              Plan your visit <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* The Bagayatdar Way */}
        <section
          className="way-section section-sand lazy-section"
          data-testid="way-section"
        >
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
                  "/images/verandah.webp",
                ],
                [
                  "02",
                  "Areca & spice forest",
                  "Walk beneath a living canopy where every season has its own scent.",
                  "/images/landscape.webp",
                ],
                [
                  "03",
                  "A true digital pause",
                  "Trade notifications for bird calls, long conversations and deep sleep.",
                  "/images/evenings.webp",
                ],
                [
                  "04",
                  "Konkan warmth & hospitality",
                  "Generous homemade meals and heartfelt family warmth from the moment you arrive.",
                  "/images/welcome.webp",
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
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="way-card-body">
                    <span className="card-number">{number}.</span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                    <a
                      href="#experiences"
                      data-testid={`way-card-${number}-link`}
                    >
                      Explore experiences <ChevronRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stay */}
        <section
          className="stay-section page-width section-grid lazy-section"
          id="stay"
          data-testid="stay-section"
        >
          <div className="stay-copy" data-testid="stay-copy">
            <p className="eyebrow">Your room in the landscape</p>
            <h2>
              Sleep close <em>to the earth.</em>
            </h2>
            <p>
              Our cottages are made for slow mornings, afternoon naps and
              evenings that stretch a little longer. Natural materials keep the
              rooms cool, quiet and connected to the forest outside.
            </p>
            <div className="stay-details">
              <span>
                <Wind size={17} /> Natural airflow
              </span>
              <span>
                <Leaf size={17} /> Local materials
              </span>
              <span>
                <Coffee size={17} /> Farm breakfast
              </span>
            </div>
            <a
              className="text-link"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="stay-book-link"
            >
              Check cottage availability <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="stay-image-col" data-testid="stay-image">
            <div className="media-frame">
              <img
                src="/images/verandah.webp"
                alt="Quiet mud cottage verandah with wooden loungers under thatched roof"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="media-caption-bar">
              <span>Verandah & thatched roof</span>
              <span>Stay slow</span>
            </div>
          </div>
        </section>

        {/* Seasons */}
        <section
          className="season-section page-width lazy-section"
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

        {/* Gallery */}
        <section
          className="gallery-section section-sand lazy-section"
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

            <div
              className="gallery-instagram-row"
              data-testid="gallery-instagram-banner"
            >
              <div className="gallery-instagram-info">
                <div className="instagram-icon-box" aria-hidden="true">
                  <Instagram size={19} />
                </div>
                <div>
                  <strong>@bagayatdarfarmstay</strong>
                  <small>
                    Daily glimpses from the palms, wood-fire cooking & guest
                    stories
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
                View on Instagram <ArrowUpRight size={15} />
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
                  aria-label={`Open photo: ${image.title}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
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

        {/* Videos (Fast Click-to-Load Facade) */}
        <section
          className="videos-section page-width lazy-section"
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
              <VideoFacade
                videoId="m_KfsUcL9t4"
                title="Bagayatdar Farmstay Restoration and Tour"
                badge="Film 01"
                fallbackSrc="/images/verandah.webp"
              />
              <div className="video-copy">
                <h3>Bagayatdar Farmstay Restoration & Tour</h3>
                <p>
                  Watch the heartwarming journey of restoring a 100-year-old mud
                  house into an eco-farmstay in Konkan.
                </p>
              </div>
            </article>
            <article className="video-card" data-testid="video-card-2">
              <VideoFacade
                videoId="Pnfg8HPzdWM"
                title="A Day in Konkan Farmstay Experience and Food Forest"
                badge="Film 02"
                fallbackSrc="/images/landscape.webp"
              />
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

        {/* Experiences */}
        <section
          className="experiences-section section-dark lazy-section"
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
                    <ExperienceIcon size={24} aria-hidden="true" />
                    <h3>{title as string}</h3>
                    <p>{copy as string}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Visit */}
        <section
          className="visit-section page-width lazy-section"
          id="visit"
          data-testid="visit-section"
        >
          <div className="visit-copy">
            <p className="eyebrow">Your next quiet weekend</p>
            <h2>
              Come as you are.
              <br />
              <em>Leave a little lighter.</em>
            </h2>
            <p>
              Find us in Zolambe, Sindhudurg — where the Western Ghats meet the
              coast and the evenings arrive with the sound of crickets.
            </p>
            <div className="visit-actions">
              <a
                className="button button-terracotta"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="visit-book-button"
              >
                Book via WhatsApp <ArrowUpRight size={17} />
              </a>
              <a
                className="text-link"
                href={`tel:${phoneNumber}`}
                data-testid="visit-phone-link"
              >
                <PhoneCall size={15} /> Call {formattedPhone}
              </a>
              <a
                className="text-link"
                href={shareWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Share2 size={15} /> Share on WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-card" data-testid="contact-card">
            <div className="contact-card-header">
              <div>
                <p className="eyebrow">Come find us</p>
                <h3>Zolambe, Fanaswadi</h3>
              </div>
              <MapPin size={22} aria-hidden="true" />
            </div>
            <p>
              Near Shree Dattmandir
              <br />
              Sawantwadi, Sindhudurg
              <br />
              Maharashtra
            </p>
            <div className="contact-links">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-link-row"
                data-testid="contact-whatsapp-link"
              >
                <WhatsAppIcon size={17} />
                <span>WhatsApp: {formattedPhone}</span>
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-link-row"
                data-testid="contact-instagram-link"
              >
                <Instagram size={17} />
                <span>@bagayatdarfarmstay</span>
              </a>
            </div>
          </div>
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
              <span className="brand-initial" aria-hidden="true">
                B
              </span>
              <span>BAGAYATDAR</span>
            </a>
            <p className="footer-note">
              A quiet Konkan farm stay rooted in mud cottages, areca palms, and
              wood-fire hospitality.
            </p>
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
              Call: {formattedPhone}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="footer-whatsapp-link"
            >
              WhatsApp Enquiry
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-testid="footer-instagram-link"
            >
              @bagayatdarfarmstay
            </a>
            <p>Zolambe, Sindhudurg, Maharashtra</p>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2025 Bagayatdar Farm Stay</span>
          <span>
            Made with care in Konkan <Heart size={13} fill="currentColor" />
          </span>
        </div>
      </footer>

      {/* Modernized Floating Contact Dock (Call + WhatsApp) */}
      <div className="floating-contact-dock" role="region" aria-label="Quick contact">
        <a
          className="dock-call-btn"
          href={`tel:${phoneNumber}`}
          aria-label={`Call ${formattedPhone}`}
          title={`Call ${formattedPhone}`}
          data-testid="sticky-call-btn"
        >
          <PhoneCall size={17} />
        </a>
        <a
          className="dock-whatsapp-btn"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          data-testid="whatsapp-sticky-btn"
          aria-label={`Chat on WhatsApp with Bagayatdar Farmstay (${formattedPhone})`}
        >
          <span className="dock-wa-badge" aria-hidden="true">
            <WhatsAppIcon size={17} />
          </span>
          <span className="dock-wa-text">
            <span className="dock-wa-label">WhatsApp</span>
            <span className="dock-wa-number">{formattedPhone}</span>
          </span>
          <ArrowUpRight size={15} className="dock-wa-arrow" aria-hidden="true" />
        </a>
      </div>

      {/* Lightbox for Gallery */}
      {selectedImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
          data-testid="gallery-lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedImage(null);
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
            data-testid="gallery-lightbox-close"
          >
            <X size={20} />
          </button>
          <div className="lightbox-content">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              decoding="async"
              referrerPolicy="no-referrer"
              data-testid="gallery-lightbox-image"
            />
            <p>
              {selectedImage.title} <span>— {selectedImage.caption}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
