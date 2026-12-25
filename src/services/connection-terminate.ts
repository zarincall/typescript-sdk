/**
 * ZarinCall TypeScript SDK
 * پایان نشست
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/Terminate";

/**
 * خاتمه دادن به یک نشست
 *
 * @param userId شناسه‌ی کاربر
 * @param id شناسه‌ی نشست
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در R_Success
 */
export function connectionTerminate(
  userId: string,
  id: string,
  timeout?: number,
): Promise<ApiResult> {
  return request(URL, { UserID: userId, ID: id }, timeout);
}
