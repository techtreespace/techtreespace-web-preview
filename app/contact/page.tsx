import ContactForm from '@/components/ContactForm';
import { adminTrust, site } from '@/data/site-content';

export const metadata = { title: 'Contact — 출강·워크숍 문의' };

export default function ContactPage() {
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1 className="page-head__title">출강·워크숍 문의</h1>
          <p className="page-head__lede">
            출강 견적, 교구·S2B 납품, 워크숍. 목적에 맞는 폼으로 바로 보내 주세요.
          </p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="contact-grid">
            <ContactForm />

            <aside className="contact-side">
              <dl className="side-block">
                <dt>Office</dt>
                <dd>
                  {site.address}
                  <br />
                  <span style={{ color: 'var(--muted)', fontSize: 13 }}>{site.addressEn}</span>
                </dd>
              </dl>
              <dl className="side-block">
                <dt>Mail</dt>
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
                <dd>{adminTrust.map((t) => t.label).join(' · ')}</dd>
              </dl>
              <dl className="side-block">
                <dt>기관 담당자 안내</dt>
                <dd style={{ fontSize: 13.5 }}>
                  기관명·대상·인원·희망 일정이 있으면 견적서와 강의계획서를 함께 보내 드립니다.
                </dd>
              </dl>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
