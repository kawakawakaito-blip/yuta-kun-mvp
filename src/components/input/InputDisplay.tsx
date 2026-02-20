'use client';

interface InputDisplayProps {
  text: string;
}

export default function InputDisplay({ text }: InputDisplayProps) {
  return (
    <div
      className="
        shrink-0
        rounded-xl border-2 border-gray-300
        bg-gray-50 p-3
        min-h-[100px]
      "
      aria-label="入力テキスト"
      aria-live="polite"
    >
      <p
        className="
          break-all text-right text-4xl font-bold leading-snug text-black
        "
        style={{ minHeight: '1.5em' }}
      >
        {text || <span className="text-gray-300 text-3xl font-normal">入力してください</span>}
      </p>
    </div>
  );
}
