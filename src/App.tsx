import { useEffect, useState } from "react";
import { APIProvider } from "@vis.gl/react-google-maps";
import Home from "./pages/Home";
import { BagayatdarPlacesProvider } from "./components/LocationAndReviews";

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const mapsApiKey = (
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""
  ).trim();
  const hasMapsApiKey = mapsApiKey.length > 0;

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]'
    );
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement("meta");
      ogUrlMeta.setAttribute("property", "og:url");
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };
    window.addEventListener("gmp-quota-exceeded", handleQuotaExceeded);
    return () => {
      window.removeEventListener("gmp-quota-exceeded", handleQuotaExceeded);
    };
  }, []);

  const appContent = (
    <BagayatdarPlacesProvider hasMapsApiKey={hasMapsApiKey}>
      {quotaExceeded && (
        <div
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm"
          role="status"
          data-testid="gmp-quota-banner"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Home />
    </BagayatdarPlacesProvider>
  );

  if (!hasMapsApiKey) {
    return appContent;
  }

  return (
    <APIProvider
      apiKey={mapsApiKey}
      language="en"
      region="IN"
      libraries={["places"]}
    >
      {appContent}
    </APIProvider>
  );
}
