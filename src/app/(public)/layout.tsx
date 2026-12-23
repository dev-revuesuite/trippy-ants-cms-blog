import Script from 'next/script';
import { SiteHeader } from '@/components/site/header';
import { SiteFooter } from '@/components/site/footer';

// Google Analytics 4 (same property as the main site). Public pages only, so CMS/admin visits are not tracked.
const GA_ID = 'G-H3J8JDMCTV';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
