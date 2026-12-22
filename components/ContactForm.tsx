'use client';

import { useEffect, useState } from 'react';
import { contactFormConfig, contactPurposes, site } from '@/data/site-content';

type Purpose = (typeof contactPurposes)[number]['id'];
type SendState = 'idle' | 'sending' | 'success' | 'error';

/**
 * Web3Forms — static 페이지에서 가입 없이 바로 메일로 보낸다.
 * access_key는 공개 키(메일 주소 별칭)이고, 응답은 브라우저에서 바로 받는다.
 * 무료 250건/월.
 */
const FORM_ENDPOINT = contactFormConfig.endpoint;

export default function ContactForm() {
  const [purpose, setPurpose] = useState<Purpose>('school');
  const [sendState, setSendState] = useState<SendState>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);
  const [honey, setHoney] = useState('');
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

  const buildMailto = (subject: string) => {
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
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendState === 'sending') return;

    const subject = `[출강 문의] ${current.label} — ${form.org || '기관 미기재'}`;
    setFallbackHref(buildMailto(subject));
    setSendState('sending');
    setStatusMessage('');

    const payload: Record<string, string | boolean> = {
      access_key: contactFormConfig.accessKey,
      subject: subject,
      from_name: form.name.trim() ? `${form.name.trim()} (홈페이지 문의)` : '테크트리스페이스 홈페이지',
      '문의 목적': current.label,
      '기관명': form.org,
      '담당자': form.name || '-',
      '연락처': form.phone || '-',
      '이메일': form.email || '-',
      '대상': form.audience,
      '인원': form.people || '-',
      '희망 일정': form.date || '-',
      '예산 범위': form.budget || '미정',
      '문의 내용': form.message || '-',
    };
    if (form.email.trim()) payload.replyto = form.email.trim();
    if (honey) payload.botcheck = true;

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
      const success = res.ok && (data?.success === true || String(data?.success) === 'true');
      if (!success) {
        throw new Error(data?.message || `HTTP ${res.status}`);
      }
      setSendState('success');
      setStatusMessage('문의가 접수되었습니다. 확인 후 남겨 주신 연락처로 답장드리겠습니다.');
    } catch {
      setSendState('error');
      setStatusMessage('전송에 실패했습니다. 잠시 뒤 다시 시도하시거나 아래 메일 링크로 보내 주세요.');
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-label">문의 목적</div>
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

      {/* 스팸 방지용 허니팟 — 사람에게는 보이지 않는다 */}
      <input
        className="hp-field"
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
      />

      <div className="form-foot">
        <button className="btn" type="submit" disabled={sendState === 'sending'}>
          {sendState === 'sending' ? '보내는 중…' : '문의 보내기 →'}
        </button>
        {sendState === 'error' && fallbackHref ? (
          <a className="btn btn--line" href={fallbackHref}>
            메일 앱으로 보내기 ↗
          </a>
        ) : null}
        <p
          className="form-status"
          data-state={sendState}
          role="status"
          aria-live="polite"
          hidden={!statusMessage}
        >
          {statusMessage}
        </p>
        <p className="form-note">
          * 제출한 내용은 {site.email}으로 바로 전달됩니다.
        </p>
      </div>
    </form>
  );
}
