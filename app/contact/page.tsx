import ContactForm from '@/components/ContactForm';
import { adminTrust, site } from '@/data/site-content';

export const metadata = { title: 'CONTACT — 문의·제안' };

export default function ContactPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <div className="page-head__row">
            <div>
              <div className="mono">05 — CONTACT / 문의</div>
              <h1 className="page-title mt-16">
                CONTACT
                <small>출강 견적, 교구·S2B 납품, 워크숍. 목적에 맞는 폼으로 바로 보내 주세요.</small>
              </h1>
            </div>
            <div className="page-head__meta">
              <span className="mono">REPLY — 업무일 기준</span>
              <span className="mono mono--muted mt-8">SEOUL, KR</span>
            </div>
          </div>
        </div>
      </div>

      <section className="contact-grid">
        <ContactForm />

        <aside className="contact-side">
          <dl className="side-block">
            <dt>Office</dt>
            <dd>
              {site.address}
              <br />
              <span className="mono mono--muted">{site.addressEn}</span>
            </dd>
          </dl>
          <dl className="side-block">
            <dt>Contact</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </dl>
          <dl className="side-block">
            <dt>Hours</dt>
            <dd>{site.hours}</dd>
          </dl>
          <dl className="side-block">
            <dt>행정</dt>
            <dd>
              {adminTrust.map((t) => t.label).join(' · ')}
            </dd>
          </dl>
          <dl className="side-block">
            <dt>기관 담당자 안내</dt>
            <dd className="note">
              기관명·대상·인원·희망 일정이 있으면 견적서와 강의계획서를 함께 보내 드립니다. 예산이
              정해져 있으면 그 범위에 맞춰 차시를 조정합니다.
            </dd>
          </dl>
        </aside>
      </section>
    </>
  );
}
