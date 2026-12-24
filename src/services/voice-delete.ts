/**
 * ZarinCall TypeScript SDK — حذف فایل صوتی
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/Delete";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/**
 * حذف یک فایل صوتی ذخیره‌شده
 *
 * این سرویس داده را حذف می‌کند.
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns موفقیت در success؛ data در این سرویس خالی است
 */
export function voiceDelete(
  voiceId: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<null>> {
  return request<null>(URL, { VoiceID: voiceId }, timeout);
}
