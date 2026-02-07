import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  structuredData?: object;
}

export function SEO({ title, description, keywords, ogImage, structuredData }: SEOProps) {
  useEffect(() => {
    // Update title
    if (title) {
      document.title = title;
    }

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property?: boolean) => {
      const attribute = property ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute("content", content);
    };

    if (description) {
      updateMetaTag("description", description);
      updateMetaTag("og:description", description, true);
      updateMetaTag("twitter:description", description);
    }

    if (keywords) {
      updateMetaTag("keywords", keywords);
    }

    if (title) {
      updateMetaTag("og:title", title, true);
      updateMetaTag("twitter:title", title);
    }

    if (ogImage) {
      updateMetaTag("og:image", ogImage, true);
      updateMetaTag("twitter:image", ogImage);
    }

    // Add structured data
    if (structuredData) {
      let script = document.querySelector('script[type="application/ld+json"]#page-structured-data');
      
      if (!script) {
        script = document.createElement("script");
        script.setAttribute("type", "application/ld+json");
        script.setAttribute("id", "page-structured-data");
        document.head.appendChild(script);
      }
      
      script.textContent = JSON.stringify(structuredData);
    }

    return () => {
      // Cleanup structured data on unmount
      const script = document.querySelector('script[type="application/ld+json"]#page-structured-data');
      if (script) {
        script.remove();
      }
    };
  }, [title, description, keywords, ogImage, structuredData]);

  return null;
}

// Structured Data Helpers
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "SommelierAI",
  "description": "AI-powered voice assistant for liquor stores that increases sales through personalized product recommendations",
  "url": "https://sommelierai.com",
  "logo": "https://sommelierai.com/logo-icon.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Sales",
    "email": "hello@sommelierai.com",
    "availableLanguage": ["English", "Spanish"]
  },
  "sameAs": [
    "https://twitter.com/sommelierai",
    "https://linkedin.com/company/sommelierai"
  ]
};

export const productSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "SommelierAI",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web Browser",
  "offers": [
    {
      "@type": "Offer",
      "name": "Phone Ordering AI",
      "price": "149",
      "priceCurrency": "USD",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "149",
        "priceCurrency": "USD",
        "billingDuration": "P1M"
      }
    },
    {
      "@type": "Offer",
      "name": "In-Store AI",
      "price": "149",
      "priceCurrency": "USD",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "149",
        "priceCurrency": "USD",
        "billingDuration": "P1M"
      }
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "200",
    "bestRating": "5",
    "worstRating": "1"
  },
  "description": "AI-powered voice assistant for liquor stores. Increase sales by 30% with personalized product recommendations in English & Spanish."
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does it take to set up SommelierAI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Setup typically takes less than 5 minutes. Simply upload your product catalog via CSV, generate QR codes, and print them for your store."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a free trial?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! We offer a 14-day free trial with full access to all features. No credit card required to start."
      }
    },
    {
      "@type": "Question",
      "name": "What languages does SommelierAI support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Currently, we support English and Spanish. Additional languages are coming soon based on customer demand."
      }
    },
    {
      "@type": "Question",
      "name": "How does the AI recommendation engine work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our AI analyzes customer preferences, flavor profiles, budgets, and occasions to suggest products from your inventory. It learns from each interaction to improve recommendations over time."
      }
    }
  ]
};
