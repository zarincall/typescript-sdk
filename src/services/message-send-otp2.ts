/**
 * ZarinCall TypeScript SDK — ارسال کد تایید با پیش‌اعلان (OTP2)
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/SendOTP2";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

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
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendOtp2(
  voiceId: string,
  code: string,
  number: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<MessageSendOtp2Data>> {
  return request<MessageSendOtp2Data>(
    URL,
    { VoiceId: voiceId, Code: code, Number: number },
    timeout,
  );
}
