let cachedListWebsite: Record<string, any> | null = null;
let lastFetchTime = 0;
const CACHE_TTL = 1000 * 60 * 5; // 5 phút

export async function fetchListWebsite() {
  const now = Date.now();

  // Nếu đã có cache và chưa hết hạn → dùng lại
  if (cachedListWebsite && now - lastFetchTime < CACHE_TTL) {
    return cachedListWebsite;
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_HCM_BASE_URL}/public/website/list`,
      { cache: 'no-store' } // tránh cache phía fetch API
    );

    const data = await response.json();
    if (data?.result) {
      cachedListWebsite = data.result; // Lưu cache
      lastFetchTime = now;
      return cachedListWebsite;
    } else {
      throw new Error('Dữ liệu không hợp lệ');
    }
  } catch (error) {
    console.error('❌ Lỗi fetch list website:', error);
    return cachedListWebsite; // fallback dùng cache cũ nếu có
  }
}
