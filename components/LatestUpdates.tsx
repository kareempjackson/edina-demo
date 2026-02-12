import { updates } from '@/lib/data';
import UpdateCard from './UpdateCard';

export default function LatestUpdates() {
  return (
    <>
      <div
        className="updates-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 10,
        }}
      >
        {updates.map((update) => (
          <UpdateCard key={update.id} update={update} />
        ))}
      </div>
      <style>{`
        @media (max-width: 700px) {
          .updates-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
