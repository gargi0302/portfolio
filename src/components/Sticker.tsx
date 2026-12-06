import type { StickerSpec } from '../data/types';
import { stickerStyle } from './style';
import './Sticker.css';

export function Sticker({ label, tone, rotate }: StickerSpec) {
  return (
    <span className="stk" style={stickerStyle(tone, rotate)}>
      {label}
    </span>
  );
}
