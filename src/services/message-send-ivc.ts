/**
 * ZarinCall TypeScript SDK
 * ارسال پیام صوتی تعاملی
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/SendIVC";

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
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendIvc(
  voiceId: string,
  numbers: string[],
  digit: number,
  sms: string,
  timeout?: number,
): Promise<ApiResult<MessageSendIvcData>> {
  return request<MessageSendIvcData>(
    URL,
    { VoiceId: voiceId, Numbers: numbers, Digit: digit, Sms: sms },
    timeout,
  );
}

/**
 * تماس تعاملی با متد GET
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * در متد GET، کلید در آدرس ارسال می‌شود و ممکن است در لاگ سرور یا پروکسی بماند؛
 * نسخه‌ی POST پیشنهاد می‌شود.
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param numbers شماره‌ی گیرنده با صفر ابتدایی
 * @param digit عدد تعاملی که مخاطب شماره‌گیری می‌کند
 * @param sms متن پیامک تعاملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendIvcGet(
  voiceId: string,
  numbers: string,
  digit: number,
  sms?: string,
  timeout?: number,
): Promise<ApiResult<MessageSendIvcData>> {
  return request<MessageSendIvcData>(
    URL,
    { apikey: config.token, voiceId, numbers, digit, sms },
    timeout,
    "GET",
  );
}
