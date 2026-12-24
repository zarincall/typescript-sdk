/**
 * ZarinCall TypeScript SDK — تایید نشست
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/Confirm";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/** نتیجه‌ی تایید نشست */
export interface ConnectionConfirmData {
  /** شناسه‌ی نشست */
  ID: string;
}

/**
 * تایید توکن موقت با کد پیامک‌شده و دریافت شناسه‌ی نشست
 *
 * @param token توکن موقت دریافت‌شده از connectionNew
 * @param verifyCode کد پیامک‌شده برای کاربر
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns شناسه‌ی نشست در data.ID
 */
export function connectionConfirm(
  token: string,
  verifyCode: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<ConnectionConfirmData>> {
  return request<ConnectionConfirmData>(URL, { Token: token, VerifyCode: verifyCode }, timeout);
}
