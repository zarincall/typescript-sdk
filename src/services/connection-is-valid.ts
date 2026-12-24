/**
 * ZarinCall TypeScript SDK — بررسی اعتبار نشست
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/IsValid";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/**
 * بررسی معتبر بودن یک نشست
 *
 * @param id شناسه‌ی نشست
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns موفقیت در success؛ data در این سرویس خالی است
 */
export function connectionIsValid(
  id: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<null>> {
  return request<null>(URL, { ID: id }, timeout);
}
