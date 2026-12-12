import Link from 'next/link';
import { closing, closingObjects } from '@/data/site-content';
import { asset } from '@/lib/asset';

/**
 * 페이지 맨 끝의 회색 클로징 밴드.
 * 양쪽에 교구 컷을 두고 가운데에 두 줄 헤드라인·한 문장·검정 버튼 하나.
 */
export default function ClosingBand() {
  return (
    <section className="closing">
      <div className="closing-band">
        <div className="closing-band__obj closing-band__obj--l" aria-hidden>
          <img src={asset(closingObjects.left)} alt="" loading="lazy" />
        </div>

        <div className="closing-band__body">
          <h2 className="closing-band__title">
            <span>{closing.title[0]}</span>
            <span>{closing.title[1]}</span>
          </h2>
          <p className="closing-band__note">{closing.note}</p>
          <Link href={closing.cta.href} className="btn">
            {closing.cta.label}
          </Link>
        </div>

        <div className="closing-band__obj closing-band__obj--r" aria-hidden>
          <img src={asset(closingObjects.right)} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
