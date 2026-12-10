/**
 * Homepage for AMDG MEDIA & TECHNOLOGIES (Dec 10 blueprint):
 * opening intro, hero, about, services, internships and get in touch.
 * Copy lives in "@/data/home".
 */
import HomeHero from "@/components/home/HomeHero";
import { HomeAbout, HomeContact, HomeInternships, HomeServices } from "@/components/home/HomeSections";
import IntroSplash from "@/components/home/IntroSplash";

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <HomeHero />
      <HomeAbout />
      <HomeServices />
      <HomeInternships />
      <HomeContact />
    </>
  );
}
