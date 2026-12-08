import './affiliation-strip.css';

const logos: Record<string, string> = {
  Meta: '/affiliations/meta.svg',
  Microsoft: '/affiliations/microsoft.svg',
  TikTok: '/affiliations/tiktok.svg',
};

type Position = { company: string; role: string };

export function AffiliationStrip({ positions }: { positions: readonly Position[] }) {
  return (
    <ul className="affiliation-strip" aria-label="Employment history, most recent first">
      {positions.map(({ company, role }) => (
        <li key={company}>
          {logos[company] && <img src={logos[company]} alt="" width={32} height={32} />}
          <div>
            <strong>{company}</strong>
            <small>{role}</small>
          </div>
        </li>
      ))}
    </ul>
  );
}
