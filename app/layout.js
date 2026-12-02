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
