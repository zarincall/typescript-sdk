/**
 * ZarinCall TypeScript SDK
 * ارسال پیام صوتی
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/Send";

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
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSend(
  voiceId: string,
  numbers: string[],
  timeout?: number,
): Promise<ApiResult<MessageSendData>> {
  return request<MessageSendData>(URL, { VoiceId: voiceId, Numbers: numbers }, timeout);
}

/**
 * ارسال پیام صوتی با متد GET
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * در متد GET، کلید در آدرس ارسال می‌شود و ممکن است در لاگ سرور یا پروکسی بماند؛
 * نسخه‌ی POST پیشنهاد می‌شود.
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param numbers شماره‌ی گیرنده با صفر ابتدایی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendGet(
  voiceId: string,
  numbers: string,
  timeout?: number,
): Promise<ApiResult<MessageSendData>> {
  return request<MessageSendData>(URL, { apikey: config.token, voiceId, numbers }, timeout, "GET");
}
