/**
 * ZarinCall TypeScript SDK
 * بررسی اعتبار نشست
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/IsValid";

/**
 * بررسی معتبر بودن یک نشست
 *
 * @param id شناسه‌ی نشست
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns موفقیت در success؛ data در این سرویس خالی است
 */
export function connectionIsValid(
  id: string,
  timeout?: number,
): Promise<ApiResult<null>> {
  return request<null>(URL, { ID: id }, timeout);
}
