// C:\Users\rc2ju\Desktop\GitHub\nextjs-dashboard-1\proxy.ts
// chapter 14

export { auth as proxy } from '@/auth'; // Copilot
// old, export { auth as default } from '@/auth';

export const config = {
  // https://nextjs.org/docs/app/api-reference/file-conventions/proxy#matcher
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
