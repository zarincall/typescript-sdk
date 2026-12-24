/**
 * ZarinCall TypeScript SDK — حذف پیام صوتی
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/Delete";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/**
 * حذف یک پیام ارسالی
 *
 * این سرویس داده را حذف می‌کند.
 *
 * @param msgId شناسه‌ی پیام صوتی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns موفقیت در success؛ data در این سرویس خالی است
 */
export function messageDelete(
  msgId: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<null>> {
  return request<null>(URL, { MsgID: msgId }, timeout);
}
