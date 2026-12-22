import { asset } from '@/lib/asset';
import type { ProductShot } from '@/data/site-content';

/**
 * 제품 실물 컷 띠 — 같은 3:2 칸을 헤어라인 하나로 붙인다.
 * 사진 위에는 캡션 한 줄(`fig. 01 · 동작 · 16 steps · 5 voices`)만 둔다.
 */
export default function ShotStrip({ shots }: { shots: ProductShot[] }) {
  return (
    <ul className="shot-strip">
      {shots.map((s, i) => (
        <li className="shot-strip__item" key={s.src}>
          <div className="shot-strip__media">
            <img
              src={asset(s.src)}
              alt={s.alt}
              width={s.width}
              height={s.height}
              loading="lazy"
            />
          </div>
          <p className="shot-strip__cap">
            <span className="shot-strip__no">fig. {String(i + 1).padStart(2, '0')}</span>
            <span className="shot-strip__label">{s.label}</span>
            <span className="shot-strip__meta">{s.meta}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
