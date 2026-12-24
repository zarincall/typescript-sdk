/**
 * ZarinCall TypeScript SDK — ارسال پیام صوتی تعاملی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/SendIVC";

/** مهلت پیش‌فرض این سرویس به ثانیه — ارسال گروهی و پردازش فهرست گیرندگان */
const DEFAULT_TIMEOUT = 120;

/** نتیجه‌ی ارسال پیام صوتی تعاملی */
export interface MessageSendIvcData {
  /** شناسه‌ی پیام صوتی */
  MsgID: string | null;
}

/**
 * تماس تعاملی با دریافت عدد از مخاطب و ارسال پیامک
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param numbers شماره‌ی موبایل یا تلفن ثابت گیرندگان با صفر ابتدایی
 * @param digit عدد تعاملی که مخاطب شماره‌گیری می‌کند
 * @param sms متن پیامک تعاملی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۱۲۰ ثانیه، به‌دلیل ارسال گروهی و پردازش فهرست گیرندگان
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendIvc(
  voiceId: string,
  numbers: string[],
  digit: number,
  sms: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<MessageSendIvcData>> {
  return request<MessageSendIvcData>(
    URL,
    { VoiceId: voiceId, Numbers: numbers, Digit: digit, Sms: sms },
    timeout,
  );
}
