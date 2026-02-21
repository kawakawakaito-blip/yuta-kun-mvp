export type Phrase = {
  id: string;
  text: string;
  /** Tailwind クラス: bg・border・text・hover:ring・focus:ring */
  style: string;
};

export const DEFAULT_PHRASES: Phrase[] = [
  { id: 'toilet',  text: 'トイレいきたい', style: 'bg-blue-100   border-blue-400   text-blue-900   hover:ring-blue-400   focus:ring-blue-400'   },
  { id: 'game',    text: 'げーむしたい',   style: 'bg-purple-100 border-purple-400 text-purple-900 hover:ring-purple-400 focus:ring-purple-400' },
  { id: 'hungry',  text: 'おなかすいた',  style: 'bg-orange-100 border-orange-400 text-orange-900 hover:ring-orange-400 focus:ring-orange-400' },
  { id: 'thirsty', text: 'のどかわいた',  style: 'bg-cyan-100   border-cyan-400   text-cyan-900   hover:ring-cyan-400   focus:ring-cyan-400'   },
  { id: 'sleepy',  text: 'ねむい',        style: 'bg-indigo-100 border-indigo-400 text-indigo-900 hover:ring-indigo-400 focus:ring-indigo-400' },
  { id: 'pain',    text: 'いたい',        style: 'bg-red-100    border-red-400    text-red-900    hover:ring-red-400    focus:ring-red-400'    },
  { id: 'help',    text: 'たすけて',      style: 'bg-red-200    border-red-500    text-red-900    hover:ring-red-500    focus:ring-red-500'    },
  { id: 'thanks',  text: 'ありがとう',    style: 'bg-green-100  border-green-400  text-green-900  hover:ring-green-400  focus:ring-green-400'  },
  { id: 'no',      text: 'いやだ',        style: 'bg-yellow-100 border-yellow-400 text-yellow-900 hover:ring-yellow-400 focus:ring-yellow-400' },
  { id: 'fun',     text: 'たのしい',      style: 'bg-pink-100   border-pink-400   text-pink-900   hover:ring-pink-400   focus:ring-pink-400'   },
  { id: 'hard',    text: 'くるしい',      style: 'bg-gray-200   border-gray-500   text-gray-800   hover:ring-gray-500   focus:ring-gray-500'   },
  { id: 'cold',    text: 'さむい',        style: 'bg-sky-100    border-sky-400    text-sky-900    hover:ring-sky-400    focus:ring-sky-400'    },
  { id: 'hot',     text: 'あつい',        style: 'bg-amber-100  border-amber-400  text-amber-900  hover:ring-amber-400  focus:ring-amber-400'  },
  { id: 'ok',      text: 'だいじょうぶ',  style: 'bg-green-200  border-green-500  text-green-900  hover:ring-green-500  focus:ring-green-500'  },
];
