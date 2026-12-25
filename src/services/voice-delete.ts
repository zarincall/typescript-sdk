/**
 * ZarinCall TypeScript SDK
 * حذف فایل صوتی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/Delete";

/**
 * حذف یک فایل صوتی ذخیره‌شده
 *
 * این سرویس داده را حذف می‌کند.
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در R_Success
 */
export function voiceDelete(
  voiceId: string,
  timeout?: number,
): Promise<ApiResult> {
  return request(URL, { VoiceID: voiceId }, timeout);
}
