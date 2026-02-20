'use client';

import { KanaRow } from '@/types/keyboard';
import { KANA_ROWS } from '@/lib/japanese';
import RowButton from './RowButton';

interface KeyboardLayoutProps {
  onRowSelect: (row: KanaRow) => void;
}

export default function KeyboardLayout({ onRowSelect }: KeyboardLayoutProps) {
  return (
    <div
      className="grid h-full gap-2 p-2"
      style={{ gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(4, 1fr)' }}
      aria-label="文字盤"
    >
      {KANA_ROWS.map((row) => (
        <RowButton
          key={row.id}
          row={row}
          onSelect={onRowSelect}
        />
      ))}
    </div>
  );
}
