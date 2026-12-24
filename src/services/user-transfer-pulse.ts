/**
 * ZarinCall TypeScript SDK — انتقال اعتبار به کاربر
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/User/TransferPulse";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/**
 * انتقال پالس از حساب کسب‌وکار به کاربر زیرمجموعه
 *
 * این سرویس اعتبار حساب شما را منتقل می‌کند.
 *
 * @param userId شناسه‌ی کاربر گیرنده‌ی اعتبار
 * @param pulseAmount مقدار پالس برای انتقال
 * @param description شرح انتقال
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns موفقیت در success؛ data در این سرویس خالی است
 */
export function userTransferPulse(
  userId: string,
  pulseAmount: number,
  description: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<null>> {
  return request<null>(
    URL,
    { UserID: userId, PulseAmount: pulseAmount, Description: description },
    timeout,
  );
}
