import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

const CONSENT_KEY = "analytics-consent-v1";
const ENV_MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || "";

function isAnalyticsEnabled(value) {
  return value === true || value === 1 || value === "1";
}

function getConfiguredMeasurementId(settings) {
  const adminId = settings?.google_analytics_id;
  return (typeof adminId === "string" ? adminId : "").trim() || ENV_MEASUREMENT_ID.trim();
}

function getConsent() {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch (error) {
    console.warn("Analytics consent could not be read; analytics will remain disabled.", error);
    return null;
  }
}

function saveConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
    return true;
  } catch (error) {
    console.warn("Analytics consent could not be saved; analytics will remain disabled.", error);
    return false;
  }
}

function getRoutePath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path
    .replace(/^\/blogs\/[^/]+$/, "/blogs/:slug")
    .replace(/^\/projects\/[^/]+$/, "/projects/:slug")
    .replace(/^\/courses-certifications\/[^/]+$/, "/courses-certifications/:slug");
}

function loadGoogleAnalytics(measurementId) {
  if (typeof window.gtag !== "function") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.dataset.googleAnalytics = "true";
    document.head.appendChild(script);
  }

  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("config", measurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export default function GoogleAnalytics({ settings }) {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState(getConsent);
  const [showPreferences, setShowPreferences] = useState(!consent);
  const lastPageView = useRef("");

  const measurementId = getConfiguredMeasurementId(settings);
  const enabled =
    isAnalyticsEnabled(settings?.google_analytics_enabled) &&
    consent === "accepted" &&
    /^G-[A-Z0-9]+$/.test(measurementId);

  useEffect(() => {
    if (!isAnalyticsEnabled(settings?.google_analytics_enabled)) return;
    const configuredId = getConfiguredMeasurementId(settings);
    if (configuredId && !/^G-[A-Z0-9]+$/.test(configuredId)) {
      console.error("Google Analytics is disabled because its Measurement ID is invalid.");
    }
  }, [settings?.google_analytics_enabled, settings?.google_analytics_id]);

  useEffect(() => {
    if (!enabled) {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        });
      }
      lastPageView.current = "";
      return;
    }

    loadGoogleAnalytics(measurementId);
    const pagePath = getRoutePath(pathname);
    const pageViewKey = `${measurementId}:${pagePath}`;
    if (lastPageView.current === pageViewKey) return;

    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_location: `${window.location.origin}${pagePath}`,
      page_title: `Portfolio ${pagePath}`,
      page_referrer: document.referrer ? new URL(document.referrer).origin : "",
    });
    lastPageView.current = pageViewKey;
  }, [enabled, measurementId, pathname]);

  const updateConsent = (value) => {
    if (!saveConsent(value)) return;
    setConsent(value);
    setShowPreferences(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPreferences((visible) => !visible)}
        className="fixed bottom-3 left-3 z-[100] rounded-full border border-border bg-background px-3 py-2 text-xs text-foreground shadow-md"
        aria-expanded={showPreferences}
        aria-controls="analytics-consent-panel"
      >
        Privacy settings
      </button>
      {showPreferences && (
        <section
          id="analytics-consent-panel"
          aria-label="Analytics privacy settings"
          className="fixed bottom-14 left-3 z-[100] w-[min(22rem,calc(100vw-1.5rem))] rounded-lg border border-border bg-background p-4 text-foreground shadow-xl"
        >
          <h2 className="text-sm font-semibold">Analytics preferences</h2>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Optional, privacy-limited analytics help measure site visits. No analytics
            are sent unless you opt in. Page URLs omit query parameters and personal
            information.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateConsent("accepted")}
              className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => updateConsent("rejected")}
              className="rounded-md border border-border px-3 py-2 text-xs font-medium"
            >
              Reject analytics
            </button>
          </div>
        </section>
      )}
    </>
  );
}
