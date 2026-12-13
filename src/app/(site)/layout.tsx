/**
 * Public site layout: header, footer, site-wide modals and the scroll progress
 * bar. (The header/footer menus list the divisions from "@/data/home".)
 */
import SiteFooter from "@/components/home/SiteFooter";
import SiteHeader from "@/components/home/SiteHeader";
import ModalProvider from "@/components/ModalProvider";
import ScrollMotion from "@/components/ScrollMotion";
import TextAppear from "@/components/TextAppear";
import { siteData } from "@/lib/site-data";

export default function SiteLayout({ children }: LayoutProps<"/">) {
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
    </ModalProvider>
  );
}
