import type { Metadata } from "next"
import { siteConfig } from "@/lib/config"

interface SEOProps {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  author?: string
  section?: string
}

export function generateSEO({
  title,
  description = siteConfig.description,
  keywords = [],
  image = siteConfig.ogImage,
  url = siteConfig.url,
  type = "website",
  publishedTime,
  modifiedTime,
  author,
  section,
}: SEOProps = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name
  const fullUrl = url.startsWith("http") ? url : `${siteConfig.url}${url}`
  const imageUrl = image.startsWith("http") ? image : `${siteConfig.url}${image}`

  const metadata: Metadata = {
    title: fullTitle,
    description,
    keywords: keywords.length > 0 ? keywords.join(", ") : undefined,
    authors: author ? [{ name: author }] : [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type,
      locale: "en_US",
      url: fullUrl,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
      creator: "@sharmaenergy",
    },
    alternates: {
      canonical: fullUrl,
    },
  }

  // Add article-specific metadata
  if (type === "article") {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: author ? [author] : undefined,
      section,
    }
  }

  return metadata
}

export function generateStructuredData(type: "Organization" | "WebSite" | "Article", data?: any) {
  const baseUrl = siteConfig.url

  switch (type) {
    case "Organization":
      return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.name,
        description: siteConfig.description,
        url: baseUrl,
        logo: `${baseUrl}/logo.png`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phone,
          contactType: "customer service",
          email: siteConfig.contact.email,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address,
        },
        sameAs: [siteConfig.links.linkedin, siteConfig.links.twitter, siteConfig.links.facebook],
        foundingDate: "2009",
        numberOfEmployees: "50-100",
        industry: "Energy Consulting",
        services: siteConfig.services,
      }

    case "WebSite":
      return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: siteConfig.name,
        description: siteConfig.description,
        url: baseUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${baseUrl}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      }

    case "Article":
      return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: data?.title,
        description: data?.description,
        image: data?.image ? `${baseUrl}${data.image}` : `${baseUrl}/og-image.jpg`,
        author: {
          "@type": "Person",
          name: data?.author || "Sharma Energy Solutions",
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          logo: {
            "@type": "ImageObject",
            url: `${baseUrl}/logo.png`,
          },
        },
        datePublished: data?.publishedAt,
        dateModified: data?.updatedAt,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${baseUrl}${data?.url}`,
        },
      }

    default:
      return null
  }
}
