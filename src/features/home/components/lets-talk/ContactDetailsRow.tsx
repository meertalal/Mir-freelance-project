import { letsTalkContactInfo } from "../../data/lets-talk.data";
import ContactInfoItem from "./ContactInfoItem";

/** Left-column contacts pinned under copy (image layout). */
export default function ContactDetailsRow() {
  return (
    <ul className="flex flex-col gap-4" aria-label="Contact details">
      {letsTalkContactInfo.map((item) => (
        <li key={item.id}>
          <ContactInfoItem
            label={item.label}
            value={item.value}
            href={"href" in item ? item.href : undefined}
            Icon={item.Icon}
          />
        </li>
      ))}
    </ul>
  );
}
