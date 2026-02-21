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
        transition-all duration-150
        hover:ring-4 hover:ring-blue-500 hover:ring-offset-2 hover:bg-blue-50 hover:scale-105
        focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2 focus:bg-blue-50 focus:scale-105
        active:scale-95 active:bg-black active:text-white
      "
      aria-label={`${char}を入力`}
    >
      {char}
    </button>
  );
}
