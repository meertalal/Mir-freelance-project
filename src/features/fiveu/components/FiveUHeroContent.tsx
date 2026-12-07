import FiveUSalesbotCard from "./FiveUSalesbotCard";

export default function FiveUHeroContent() {
  return (
    <>
      <span className="fiveu-eyebrow">FROM INBOX TO INVOICE</span>

      <h1 id="fiveu-title" className="fiveu-title">
        AI Workforce.
        <br />
        Built for Freight Teams.
      </h1>

      <p className="fiveu-lede">
        They read, write and act across TMS, email
        <br />
        and chats so your ops staff don&apos;t have to.
      </p>

      <a className="fiveu-cta" href="#fiveu-hero">
        CONTACT US
      </a>

      <div className="fiveu-team">
        <p className="fiveu-team__label">YOUR AI TEAM</p>
        <FiveUSalesbotCard />
      </div>
    </>
  );
}
