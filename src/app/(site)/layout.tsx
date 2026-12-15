/**
 * Public site layout: header, footer, site-wide modals and the scroll progress
 * bar. (The header/footer menus list the divisions from "@/data/home".)
 */
import Script from "next/script";
import SiteFooter from "@/components/home/SiteFooter";
import SiteHeader from "@/components/home/SiteHeader";
import EnquiryPopup from "@/components/EnquiryPopup";
import ModalProvider from "@/components/ModalProvider";
import ScrollMotion from "@/components/ScrollMotion";
import TextAppear from "@/components/TextAppear";
import VisitCounter from "@/components/VisitCounter";
import { getEnquiryPopup } from "@/lib/content";
import { siteData } from "@/lib/site-data";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const popup = await getEnquiryPopup();
  return (
    <ModalProvider email={siteData.settings.email} enquiryTypes={siteData.settings.enquiryTypes}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded focus:bg-white focus:p-2 focus:text-black"
      >
        Skip to content
      </a>
      <ScrollMotion />
      <TextAppear />
      <SiteHeader />
      <main id="main" className="flex-1 overflow-x-clip">
        {children}
      </main>
      <SiteFooter />
      <VisitCounter />
      <Script src="/a11y-widget/a11y-widget.js" strategy="afterInteractive" />
      {popup.enabled && (
        <EnquiryPopup title={popup.title} message={popup.message} buttonLabel={popup.buttonLabel || "Send an enquiry"} />
      )}
    </ModalProvider>
  );
}
