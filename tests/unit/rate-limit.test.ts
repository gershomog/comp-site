import { checkRateLimit, clientKey } from '@/lib/rate-limit';

afterEach(() => vi.unstubAllEnvs());

test('blocks after the limit and recovers', () => {
  expect([1, 2, 3].map(() => checkRateLimit('a', 2, 1000, 0))).toEqual([true, true, false]);
  expect(checkRateLimit('b', 2, 1000, 0)).toBe(true);
  expect(checkRateLimit('a', 2, 1000, 1001)).toBe(true);
});

test('forwarded addresses are ignored unless the proxy is trusted', () => {
  expect(clientKey(new Headers({ 'x-forwarded-for': '1.2.3.4' })).shared).toBe(true);
});

test('behind a trusted proxy, only the address the proxy added counts', () => {
  vi.stubEnv('TRUST_PROXY', '1');
  expect(clientKey(new Headers({ 'x-forwarded-for': 'faked, 1.2.3.4' }))).toEqual({ key: '1.2.3.4', shared: false });
});
