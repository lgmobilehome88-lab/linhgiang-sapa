// Biểu tượng SVG nội tuyến (không tải thêm thư viện icon).
const s = (d, extra = "") =>
  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;

export const icon = {
  phone: s('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>'),
  chat: s('<path d="M12 3C7 3 3 6.6 3 11c0 2.4 1.2 4.6 3.2 6.1V21l3.4-1.9c.8.2 1.6.3 2.4.3 5 0 9-3.6 9-8.2S17 3 12 3Z"/><path d="m8 12 2.5-2.5L13 12l3-3"/>'),
  zalo: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor"/><text x="12" y="15.5" text-anchor="middle" font-size="8" font-weight="800" font-family="Arial,sans-serif" fill="var(--zalo-ink,#fff)">Zalo</text></svg>`,
  menu: s('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  user: s('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  bed: s('<path d="M3 18V7M3 13h18v5M21 18v-3a3 3 0 0 0-3-3H10v1"/><circle cx="6.5" cy="10.5" r="1.5"/>'),
  bath: s('<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM6 12V5a2 2 0 0 1 4 0"/>'),
  star: `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9Z"/></svg>`,
  check: s('<path d="m5 12 4.5 4.5L19 7"/>'),
  pin: s('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  prev: s('<path d="m15 5-7 7 7 7"/>'),
  next: s('<path d="m9 5 7 7-7 7"/>'),
};
