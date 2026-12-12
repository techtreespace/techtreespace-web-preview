import Redirect from '@/components/Redirect';

export const metadata = { title: 'Schedule — 이달의 출강' };

export default function CasesMoved() {
  return <Redirect to="/schedule/" label="일정" />;
}
