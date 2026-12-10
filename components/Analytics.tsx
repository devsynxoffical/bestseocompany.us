import Script from "next/script";

/**
 * Google Analytics 4. Loads only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set
 * (e.g. G-XXXXXXX in Vercel → Settings → Environment Variables).
 * Conversion events are sent from lib/analytics.ts.
 */
export function Analytics() {
  // The site's GA4 property (Best SEO Company, property 568942912). An env value overrides it.
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-1C5NFTENX8";
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
    </>
  );
}
