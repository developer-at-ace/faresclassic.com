import "./globals.css";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://fareclassic.com"),
  title: "FareClassic | Flight Search & Travel Information",
  description:
    "Search flight offers and review travel information with FareClassic. Bookings and payments are completed with the airline or ticket seller.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <Script id="google-tag-setup" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18579865309/8fg8CPO868MdEN39yJtF', {
  phone_conversion_number: '+1-833-332-6557'
});
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
    send_to: 'AW-18579865309/HmSOCPzL6sMdEN39yJtF',
    value: 1.0,
    currency: 'USD',
    event_callback: callback
  });
  return false;
}
document.addEventListener('click', function(event) {
  var link = event.target instanceof Element
    ? event.target.closest('a[href^="tel:"]')
    : null;
  if (link) {
    event.preventDefault();
    gtag_report_conversion(link.href);
  }
});`}
      </Script>
      <Script
        id="google-tag-manager"
        src="https://www.googletagmanager.com/gtm.js?id=GTM-WHLT9QRQ"
        strategy="beforeInteractive"
      />
      <body className="appBody">{children}</body>
    </html>
  );
}
