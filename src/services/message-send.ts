/**
 * ZarinCall TypeScript SDK — ارسال پیام صوتی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/Send";

/** مهلت پیش‌فرض این سرویس به ثانیه — ارسال گروهی و پردازش فهرست گیرندگان */
const DEFAULT_TIMEOUT = 120;

/** نتیجه‌ی ارسال پیام صوتی */
export interface MessageSendData {
  /** شناسه‌ی پیام صوتی */
  MsgID: string | null;
}

/**
 * ارسال پیام صوتی به یک یا چند گیرنده
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param numbers شماره‌ی موبایل یا تلفن ثابت گیرندگان با صفر ابتدایی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۱۲۰ ثانیه، به‌دلیل ارسال گروهی و پردازش فهرست گیرندگان
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSend(
  voiceId: string,
  numbers: string[],
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<MessageSendData>> {
  return request<MessageSendData>(URL, { VoiceId: voiceId, Numbers: numbers }, timeout);
}
