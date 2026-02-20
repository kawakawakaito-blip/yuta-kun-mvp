'use client';

import { useEffect } from 'react';

/**
 * 横画面固定を要求するクライアントコンポーネント。
 * API が拒否された場合は無音でスルーする（iOS Safari 等）。
 */
export default function OrientationLock() {
  useEffect(() => {
    const lock = async () => {
      try {
        // screen.orientation.lock はブラウザ実験的 API（型定義なし）
        await (screen.orientation as unknown as { lock: (o: string) => Promise<void> }).lock('landscape');
      } catch {
        // 一部ブラウザは API を deny するが無視する
      }
    };
    lock();
  }, []);

  return null;
}
