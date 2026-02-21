'use client';

interface PredictiveBarProps {
  predictions: string[];
  onSelect: (prediction: string) => void;
  onLatentStart: () => void;
}

export default function PredictiveBar({
  predictions,
  onSelect,
  onLatentStart,
}: PredictiveBarProps) {
  if (predictions.length === 0) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-xl text-gray-300">予測候補なし</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-2" aria-label="予測変換候補">
      {predictions.map((pred) => (
        <button
          key={pred}
          type="button"
          onClick={() => {
            onLatentStart();
            onSelect(pred);
          }}
          className="
            flex flex-1 w-full items-center justify-start px-5
            min-h-[80px] rounded-xl
            border-2 border-blue-400 bg-blue-50 text-blue-900
            text-2xl font-bold
            select-none
            transition-all duration-150
            hover:ring-4 hover:ring-blue-500 hover:ring-offset-2 hover:bg-blue-100 hover:scale-105
            focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-offset-2 focus:bg-blue-100 focus:scale-105
            active:scale-95 active:bg-blue-600 active:text-white active:border-blue-600
          "
          aria-label={`「${pred}」を入力`}
        >
          {pred}
        </button>
      ))}
    </div>
  );
}
