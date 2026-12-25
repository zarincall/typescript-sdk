/**
 * ZarinCall TypeScript SDK
 * حذف پیام صوتی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/Delete";

/**
 * حذف یک پیام ارسالی
 *
 * این سرویس داده را حذف می‌کند.
 *
 * @param msgId شناسه‌ی پیام صوتی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در R_Success
 */
export function messageDelete(
  msgId: string,
  timeout?: number,
): Promise<ApiResult> {
  return request(URL, { MsgID: msgId }, timeout);
}
