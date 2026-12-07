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
  RefreshCw,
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

export interface PlaceReviewItem {
  id: string;
  authorName: string;
  authorUri: string | null;
  authorPhotoUri: string | null;
  rating: number | null;
  relativeTime: string | null;
  text: string;
  googleMapsUri: string | null;
}

export interface BagayatdarPlaceData {
  id: string | null;
  displayName: string;
  formattedAddress: string | null;
  location: { lat: number; lng: number } | null;
  rating: number | null;
  userRatingCount: number | null;
  googleMapsURI: string | null;
  reviews: PlaceReviewItem[];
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
  errorMessage: string | null;
  hasMapsApiKey: boolean;
  retry: () => void;
}

const PlacesContext = createContext<PlacesContextValue>({
  status: "disabled",
  place: null,
  errorMessage: null,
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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
      setErrorMessage("Live Google Maps service unavailable right now.");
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
      setErrorMessage("Google Maps library timed out while loading.");
      setStatus("error");
    }, 8000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isPlacesReady, retryCount]);

  const retry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    inFlightRef.current = false;
    setErrorMessage(null);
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
    setErrorMessage(null);

    placesLib.Place.searchByText({
      textQuery: PLACE_SEARCH_QUERY,
      fields: [
        "id",
        "displayName",
        "formattedAddress",
        "location",
        "rating",
        "userRatingCount",
        "reviews",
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

        const mappedReviews: PlaceReviewItem[] = (firstPlace.reviews ?? [])
          .filter((rev) => Boolean(rev.text || rev.originalText || rev.rating))
          .map((rev, idx) => ({
            id: `${firstPlace.id ?? "place"}-rev-${idx}`,
            authorName: rev.authorAttribution?.displayName || "Guest",
            authorUri: rev.authorAttribution?.uri ?? null,
            authorPhotoUri: rev.authorAttribution?.photoURI ?? null,
            rating: typeof rev.rating === "number" ? rev.rating : null,
            relativeTime: rev.relativePublishTimeDescription ?? null,
            text: (rev.text || rev.originalText || "").trim(),
            googleMapsUri: rev.googleMapsURI ?? null,
          }));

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
          reviews: mappedReviews,
        });
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
        if (!isMountedRef.current) return;
        setErrorMessage(
          "Could not load live Google place details right now."
        );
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
        errorMessage,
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
          errorMessage: null,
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

function ReviewAvatar({
  name,
  photoUri,
}: {
  name: string;
  photoUri: string | null;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  if (photoUri && !imgFailed) {
    return (
      <img
        src={photoUri}
        alt={name}
        className="review-avatar-img"
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <span className="review-avatar-fallback" aria-hidden="true">
      {initials || "G"}
    </span>
  );
}

function ReviewCard({
  review,
  fallbackMapsUrl,
}: {
  review: PlaceReviewItem;
  fallbackMapsUrl: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 220;
  const visibleText =
    isLong && !expanded
      ? `${review.text.slice(0, 220).trimEnd()}…`
      : review.text;

  return (
    <article className="review-card" data-testid={`review-card-${review.id}`}>
      <div className="review-card-top">
        <div className="review-author">
          <ReviewAvatar
            name={review.authorName}
            photoUri={review.authorPhotoUri}
          />
          <div>
            {review.authorUri ? (
              <a
                href={review.authorUri}
                target="_blank"
                rel="noopener noreferrer"
                className="review-author-name"
              >
                {review.authorName}
              </a>
            ) : (
              <strong className="review-author-name">
                {review.authorName}
              </strong>
            )}
            {review.relativeTime && (
              <span className="review-meta">{review.relativeTime}</span>
            )}
          </div>
        </div>
        {review.rating !== null && (
          <div className="review-rating-group">
            <StarRow rating={review.rating} />
            <span className="review-score-num">
              {review.rating.toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {review.text ? (
        <blockquote className="review-quote">
          <p>{visibleText}</p>
          {isLong && (
            <button
              type="button"
              className="review-expand-btn"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </blockquote>
      ) : (
        <p className="review-rating-only">Rated on Google Maps</p>
      )}

      <div className="review-card-footer">
        <span className="review-google-source">Posted on Google</span>
        <a
          href={review.googleMapsUri || fallbackMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="review-source-link"
        >
          View <ArrowUpRight size={13} />
        </a>
      </div>
    </article>
  );
}

export function CustomerReviewsSection() {
  const { status, place, errorMessage, retry } = useBagayatdarPlace();
  const mapsPlaceUrl = place?.googleMapsURI || GOOGLE_MAPS_FALLBACK_URL;

  return (
    <section
      className="reviews-section section-sand"
      id="reviews"
      data-testid="reviews-section"
    >
      <div className="page-width">
        <div className="reviews-header">
          <div>
            <p className="eyebrow">Guest reviews · Google Maps</p>
            <h2>
              Words carried home <em>from Zolambe.</em>
            </h2>
          </div>

          <div className="reviews-summary-box" data-testid="reviews-summary">
            {status === "ready" && place?.rating !== null && place ? (
              <>
                <div className="reviews-summary-score">
                  <strong className="reviews-big-rating">
                    {place.rating.toFixed(1)}
                  </strong>
                  <div>
                    <StarRow rating={place.rating} />
                    <span className="reviews-count-line">
                      {place.userRatingCount !== null
                        ? `${place.userRatingCount} Google reviews`
                        : "Verified Google rating"}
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
                  Read all on Google <ArrowUpRight size={15} />
                </a>
              </>
            ) : (
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link reviews-maps-cta"
                data-testid="reviews-google-link"
              >
                View reviews on Google Maps <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        {status === "loading" && (
          <div
            className="reviews-grid"
            aria-label="Loading guest reviews"
            data-testid="reviews-loading"
          >
            {[0, 1, 2].map((item) => (
              <div className="review-card review-skeleton" key={item}>
                <div className="skeleton-line skeleton-short" />
                <div className="skeleton-line skeleton-full" />
                <div className="skeleton-line skeleton-full" />
                <div className="skeleton-line skeleton-mid" />
              </div>
            ))}
          </div>
        )}

        {status === "ready" && place && place.reviews.length > 0 && (
          <div className="reviews-grid" data-testid="reviews-grid">
            {place.reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                fallbackMapsUrl={mapsPlaceUrl}
              />
            ))}
          </div>
        )}

        {(status === "empty" ||
          status === "disabled" ||
          (status === "ready" && (!place || place.reviews.length === 0))) && (
          <div className="reviews-empty-card" data-testid="reviews-empty">
            <div className="reviews-empty-copy">
              <span className="reviews-empty-stars" aria-hidden="true">
                ★★★★★
              </span>
              <strong>Verified Guest Stories on Google Maps</strong>
              <p>
                Read verified guest experiences and photos from travelers who
                stayed at Bagayatdar Farm Stay, Zolambe (Dodamarg).
              </p>
            </div>
            <div className="reviews-error-actions">
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-dark"
              >
                Read Guest Reviews on Google <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="reviews-empty-card" data-testid="reviews-error">
            <p>{errorMessage || "Unable to load live Google reviews."}</p>
            <div className="reviews-error-actions">
              <button
                type="button"
                onClick={retry}
                className="button button-dark"
              >
                <RefreshCw size={15} /> Try again
              </button>
              <a
                href={mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Open on Google Maps <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        )}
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
          <span className="visit-map-eyebrow">
            Location &amp; Route · Zolambe, Dodamarg
          </span>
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
          <span>Arrival &amp; Quiet Hours</span>
          <strong>In 12 PM · Out 10 AM · Quiet 10 PM</strong>
        </div>
      </div>
    </div>
  );
}
