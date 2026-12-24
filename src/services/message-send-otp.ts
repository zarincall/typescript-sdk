/**
 * ZarinCall TypeScript SDK — ارسال کد تایید تلفنی (OTP)
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/SendOTP";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/** نتیجه‌ی ارسال کد تایید تلفنی */
export interface MessageSendOtpData {
  /** شناسه‌ی پیام صوتی */
  MsgID: string | null;
}

/**
 * خواندن کد تایید برای گیرنده با تماس تلفنی
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * @param code کد تاییدی که برای گیرنده خوانده می‌شود
 * @param number شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns شناسه‌ی پیام در data.MsgID
 */
export function messageSendOtp(
  code: string,
  number: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<MessageSendOtpData>> {
  return request<MessageSendOtpData>(URL, { Code: code, Number: number }, timeout);
}
