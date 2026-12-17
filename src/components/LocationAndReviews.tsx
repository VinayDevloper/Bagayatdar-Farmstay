import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AdvancedMarker,
  ColorScheme,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import {
  ArrowUpRight,
  Compass,
  MapPin,
  Navigation,
  Star,
} from "lucide-react";

const PLACE_SEARCH_QUERY =
  "Bagayatdar Farmstay Zolambe Sindhudurg Maharashtra";
const GOOGLE_MAPS_FALLBACK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  PLACE_SEARCH_QUERY
)}`;
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  PLACE_SEARCH_QUERY
)}&t=&z=15&ie=UTF8&iwloc=A&output=embed`;

interface GuestTestimonial {
  id: string;
  authorName: string;
  stayLabel: string;
  rating: number;
  text: string;
}

const GUEST_TESTIMONIALS: readonly GuestTestimonial[] = [
  {
    id: "dattaram-vaze",
    authorName: "Dattaram Vaze",
    stayLabel: "Stayed at Bagayatdar, Zolambe",
    rating: 5,
    text: "A Truly Beautiful Experience at Bagayatdar Farm Stay, Zolambe! Today, I had the pleasure of visiting Bagayatdar Farm Stay, Zolambe — my native place — and the experience was truly heartwarming and refreshing.",
  },
  {
    id: "yash-yp",
    authorName: "Yash Yp",
    stayLabel: "Stayed at Bagayatdar, Zolambe",
    rating: 5,
    text: "Must Go :) Bagayatdar Farmstay is a truly beautiful escape into authentic Konkan life. Run by Omkar Gawade and his brother Suraj Gawade, the place offers a rare blend of warm hospitality, heritage, nature...",
  },
  {
    id: "mauli",
    authorName: "Mauli",
    stayLabel: "Stayed at Bagayatdar, Zolambe",
    rating: 5,
    text: "Our 2 days stay at Bagayatdar Farmstay was truly refreshing and memorable. 100 years old Bagayatdar farmstay MudHouse surrounded by greenery, making it an ideal escape from the hustle of city life.",
  },
  {
    id: "preity-gurjar",
    authorName: "Preity Gurjar",
    stayLabel: "Stayed at Bagayatdar, Zolambe",
    rating: 5,
    text: "Farm house surrounded by Areca nut & coconut plantation nestled in the dense lush green hills of western ghats. Sounds only of rains, birds, reptiles & silence of forest literally rejuvenate my soul.",
  },
  {
    id: "gautam-wakharkar",
    authorName: "Gautam Wakharkar",
    stayLabel: "Stayed at Bagayatdar, Zolambe",
    rating: 5,
    text: "We had wonderful offbeat stay experience at Bagayatdar farm stay... Zolambe village is set in the Sahyadri side of Konkan... while traveller's flock to the beach towns like Malvan, Vengurla, Shiroda...",
  },
];

export interface BagayatdarPlaceData {
  id: string | null;
  displayName: string;
  formattedAddress: string | null;
  location: { lat: number; lng: number } | null;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsURI: string | null;
}

export type PlacesStatus =
  | "disabled"
  | "loading"
  | "ready"
  | "empty"
  | "error";

interface PlacesContextValue {
  status: PlacesStatus;
  place: BagayatdarPlaceData | null;
  hasMapsApiKey: boolean;
  retry: () => void;
}

const PlacesContext = createContext<PlacesContextValue>({
  status: "disabled",
  place: null,
  hasMapsApiKey: false,
  retry: () => {},
});

export function useBagayatdarPlace() {
  return useContext(PlacesContext);
}

function isQuotaError(err: unknown): boolean {
  const text =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === "object" && err !== null
        ? JSON.stringify(err)
        : String(err);
  return (
    text.includes("429") ||
    text.includes("RESOURCE_EXHAUSTED") ||
    text.includes("OVER_QUERY_LIMIT") ||
    text.includes("Quota")
  );
}

function PlacesDataLoader({ children }: { children: ReactNode }) {
  const placesLib = useMapsLibrary("places");
  const isPlacesReady = Boolean(placesLib);

  const [status, setStatus] = useState<PlacesStatus>("loading");
  const [place, setPlace] = useState<BagayatdarPlaceData | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const inFlightRef = useRef(false);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    const onQuotaOrAuthFailure = () => {
      if (!isMountedRef.current) return;
      inFlightRef.current = false;
      setStatus("error");
    };
    window.addEventListener("gmp-quota-exceeded", onQuotaOrAuthFailure);
    return () => {
      window.removeEventListener("gmp-quota-exceeded", onQuotaOrAuthFailure);
    };
  }, []);

  useEffect(() => {
    if (isPlacesReady) return;
    const timer = window.setTimeout(() => {
      if (!isMountedRef.current || isPlacesReady) return;
      setStatus("error");
    }, 8000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isPlacesReady, retryCount]);

  const retry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    inFlightRef.current = false;
    setStatus("loading");
    setRetryCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!isPlacesReady || !placesLib) return;

    const requestKey = `${PLACE_SEARCH_QUERY}#${retryCount}`;
    if (inFlightRef.current || lastFetchedKeyRef.current === requestKey) {
      return;
    }

    inFlightRef.current = true;
    lastFetchedKeyRef.current = requestKey;
    setStatus("loading");

    placesLib.Place.searchByText({
      textQuery: PLACE_SEARCH_QUERY,
      fields: [
        "id",
        "displayName",
        "formattedAddress",
        "location",
        "rating",
        "userRatingCount",
        "googleMapsURI",
      ],
      maxResultCount: 1,
      language: "en",
      region: "IN",
    })
      .then((response) => {
        if (!isMountedRef.current) return;

        const firstPlace = response?.places?.[0];
        if (!firstPlace) {
          setPlace(null);
          setStatus("empty");
          return;
        }

        setPlace({
          id: firstPlace.id ?? null,
          displayName: firstPlace.displayName || "Bagayatdar Farm Stay",
          formattedAddress: firstPlace.formattedAddress ?? null,
          location: firstPlace.location
            ? {
                lat: firstPlace.location.lat(),
                lng: firstPlace.location.lng(),
              }
            : null,
          rating: typeof firstPlace.rating === "number" ? firstPlace.rating : null,
          userRatingCount:
            typeof firstPlace.userRatingCount === "number"
              ? firstPlace.userRatingCount
              : null,
          googleMapsURI: firstPlace.googleMapsURI ?? null,
        });
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
        if (!isMountedRef.current) return;
        setStatus("error");
      })
      .finally(() => {
        inFlightRef.current = false;
      });
  }, [isPlacesReady, placesLib, retryCount]);

  return (
    <PlacesContext.Provider
      value={{
        status,
        place,
        hasMapsApiKey: true,
        retry,
      }}
    >
      {children}
    </PlacesContext.Provider>
  );
}

export function BagayatdarPlacesProvider({
  hasMapsApiKey,
  children,
}: {
  hasMapsApiKey: boolean;
  children: ReactNode;
}) {
  if (!hasMapsApiKey) {
    return (
      <PlacesContext.Provider
        value={{
          status: "disabled",
          place: null,
          hasMapsApiKey: false,
          retry: () => {},
        }}
      >
        {children}
      </PlacesContext.Provider>
    );
  }

  return <PlacesDataLoader>{children}</PlacesDataLoader>;
}

function StarRow({ rating }: { rating: number }) {
  const rounded = Math.round(rating);
  return (
    <span
      className="review-stars"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rounded;
        return (
          <Star
            key={index}
            size={14}
            fill={filled ? "currentColor" : "none"}
            className={filled ? "star-filled" : "star-empty"}
          />
        );
      })}
    </span>
  );
}

const AVATAR_TONES = [
  "avatar-tone-1",
  "avatar-tone-2",
  "avatar-tone-3",
  "avatar-tone-4",
  "avatar-tone-5",
] as const;

function TestimonialAvatar({ name, index }: { name: string; index: number }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <span
      className={`review-avatar-fallback ${AVATAR_TONES[index % AVATAR_TONES.length]}`}
      aria-hidden="true"
    >
      {initials || "G"}
    </span>
  );
}

function ReviewMarqueeCard({
  item,
  index,
  isDuplicate = false,
}: {
  item: GuestTestimonial;
  index: number;
  isDuplicate?: boolean;
}) {
  return (
    <article
      className="review-card"
      data-testid={isDuplicate ? undefined : `review-card-${item.id}`}
      aria-hidden={isDuplicate || undefined}
    >
      <blockquote className="review-quote">
        <p>{item.text}</p>
      </blockquote>

      <div className="review-author">
        <TestimonialAvatar name={item.authorName} index={index} />
        <div className="review-author-info">
          <StarRow rating={item.rating} />
          <strong className="review-author-name">{item.authorName}</strong>
          <span className="review-meta">{item.stayLabel}</span>
        </div>
      </div>
    </article>
  );
}

const LEFT_COLUMN_REVIEWS: readonly { item: GuestTestimonial; index: number }[] =
  [0, 1, 2, 3, 4].map((index) => ({
    item: GUEST_TESTIMONIALS[index],
    index,
  }));

const RIGHT_COLUMN_REVIEWS: readonly {
  item: GuestTestimonial;
  index: number;
}[] = [2, 3, 4, 0, 1].map((index) => ({
  item: GUEST_TESTIMONIALS[index],
  index,
}));

export function CustomerReviewsSection() {
  const { place } = useBagayatdarPlace();
  const mapsPlaceUrl = place?.googleMapsURI || GOOGLE_MAPS_FALLBACK_URL;

  return (
    <section
      className="reviews-section section-sand"
      id="reviews"
      data-testid="reviews-section"
    >
      <div className="page-width reviews-split-layout">
        <div className="reviews-left-col">
          <p className="eyebrow">Guest reviews</p>
          <h2>
            What our
            <br />
            <em>guests say</em>
          </h2>

          <div className="reviews-summary-box" data-testid="reviews-summary">
            <div className="reviews-summary-score">
              <strong className="reviews-big-rating">5.0</strong>
              <div>
                <StarRow rating={5} />
                <span className="reviews-count-line">
                  5.0 on Google · Zolambe
                </span>
              </div>
            </div>
            <a
              href={mapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link reviews-maps-cta"
              data-testid="reviews-google-link"
            >
              View location on Google Maps <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="reviews-marquee-stage" data-testid="reviews-grid">
          <div className="reviews-marquee-col">
            <div className="reviews-marquee-track reviews-marquee-up">
              <div className="reviews-marquee-group">
                {LEFT_COLUMN_REVIEWS.map(({ item, index }) => (
                  <ReviewMarqueeCard
                    key={`col1-a-${item.id}`}
                    item={item}
                    index={index}
                  />
                ))}
              </div>
              <div className="reviews-marquee-group" aria-hidden="true">
                {LEFT_COLUMN_REVIEWS.map(({ item, index }) => (
                  <ReviewMarqueeCard
                    key={`col1-b-${item.id}`}
                    item={item}
                    index={index}
                    isDuplicate
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="reviews-marquee-col reviews-marquee-col-secondary">
            <div className="reviews-marquee-track reviews-marquee-down">
              <div className="reviews-marquee-group">
                {RIGHT_COLUMN_REVIEWS.map(({ item, index }) => (
                  <ReviewMarqueeCard
                    key={`col2-a-${item.id}`}
                    item={item}
                    index={index}
                    isDuplicate
                  />
                ))}
              </div>
              <div className="reviews-marquee-group" aria-hidden="true">
                {RIGHT_COLUMN_REVIEWS.map(({ item, index }) => (
                  <ReviewMarqueeCard
                    key={`col2-b-${item.id}`}
                    item={item}
                    index={index}
                    isDuplicate
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InteractiveMapCanvas({
  place,
}: {
  place: BagayatdarPlaceData;
}) {
  const location = place.location!;
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);
  const [camera, setCamera] = useState<{
    center: { lat: number; lng: number };
    zoom: number;
  }>({
    center: location,
    zoom: 15,
  });

  useEffect(() => {
    setCamera({ center: location, zoom: 15 });
  }, [location.lat, location.lng]);

  return (
    <div className="map-canvas-shell">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        colorScheme={ColorScheme.LIGHT}
        internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
        center={camera.center}
        zoom={camera.zoom}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        onCameraChanged={(ev) => {
          setCamera({
            center: ev.detail.center,
            zoom: ev.detail.zoom,
          });
        }}
        className="google-map-element"
      >
        <AdvancedMarker
          ref={markerRef}
          position={location}
          title={place.displayName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#c05621"
            borderColor="#1b4332"
            glyphColor="#ffffff"
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            onCloseClick={() => setInfoOpen(false)}
            maxWidth={260}
          >
            <div className="map-infowindow">
              <strong>{place.displayName}</strong>
              {place.formattedAddress && <p>{place.formattedAddress}</p>}
              {place.rating !== null && (
                <span className="map-infowindow-rating">
                  ★ {place.rating.toFixed(1)}
                  {place.userRatingCount !== null
                    ? ` (${place.userRatingCount})`
                    : ""}
                </span>
              )}
              <a
                href={place.googleMapsURI || GOOGLE_MAPS_FALLBACK_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
      <button
        type="button"
        className="map-recenter-btn"
        onClick={() => setCamera({ center: location, zoom: 15 })}
        aria-label="Center map on Bagayatdar Farm Stay"
      >
        <Compass size={14} /> Center Pin
      </button>
    </div>
  );
}

export function GoogleMapPanel() {
  const { status, place, hasMapsApiKey } = useBagayatdarPlace();

  const mapsOpenUrl = place?.googleMapsURI || GOOGLE_MAPS_FALLBACK_URL;
  const directionsUrl = place?.location
    ? `https://www.google.com/maps/dir/?api=1&destination=${place.location.lat},${place.location.lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        PLACE_SEARCH_QUERY
      )}`;

  const displayAddress =
    place?.formattedAddress ||
    "Zolambe, Fanaswadi, Near Shree Dattmandir, Dodamarg, Sindhudurg, Maharashtra 416511";

  return (
    <div className="visit-map-panel" data-testid="visit-map-panel">
      <div className="visit-map-topbar">
        <div className="visit-map-heading-stack">
          <span className="visit-map-eyebrow">Location · Zolambe, Dodamarg</span>
          <div className="visit-map-heading">
            <MapPin size={16} />
            <span>{displayAddress}</span>
          </div>
        </div>
        <div className="visit-map-actions">
          <a
            href={mapsOpenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-secondary-link"
          >
            Open in Maps <ArrowUpRight size={14} />
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-action-link"
            data-testid="map-directions-link"
          >
            <Navigation size={14} /> Get Directions
          </a>
        </div>
      </div>

      <div className="visit-map-frame">
        {hasMapsApiKey && status === "ready" && place?.location ? (
          <InteractiveMapCanvas place={place} />
        ) : status === "loading" && hasMapsApiKey ? (
          <div className="map-fallback-state">
            <span>Loading interactive Konkan map…</span>
          </div>
        ) : (
          <iframe
            src={GOOGLE_MAPS_EMBED_URL}
            title="Bagayatdar Farm Stay — Zolambe, Dodamarg, Sindhudurg Map"
            className="google-map-embed-iframe"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        )}
      </div>

      <div className="visit-map-footer-grid">
        <div className="visit-map-meta-cell">
          <span>Nearest Rail</span>
          <strong>Sawantwadi Road &amp; Thivim</strong>
        </div>
        <div className="visit-map-meta-cell">
          <span>Nearest Airport</span>
          <strong>Manohar Intl. (Mopa / GOX)</strong>
        </div>
        <div className="visit-map-meta-cell">
          <span>Timings</span>
          <strong>Check-in 12 PM · Check-out 10 AM · Quiet hours 10 PM</strong>
        </div>
      </div>

      <div className="visit-map-help-strip">
        <p>
          Lost on the way?{" "}
          <a href="tel:9420983371">Call</a> or{" "}
          <a
            href="https://wa.me/919420983371"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>{" "}
          and we will guide you.
        </p>
      </div>
    </div>
  );
}
