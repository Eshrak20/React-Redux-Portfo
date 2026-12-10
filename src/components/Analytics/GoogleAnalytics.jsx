import { ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

const CONSENT_KEY = "analytics-consent-v1";
const ENV_MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || "";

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
    consent === "accepted" &&
    /^G-[A-Z0-9]+$/.test(measurementId);

  useEffect(() => {
    const configuredId = getConfiguredMeasurementId(settings);
    if (configuredId && !/^G-[A-Z0-9]+$/.test(configuredId)) {
      console.error("Google Analytics is disabled because its Measurement ID is invalid.");
    }
  }, [settings?.google_analytics_id]);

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
        className="fixed bottom-[calc(4.25rem+env(safe-area-inset-bottom))] right-4 z-[100] grid h-12 w-12 place-items-center rounded-full border border-border bg-background text-foreground shadow-md transition hover:border-primary hover:text-primary sm:right-5"
        aria-expanded={showPreferences}
        aria-controls="analytics-consent-panel"
        aria-label="Privacy settings"
        title="Privacy settings"
      >
        <ShieldCheck aria-hidden="true" size={20} />
      </button>
      {showPreferences && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/20 p-4 backdrop-blur-[2px]">
          <section
            id="analytics-consent-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Analytics privacy settings"
            className="w-full max-w-md rounded-2xl border border-border bg-background p-5 text-foreground shadow-2xl shadow-slate-950/20 sm:p-6"
          >
            <h2 className="text-base font-semibold">Analytics preferences</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Optional, privacy-limited analytics help measure site visits. No analytics
              are sent unless you opt in. Page URLs omit query parameters and personal
              information.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => updateConsent("accepted")}
                className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                Accept analytics
              </button>
              <button
                type="button"
                onClick={() => updateConsent("rejected")}
                className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                Reject analytics
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
