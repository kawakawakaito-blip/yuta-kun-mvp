export interface KanaRow {
  id: string;
  label: string;
  characters: string[];
  /** true の場合オーバーレイを開かず直接アクション（゛゜等） */
  special?: boolean;
}

export type KeyboardPhase = 'idle' | 'rowSelected';

export interface KeyboardState {
  phase: KeyboardPhase;
  selectedRow: KanaRow | null;
  composedText: string;
  /** RWD計測: 予測候補が表示された時刻（ms） */
  latentStartTime: number | null;
  /** Mis-tap計測: キャンセル押下累計 */
  cancelCount: number;
  /** Mis-tap計測: バックスペース押下累計 */
  backspaceCount: number;
}

export type KeyboardAction =
  | { type: 'SELECT_ROW'; row: KanaRow }
  | { type: 'SELECT_CHAR'; char: string }
  | { type: 'CANCEL' }
  | { type: 'BACKSPACE' }
  | { type: 'SELECT_PREDICTION'; prediction: string }
  | { type: 'CLEAR' }
  | { type: 'SET_LATENT_START' };
