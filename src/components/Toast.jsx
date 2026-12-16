import { useEffect, useState } from 'react';

const VISIBLE_MS = 3200;

/** Slides up from the bottom whenever a new `toast` ({ id, message }) arrives. */
export default function Toast({ toast }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) return undefined;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), VISIBLE_MS);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className={visible ? 'toast show' : 'toast'} role="status">
      {toast?.message}
    </div>
  );
}
