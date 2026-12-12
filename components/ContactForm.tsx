'use client';

import { useEffect, useState } from 'react';
import { contactPurposes, site } from '@/data/site-content';

type Purpose = (typeof contactPurposes)[number]['id'];

export default function ContactForm() {
  const [purpose, setPurpose] = useState<Purpose>('school');
  const [mailto, setMailto] = useState<string | null>(null);
  const [form, setForm] = useState({
    org: '',
    name: '',
    phone: '',
    email: '',
    audience: '초등',
    people: '',
    date: '',
    budget: '',
    message: '',
  });

  // ?purpose=school|kit|workshop 로 진입 경로를 맞춘다.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('purpose');
    if (q && contactPurposes.some((p) => p.id === q)) {
      setPurpose(q as Purpose);
    }
  }, []);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const current = contactPurposes.find((p) => p.id === purpose)!;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[출강 문의] ${current.label} — ${form.org || '기관 미기재'}`;
    const body = [
      `문의 목적: ${current.label}`,
      `기관명: ${form.org}`,
      `담당자: ${form.name}`,
      `연락처: ${form.phone}`,
      `이메일: ${form.email}`,
      `대상: ${form.audience}`,
      `인원: ${form.people}`,
      `희망 일정: ${form.date}`,
      `예산 범위: ${form.budget || '미정'}`,
      '',
      '문의 내용:',
      form.message,
    ].join('\n');
    setMailto(
      `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.02em' }}>문의 목적</div>
      <div className="purpose">
        {contactPurposes.map((p) => (
          <button
            type="button"
            key={p.id}
            data-on={purpose === p.id}
            onClick={() => setPurpose(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <p className="purpose__body">{current.body}</p>

      <div className="fields">
        <div className="field field--wide">
          <label htmlFor="org">기관명 *</label>
          <input id="org" required value={form.org} onChange={set('org')} placeholder="예) ○○중학교 / ○○도서관" />
        </div>
        <div className="field">
          <label htmlFor="name">담당자</label>
          <input id="name" value={form.name} onChange={set('name')} placeholder="홍길동" />
        </div>
        <div className="field">
          <label htmlFor="phone">연락처</label>
          <input id="phone" value={form.phone} onChange={set('phone')} placeholder="010-0000-0000" inputMode="tel" />
        </div>
        <div className="field">
          <label htmlFor="email">이메일</label>
          <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="name@example.com" />
        </div>
        <div className="field">
          <label htmlFor="audience">대상</label>
          <select id="audience" value={form.audience} onChange={set('audience')}>
            <option>초등</option>
            <option>중등</option>
            <option>고등</option>
            <option>성인·교사</option>
            <option>혼합</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="people">인원</label>
          <input id="people" value={form.people} onChange={set('people')} placeholder="예) 25명" inputMode="numeric" />
        </div>
        <div className="field">
          <label htmlFor="date">희망 일정</label>
          <input id="date" value={form.date} onChange={set('date')} placeholder="예) 2027-03 / 매주 수요일" />
        </div>
        <div className="field field--wide">
          <label htmlFor="budget">예산 범위 (선택)</label>
          <input id="budget" value={form.budget} onChange={set('budget')} placeholder="예) 300만 원 이내" />
        </div>
        <div className="field field--wide">
          <label htmlFor="message">문의 내용</label>
          <textarea
            id="message"
            value={form.message}
            onChange={set('message')}
            placeholder="차시, 장소, 준비된 장비, 원하는 주제 등"
          />
        </div>
      </div>

      <div className="form-foot">
        <button className="btn" type="submit">
          문의 내용 정리 →
        </button>
        {mailto ? (
          <a className="btn btn--ghost" href={mailto}>
            메일 앱으로 보내기 ↗
          </a>
        ) : null}
        <p className="form-note">
          * 이 프리뷰는 서버가 없는 정적 페이지입니다. 버튼을 누르면 내용이 정리되고, 메일 앱으로
          보내는 링크가 나타납니다.
        </p>
      </div>
    </form>
  );
}
