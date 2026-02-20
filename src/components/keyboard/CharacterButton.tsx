'use client';

interface CharacterButtonProps {
  char: string;
  onSelect: (char: string) => void;
}

export default function CharacterButton({ char, onSelect }: CharacterButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(char)}
      className="
        flex flex-1 items-center justify-center
        min-h-[80px] min-w-[64px]
        rounded-2xl border-2 border-black
        bg-white text-black
        text-3xl font-bold
        select-none
        transition-colors duration-75
        active:bg-black active:text-white
        focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500
      "
      aria-label={`${char}を入力`}
    >
      {char}
    </button>
  );
}
