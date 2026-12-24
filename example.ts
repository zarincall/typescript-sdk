/**
 * ZarinCall TypeScript SDK
 * نمونه‌ی استفاده؛ ارسال کد تایید تلفنی (OTP)
 *
 * @see https://www.zarincall.ir
 */

import { messageSendOtp } from "./src/index.js";

// شماره‌ی خودتان را وارد کنید؛ این فراخوانی تماس واقعی برقرار می‌کند
const result = await messageSendOtp("482913", "09120000000");

if (!result.success) {
  console.log(`ارسال انجام نشد: ${result.message} (code: ${result.code})`);
} else {
  console.log(`کد تایید ارسال شد. شناسه‌ی پیام: ${result.data?.MsgID}`);
}
