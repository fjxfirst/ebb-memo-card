import { createNavigation } from 'next-intl/navigation';

import { routing } from './routing';

/**
 * 带语言前缀的导航 API
 *
 * Link / useRouter / usePathname 会自动处理语言前缀，
 * 无需再手工拼接 `/zh`、`/en`。
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
