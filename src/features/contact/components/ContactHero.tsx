import LetsTalkSection from "../../home/components/lets-talk/LetsTalkSection";
import { useSiteSettings } from "../../site-settings/useSiteSettings";

/** Reuse the complete home contact section so both pages share identical content and layout. */
export default function ContactHero() {
  const settings = useSiteSettings();
  return <LetsTalkSection hero />;
}
