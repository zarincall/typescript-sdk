/**
 * ZarinCall TypeScript SDK — ایجاد نشست
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Connection/New";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/** نتیجه‌ی ایجاد نشست */
export interface ConnectionNewData {
  /** توکن موقت */
  Token: string | null;
}

/**
 * ایجاد توکن موقت برای اتصال سامانه‌ی شما به زرین کال
 *
 * @param businessId شناسه‌ی کسب‌وکار؛ از پشتیبانی زرین کال دریافت می‌شود
 * @param userId شناسه‌ی کاربر
 * @param mobile شماره‌ی موبایل کاربر
 * @param description شرح نشست
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns توکن موقت در data.Token
 */
export function connectionNew(
  businessId: string,
  userId: string,
  mobile: string,
  description: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<ConnectionNewData>> {
  return request<ConnectionNewData>(
    URL,
    { BusinessID: businessId, UserID: userId, Mobile: mobile, Description: description },
    timeout,
  );
}
