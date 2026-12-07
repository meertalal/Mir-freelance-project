import { letsTalkContactInfo } from "../../data/lets-talk.data";
import ContactInfoItem from "./ContactInfoItem";
import { useSiteSettings } from "../../../site-settings/useSiteSettings";

/** Left-column contacts pinned under copy (image layout). */
export default function ContactDetailsRow() {
  const settings = useSiteSettings();

  const contactInfo = [
    {
      id: "email",
      label: "Email",
      value: settings.email,
      href: `mailto:${settings.email}`,
      Icon: letsTalkContactInfo[0].Icon,
    },
    {
      id: "location",
      label: "Location",
      value: settings.location,
      Icon: letsTalkContactInfo[1].Icon,
    },
    {
      id: "phone",
      label: "Phone",
      value: settings.phone,
      href: `tel:${settings.phone.replace(/[^\d+]/g, "")}`,
      Icon: letsTalkContactInfo[2].Icon,
    },
  ];

  return (
    <ul className="flex flex-col gap-4" aria-label="Contact details">
      {contactInfo.map((item) => (
        <li key={item.id}>
          <ContactInfoItem
            label={item.label}
            value={item.value}
            href={item.href}
            Icon={item.Icon}
          />
        </li>
      ))}
    </ul>
  );
}
