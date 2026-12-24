/**
 * ZarinCall TypeScript SDK
 * ارسال کد تایید با پیش‌اعلان (OTP2)
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/SendOTP2";

/** نتیجه‌ی ارسال کد تایید با پیش‌اعلان (OTP2) */
export interface MessageSendOtp2Data {
  /** شناسه‌ی پیام صوتی */
  MsgID: string | null;
}

/**
 * پخش پیام صوتی دلخواه پیش از خواندن کد تایید
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * @param voiceId شناسه‌ی فایل صوتی پیش‌اعلان
 * @param code کد تاییدی که برای گیرنده خوانده می‌شود
 * @param number شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendOtp2(
  voiceId: string,
  code: string,
  number: string,
  timeout?: number,
): Promise<ApiResult<MessageSendOtp2Data>> {
  return request<MessageSendOtp2Data>(
    URL,
    { VoiceId: voiceId, Code: code, Number: number },
    timeout,
  );
}
