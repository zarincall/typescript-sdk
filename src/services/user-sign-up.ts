/**
 * ZarinCall TypeScript SDK
 * ثبت‌نام کاربر
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/User/SignUp";

/** ورودی ثبت‌نام کاربر */
export interface UserSignUpInput {
  /** شماره‌ی موبایل */
  mobile: string;
  /** دامنه‌ی کسب‌وکار؛ از پشتیبانی زرین کال دریافت می‌شود */
  domain?: string;
  /** کد کاربر معرف برای کارمزد معرفی */
  ownerCode?: string;
  /** نام */
  firstName?: string;
  /** نام خانوادگی */
  lastName?: string;
  /** نام شرکت یا کسب‌وکار */
  company?: string;
  /** آدرس ایمیل */
  email?: string;
  /** مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری */
  timeout?: number;
}

/** نتیجه‌ی ثبت‌نام کاربر */
export interface UserSignUpData {
  /** شناسه‌ی کاربر */
  ID: string;
}

/**
 * ثبت‌نام کاربر زیرمجموعه‌ی کسب‌وکار
 *
 * @param input ورودی ثبت‌نام کاربر؛ مقدار Timeout با input.timeout
 * @returns شناسه‌ی کاربر در data.ID
 */
export function userSignUp(input: UserSignUpInput): Promise<ApiResult<UserSignUpData>> {
  return request<UserSignUpData>(
    URL,
    {
      Mobile: input.mobile,
      Domain: input.domain,
      OwnerCode: input.ownerCode,
      FirstName: input.firstName,
      LastName: input.lastName,
      Company: input.company,
      Email: input.email,
    },
    input.timeout,
  );
}
