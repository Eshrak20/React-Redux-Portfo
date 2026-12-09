import { useEffect } from "react";
import { useLocation } from "react-router";

const SITE_URL = "https://e.veringroup.com";
const DEFAULT_TITLE = "Eshrak G | Web Developer in Bangladesh | Laravel & PHP Developer";
const DEFAULT_DESCRIPTION =
  "Eshrak G is a Full-Stack Web Developer in Bangladesh specializing in Laravel, PHP, React, and business application development. Building e-commerce platforms, Hajj & Umrah travel management systems, booking solutions, and scalable web applications.";
const KNOWS_ABOUT = [
  "Web Application Development",
  "Full Stack Development",
  "Backend Engineering",
  "Laravel Development",
  "PHP Development",
  "E-commerce Development",
  "Travel Management Systems",
  "Hajj and Umrah Booking Systems",
  "Flight Booking Systems",
  "Hotel Booking Systems",
  "Visa Processing Systems",
  "React Development",
  "REST API Development",
  "Database Design",
];

const PAGE_METADATA = {
  "/about": ["About Eshrak G | Full-Stack Web Developer in Bangladesh", "Learn about Eshrak G, a Full-Stack Web Developer in Bangladesh specializing in Laravel, PHP, React, APIs, and scalable business applications."],
  "/projects": ["Web Development Projects by Eshrak G | Laravel, PHP & React", "Explore e-commerce, travel management, booking, and business application projects built by Eshrak G with Laravel, PHP, React, and modern web technologies."],
  "/contact": ["Contact Eshrak G | Web Developer in Bangladesh", "Contact Eshrak G for Laravel, PHP, React, e-commerce, travel management, booking, and custom web application development."],
  "/blogs": ["Web Development Blog by Eshrak G | Laravel, PHP & React", "Read practical articles and development notes from Eshrak G about Laravel, PHP, React, APIs, databases, and business application development."],
};

function upsertMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const [title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION] = PAGE_METADATA[pathname] || [];
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertLink("canonical", canonicalUrl);

    const schema = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Eshrak G",
      url: SITE_URL,
      jobTitle: "Full-Stack Web Developer",
      description: DEFAULT_DESCRIPTION,
      address: { "@type": "PostalAddress", addressCountry: "BD" },
      knowsAbout: KNOWS_ABOUT,
      sameAs: ["https://www.facebook.com/eshrakg62"],
    };

    let schemaElement = document.getElementById("person-schema");
    if (!schemaElement) {
      schemaElement = document.createElement("script");
      schemaElement.id = "person-schema";
      schemaElement.type = "application/ld+json";
      document.head.appendChild(schemaElement);
    }
    schemaElement.textContent = JSON.stringify(schema);
  }, [pathname]);

  return null;
}
