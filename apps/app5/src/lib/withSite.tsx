import { headers } from 'next/headers';
import { getSiteFromHeaders } from '../helper/getSiteFromHeaders';

export async function withSite<T>(callback: (site: any) => Promise<T> | T) {
  const requestHeaders = await headers();
  const site = await getSiteFromHeaders(requestHeaders);

  if (!site) {
    // Có thể return 1 React element hoặc throw error tùy bạn
    return <>⚠️ Không tìm thấy site tương ứng với domain hiện tại</>;
  }

  return callback(site);
}
