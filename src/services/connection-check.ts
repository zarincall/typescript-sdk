/**
 * ZarinCall TypeScript SDK
 * بررسی اتصال
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/Check";

/**
 * بررسی در دسترس بودن سرور زرین کال
 *
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns متن پاسخ سرور در data
 */
export function connectionCheck(timeout?: number): Promise<ApiResult<string>> {
  return request<string>(URL, {}, timeout, "GET");
}
