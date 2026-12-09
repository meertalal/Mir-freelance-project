const capabilities = ["LEADS", "CRM", "FOLLOW-UP"] as const;

export default function FiveUSalesbotCard() {
  return (
    <article className="fiveu-salesbot" aria-labelledby="fiveu-salesbot-title">
      <h2 id="fiveu-salesbot-title" className="fiveu-salesbot__title">
        SALESBOT
      </h2>
      <p className="fiveu-salesbot__desc">
        Assists sales teams with smart automation
      </p>
      <ul className="fiveu-salesbot__tags" aria-label="Salesbot capabilities">
        {capabilities.map((capability) => (
          <li key={capability}>{capability}</li>
        ))}
      </ul>
    </article>
  );
}
