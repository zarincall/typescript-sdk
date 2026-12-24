/**
 * ZarinCall TypeScript SDK — پایان نشست
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/Terminate";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/**
 * خاتمه دادن به یک نشست
 *
 * @param userId شناسه‌ی کاربر
 * @param id شناسه‌ی نشست
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns موفقیت در success؛ data در این سرویس خالی است
 */
export function connectionTerminate(
  userId: string,
  id: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<null>> {
  return request<null>(URL, { UserID: userId, ID: id }, timeout);
}
