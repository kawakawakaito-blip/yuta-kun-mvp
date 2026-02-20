import { KanaRow } from '@/types/keyboard';

export const KANA_ROWS: KanaRow[] = [
  { id: 'a',    label: 'あ行', characters: ['あ', 'い', 'う', 'え', 'お'] },
  { id: 'ka',   label: 'か行', characters: ['か', 'き', 'く', 'け', 'こ'] },
  { id: 'sa',   label: 'さ行', characters: ['さ', 'し', 'す', 'せ', 'そ'] },
  { id: 'ta',   label: 'た行', characters: ['た', 'ち', 'つ', 'て', 'と'] },
  { id: 'na',   label: 'な行', characters: ['な', 'に', 'ぬ', 'ね', 'の'] },
  { id: 'ha',   label: 'は行', characters: ['は', 'ひ', 'ふ', 'へ', 'ほ'] },
  { id: 'ma',   label: 'ま行', characters: ['ま', 'み', 'む', 'め', 'も'] },
  { id: 'ya',   label: 'や行', characters: ['や', 'ゆ', 'よ'] },
  { id: 'ra',   label: 'ら行', characters: ['ら', 'り', 'る', 'れ', 'ろ'] },
  { id: 'wa',   label: 'わ行', characters: ['わ', 'を', 'ん'] },
  { id: 'daku', label: '゛゜', characters: ['゛', '゜'], special: true },
  { id: 'sym',  label: '記号', characters: ['。', '、', '！', '？', '〜'] },
];

/** 濁点マップ */
const DAKUTEN_MAP: Record<string, string> = {
  か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご',
  さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ',
  た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど',
  は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ',
  // 逆マップ（解除用）
  が: 'か', ぎ: 'き', ぐ: 'く', げ: 'け', ご: 'こ',
  ざ: 'さ', じ: 'し', ず: 'す', ぜ: 'せ', ぞ: 'そ',
  だ: 'た', ぢ: 'ち', づ: 'つ', で: 'て', ど: 'と',
  ば: 'は', び: 'ひ', ぶ: 'ふ', べ: 'へ', ぼ: 'ほ',
};

/** 半濁点マップ */
const HANDAKUTEN_MAP: Record<string, string> = {
  は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', へ: 'ぺ', ほ: 'ぽ',
  ば: 'ぱ', び: 'ぴ', ぶ: 'ぷ', べ: 'ぺ', ぼ: 'ぽ',
  // 逆マップ（解除用）
  ぱ: 'は', ぴ: 'ひ', ぷ: 'ふ', ぺ: 'へ', ぽ: 'ほ',
};

/**
 * テキストの末尾文字に゛を付加（または解除）する
 */
export function applyDakuten(text: string): string {
  if (!text) return text;
  const chars = [...text];
  const last = chars[chars.length - 1];
  const voiced = DAKUTEN_MAP[last];
  if (!voiced) return text;
  chars[chars.length - 1] = voiced;
  return chars.join('');
}

/**
 * テキストの末尾文字に゜を付加（または解除）する
 */
export function applyHandakuten(text: string): string {
  if (!text) return text;
  const chars = [...text];
  const last = chars[chars.length - 1];
  const semivoiced = HANDAKUTEN_MAP[last];
  if (!semivoiced) return text;
  chars[chars.length - 1] = semivoiced;
  return chars.join('');
}
