import Redirect from '@/components/Redirect';

export const metadata = { title: 'Course — 코스' };

export default function BrandsMoved() {
  return <Redirect to="/course/" label="코스" />;
}
