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
      <div className="flex flex-col gap-2 min-h-[100px] items-center justify-center">
        <p className="text-sm text-gray-300">予測候補なし</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2" aria-label="予測変換候補">
      {predictions.map((pred) => (
        <button
          key={pred}
          type="button"
          onClick={() => {
            onLatentStart();
            onSelect(pred);
          }}
          className="
            flex w-full items-center justify-start px-4
            min-h-[52px] rounded-xl
            border-2 border-blue-400 bg-blue-50 text-blue-900
            text-lg font-bold
            select-none
            transition-colors duration-75
            active:bg-blue-600 active:text-white active:border-blue-600
            focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500
          "
          aria-label={`「${pred}」を入力`}
        >
          {pred}
        </button>
      ))}
    </div>
  );
}
