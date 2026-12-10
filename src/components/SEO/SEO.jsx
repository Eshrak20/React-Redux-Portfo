import { useEffect } from "react";
import { useGetDetailProjectsQuery } from "../../redux/api/projectApi";
import { projectMetadata } from "./projectMetadata";
import { matchPath, useLocation } from "react-router";

const SITE_URL = "https://e.veringroup.com";
const DEFAULT_TITLE = "Eshrak G | Software Engineer & Laravel Backend Developer";
const DEFAULT_DESCRIPTION =
  "I'm Tashrif Hasan Jilan Eshrak, a Software Engineer and Full-Stack Developer from Dhaka, Bangladesh. I build web applications, REST APIs, and scalable solutions using Laravel, PHP, React, and JavaScript.";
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

  const slug = matchPath("/projects/:slug", pathname)?.params.slug;
  const { currentData } = useGetDetailProjectsQuery(slug, { skip: !slug });
  const project = currentData?.data;

  useEffect(() => {
    const [title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION] = project ? projectMetadata(project) : PAGE_METADATA[pathname] || [];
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
      alternateName: "Tashrif Hasan Jilan Eshrak",
      jobTitle: "Software Engineer & Full-Stack Developer",
      description: DEFAULT_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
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
  }, [pathname, project]);

  return null;
}
