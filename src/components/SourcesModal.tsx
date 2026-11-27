import about from '../data/about.json';
import { Modal } from './Modal';

/** Sources list — used on Welcome and in Settings → About this information. */
export function SourcesModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const src = about.sources;
  return (
    <Modal open={open} onClose={onClose} title={src.title}>
      <p>{src.intro}</p>
      <ul className="mt-5 space-y-4">
        {src.items.map((it) => (
          <li key={it.name} className="rounded-soft bg-surface/70 p-4">
            {it.url ? (
              <a href={it.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-4">
                {it.name}
              </a>
            ) : (
              <span className="font-semibold text-ink">{it.name}</span>
            )}
            <p className="mt-1 text-sm">{it.use}</p>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
