/**
 * ZarinCall TypeScript SDK
 * دریافت مانده‌ی اعتبار
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/User/GetPulse";

/** نتیجه‌ی دریافت مانده‌ی اعتبار */
export interface UserGetPulseData {
  /** مانده‌ی اعتبار به پالس */
  Pulse: number;
}

/**
 * مانده‌ی اعتبار حساب بر حسب پالس
 *
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مانده‌ی اعتبار در data.Pulse
 */
export function userGetPulse(timeout?: number): Promise<ApiResult<UserGetPulseData>> {
  return request<UserGetPulseData>(URL, {}, timeout);
}
