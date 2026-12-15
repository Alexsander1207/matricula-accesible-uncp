import { useAnnouncer } from './announcer';

export function Announcer() {
  const polite = useAnnouncer((s) => s.polite);
  const assertive = useAnnouncer((s) => s.assertive);
  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">{polite}</p>
      <p className="sr-only" role="alert" aria-live="assertive">{assertive}</p>
    </>
  );
}
