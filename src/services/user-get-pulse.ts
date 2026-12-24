/**
 * ZarinCall TypeScript SDK — دریافت مانده‌ی اعتبار
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/User/GetPulse";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/** نتیجه‌ی دریافت مانده‌ی اعتبار */
export interface UserGetPulseData {
  /** مانده‌ی اعتبار به پالس */
  Pulse: number;
}

/**
 * مانده‌ی اعتبار حساب بر حسب پالس
 *
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns مانده‌ی اعتبار در data.Pulse
 */
export function userGetPulse(
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<UserGetPulseData>> {
  return request<UserGetPulseData>(URL, {}, timeout);
}
