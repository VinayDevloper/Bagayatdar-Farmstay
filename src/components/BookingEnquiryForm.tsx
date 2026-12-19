import { useMemo, useState, type MouseEvent } from "react";
import { Instagram, MapPin, PhoneCall } from "lucide-react";

interface BookingEnquiryFormProps {
  phoneNumber: string;
  instagramUrl: string;
}

const ROOM_OPTIONS = [
  "No preference",
  "100-Year-Old Mud House Room",
  "Farm Cottage",
  "Full Farmstay (Group up to 25 guests)",
] as const;

function WhatsAppMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.031 2C6.516 2 2.029 6.488 2.029 12.003c0 1.838.498 3.565 1.365 5.048L2 22l5.083-1.332A9.97 9.97 0 0 0 12.031 22C17.546 22 22.03 17.514 22.03 12.003 22.03 6.488 17.546 2 12.031 2zm0 18.239a8.21 8.21 0 0 1-4.225-1.168l-.303-.18-3.024.793.807-2.949-.197-.314a8.214 8.214 0 0 1-1.258-4.418c0-4.544 3.696-8.24 8.24-8.24 4.544 0 8.24 3.696 8.24 8.24 0 4.544-3.696 8.24-8.24 8.24zm4.518-6.177c-.248-.124-1.464-.722-1.691-.805-.227-.082-.393-.124-.558.124-.165.248-.64.805-.784.97-.145.165-.289.186-.537.062-.248-.124-1.047-.386-1.994-1.23-.737-.657-1.235-1.47-1.38-1.718-.145-.248-.015-.382.109-.505.111-.111.248-.289.372-.434.124-.145.165-.248.248-.413.082-.165.041-.31-.021-.434-.062-.124-.558-1.343-.765-1.84-.201-.483-.406-.417-.558-.425l-.475-.008c-.165 0-.434.062-.661.31-.227.248-.868.848-.868 2.067s.888 2.397 1.012 2.562c.124.165 1.748 2.669 4.234 3.742.592.255 1.054.408 1.414.522.595.189 1.137.162 1.565.098.477-.071 1.464-.599 1.671-1.178.207-.579.207-1.074.145-1.178-.062-.104-.227-.165-.475-.289z" />
    </svg>
  );
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getNightsCount(arrival: string, departure: string): number | null {
  if (!arrival || !departure) return null;
  const start = new Date(`${arrival}T00:00:00`).getTime();
  const end = new Date(`${departure}T00:00:00`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return null;
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

export function BookingEnquiryForm({
  phoneNumber,
  instagramUrl,
}: BookingEnquiryFormProps) {
  const todayIso = useMemo(() => {
    const now = new Date();
    const tzOffset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - tzOffset).toISOString().split("T")[0];
  }, []);

  const [fullName, setFullName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [comingFrom, setComingFrom] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [roomPreference, setRoomPreference] =
    useState<(typeof ROOM_OPTIONS)[number]>("No preference");
  const [notes, setNotes] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<
    "name" | "phone" | "email" | "arrival" | "departure" | "adults" | null
  >(null);
  const [sentNotice, setSentNotice] = useState(false);

  const nights = useMemo(
    () => getNightsCount(arrivalDate, departureDate),
    [arrivalDate, departureDate]
  );

  const adultsNum = Math.max(1, Number.parseInt(adults || "0", 10) || 0);
  const childrenNum = Math.max(0, Number.parseInt(children || "0", 10) || 0);

  const whatsappHref = useMemo(() => {
    const safeAdults = Math.max(1, adultsNum || 1);
    const guestSummary =
      childrenNum > 0
        ? `${safeAdults} ${safeAdults === 1 ? "Adult" : "Adults"}, ${childrenNum} ${childrenNum === 1 ? "Child" : "Children"}`
        : `${safeAdults} ${safeAdults === 1 ? "Adult" : "Adults"}`;

    const nightLabel = nights
      ? ` (${nights} ${nights === 1 ? "night" : "nights"})`
      : "";

    const lines: string[] = [
      "Namaskar Bagayatdar Farm Stay,",
      "I would like to enquire about a stay:",
      "",
      `• Name: ${fullName.trim() || "Guest"}`,
    ];

    if (guestPhone.trim()) {
      lines.push(`• Phone: ${guestPhone.trim()}`);
    }
    if (guestEmail.trim()) {
      lines.push(`• Email: ${guestEmail.trim()}`);
    }
    if (comingFrom.trim()) {
      lines.push(`• Coming from: ${comingFrom.trim()}`);
    }

    lines.push(
      `• Check-in: ${formatReadableDate(arrivalDate)}`,
      `• Check-out: ${formatReadableDate(departureDate)}${nightLabel}`,
      `• Guests: ${guestSummary}`
    );

    if (roomPreference !== "No preference") {
      lines.push(`• Room preference: ${roomPreference}`);
    }

    if (notes.trim()) {
      lines.push(`• Notes: ${notes.trim()}`);
    }

    lines.push("", "Please share availability and tariff details.");

    return `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [
    adultsNum,
    arrivalDate,
    childrenNum,
    comingFrom,
    departureDate,
    fullName,
    guestEmail,
    guestPhone,
    nights,
    notes,
    phoneNumber,
    roomPreference,
  ]);

  const clearError = () => {
    setErrorMessage(null);
    setInvalidField(null);
  };

  const handleSendClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!fullName.trim()) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("name");
      setErrorMessage("Please enter your name.");
      return;
    }
    const phoneDigits = guestPhone.replace(/\D/g, "");
    if (phoneDigits.length < 10) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("phone");
      setErrorMessage("Please enter a valid 10-digit phone number.");
      return;
    }
    if (
      guestEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())
    ) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("email");
      setErrorMessage("Please enter a valid email address or leave it blank.");
      return;
    }
    if (!arrivalDate) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("arrival");
      setErrorMessage("Please select your check-in date.");
      return;
    }
    if (!departureDate) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("departure");
      setErrorMessage("Please select your check-out date.");
      return;
    }
    if (departureDate <= arrivalDate) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("departure");
      setErrorMessage("Check-out date should be after check-in date.");
      return;
    }
    if (!adults || adultsNum < 1) {
      event.preventDefault();
      setSentNotice(false);
      setInvalidField("adults");
      setErrorMessage("Please enter at least 1 adult guest.");
      return;
    }

    clearError();
    setSentNotice(true);
  };

  return (
    <div className="enquiry-layout" data-testid="booking-enquiry-layout">
      <div className="enquiry-left">
        <p className="eyebrow">Booking enquiry</p>
        <h2>
          Tell us about
          <br />
          <em>your stay</em>
        </h2>
        <p className="enquiry-lead">
          Fill in your dates and basic details to send your enquiry directly on
          WhatsApp — we&apos;ll confirm availability and tariff right away.
        </p>

        <div className="enquiry-help-card" data-testid="contact-card">
          <h3>Need help?</h3>
          <p className="enquiry-help-copy">
            For weekend availability, family or group stays (up to 25 guests),
            or route guidance to Zolambe, reach us directly.
          </p>

          <div className="enquiry-help-links">
            <a
              href={`tel:${phoneNumber}`}
              className="enquiry-help-link"
              data-testid="visit-phone-link"
            >
              <PhoneCall size={15} />
              <span>+91 {phoneNumber}</span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="enquiry-help-link"
              data-testid="contact-instagram-link"
            >
              <Instagram size={15} />
              <span>@bagayatdarfarmstay</span>
            </a>
            <div className="enquiry-help-address">
              <MapPin size={15} />
              <span>
                Zolambe, Fanaswadi, Near Shree Dattmandir, Dodamarg, Sindhudurg
                416511
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="enquiry-form-card" data-testid="booking-enquiry-form">
        <div className="enquiry-form-head">
          <span className="enquiry-form-note">
            <span className="required-star" aria-hidden="true">
              *
            </span>{" "}
            Required fields
          </span>
          {nights && (
            <span className="enquiry-nights-pill">
              {nights} {nights === 1 ? "night" : "nights"} ·{" "}
              {adultsNum + childrenNum}{" "}
              {adultsNum + childrenNum === 1 ? "guest" : "guests"}
            </span>
          )}
        </div>

        <div className="enquiry-grid">
          <label
            className={`enquiry-field ${
              invalidField === "name" ? "is-invalid" : ""
            }`}
          >
            <span>
              Your name <em className="required-star">*</em>
            </span>
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="e.g. Rahul Deshmukh"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearError();
              }}
            />
          </label>

          <label
            className={`enquiry-field ${
              invalidField === "phone" ? "is-invalid" : ""
            }`}
          >
            <span>
              Phone number <em className="required-star">*</em>
            </span>
            <input
              type="tel"
              required
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={guestPhone}
              onChange={(e) => {
                setGuestPhone(e.target.value);
                clearError();
              }}
            />
          </label>

          <label
            className={`enquiry-field ${
              invalidField === "email" ? "is-invalid" : ""
            }`}
          >
            <span>Email (optional)</span>
            <input
              type="email"
              autoComplete="email"
              placeholder="rahul@email.com"
              value={guestEmail}
              onChange={(e) => {
                setGuestEmail(e.target.value);
                clearError();
              }}
            />
          </label>

          <label className="enquiry-field">
            <span>Coming from (City)</span>
            <input
              type="text"
              autoComplete="address-level2"
              placeholder="e.g. Pune, Mumbai, Goa"
              value={comingFrom}
              onChange={(e) => setComingFrom(e.target.value)}
            />
          </label>

          <label
            className={`enquiry-field ${
              invalidField === "arrival" ? "is-invalid" : ""
            }`}
          >
            <span>
              Check-in date <em className="required-star">*</em>
            </span>
            <input
              type="date"
              required
              min={todayIso}
              value={arrivalDate}
              onChange={(e) => {
                const next = e.target.value;
                setArrivalDate(next);
                if (departureDate && next && departureDate <= next) {
                  setDepartureDate("");
                }
                clearError();
              }}
            />
          </label>

          <label
            className={`enquiry-field ${
              invalidField === "departure" ? "is-invalid" : ""
            }`}
          >
            <span>
              Check-out date <em className="required-star">*</em>
            </span>
            <input
              type="date"
              required
              min={arrivalDate || todayIso}
              value={departureDate}
              onChange={(e) => {
                setDepartureDate(e.target.value);
                clearError();
              }}
            />
          </label>

          <label
            className={`enquiry-field ${
              invalidField === "adults" ? "is-invalid" : ""
            }`}
          >
            <span>
              Adults <em className="required-star">*</em>
            </span>
            <input
              type="number"
              required
              min={1}
              max={25}
              value={adults}
              onChange={(e) => {
                setAdults(e.target.value);
                clearError();
              }}
            />
          </label>

          <label className="enquiry-field">
            <span>Children</span>
            <input
              type="number"
              min={0}
              max={15}
              value={children}
              onChange={(e) => setChildren(e.target.value)}
            />
          </label>

          <label className="enquiry-field enquiry-field-full">
            <span>Room / Cottage preference (optional)</span>
            <select
              value={roomPreference}
              onChange={(e) =>
                setRoomPreference(
                  e.target.value as (typeof ROOM_OPTIONS)[number]
                )
              }
            >
              {ROOM_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="enquiry-field enquiry-field-full">
            <span>Notes (optional)</span>
            <textarea
              rows={2}
              placeholder="Arrival time, celebrations, or any questions"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
        </div>

        {errorMessage && (
          <p className="enquiry-feedback enquiry-feedback-error" role="alert">
            {errorMessage}
          </p>
        )}

        {sentNotice && !errorMessage && (
          <p className="enquiry-feedback enquiry-feedback-success">
            Opening WhatsApp with your details pre-filled — just tap Send.
          </p>
        )}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="enquiry-submit-btn"
          onClick={handleSendClick}
          data-testid="visit-book-button"
        >
          <WhatsAppMark />
          <span>Send Enquiry on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
