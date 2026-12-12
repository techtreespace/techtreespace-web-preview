export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** public/ 아래 정적 파일의 실제 경로 (하위 경로 배포 대응) */
export function asset(path: string): string {
  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
