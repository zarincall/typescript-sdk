/**
 * ZarinCall TypeScript SDK
 * تایید نشست
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/Confirm";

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
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌ی نشست در data.ID
 */
export function connectionConfirm(
  token: string,
  verifyCode: string,
  timeout?: number,
): Promise<ApiResult<ConnectionConfirmData>> {
  return request<ConnectionConfirmData>(URL, { Token: token, VerifyCode: verifyCode }, timeout);
}
