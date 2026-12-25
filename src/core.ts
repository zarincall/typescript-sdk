/**
 * ZarinCall TypeScript SDK
 * هسته؛ تنها فایلی که درخواست HTTP ارسال می‌کند
 *
 * @see https://www.zarincall.ir
 */

import { Agent, fetch } from "undici";

import { config } from "./config.js";

/**
 * فقط وقتی sslVerify خاموش باشد ساخته می‌شود؛ یک بار برای کل برنامه.
 * هشدار: خاموش کردن sslVerify امنیت ارتباط را از بین می‌برد.
 */
const insecureAgent = config.sslVerify
  ? undefined
  : new Agent({ connect: { rejectUnauthorized: false } });

/** فیلدهای وضعیت؛ با همان نام OpenAPI در پاسخ همه‌ی سرویس‌ها */
export interface ApiStatus {
  /** فقط وقتی true است که سرویس موفق بوده باشد */
  R_Success: boolean;
  /** کد نتیجه‌ی سرویس */
  R_Code: number;
  /** عنوان خطای سرویس */
  R_Error: string | null;
  /** پیام سرویس یا دلیل خطا */
  R_Message: string | null;
}

/**
 * خروجی همه‌ی سرویس‌ها، عیناً با ساختار OpenAPI: فیلدهای وضعیت و کنار آن‌ها فیلدهای نتیجه (T).
 * پس از بررسی R_Success، فیلدهای نتیجه بدون بررسی اضافه در دسترس‌اند.
 */
export type ApiResult<T = unknown> =
  | (ApiStatus & { R_Success: true } & T)
  | (ApiStatus & { R_Success: false } & Partial<T>);

/** پیام پیش‌فرض خطا پیش از دریافت پاسخ سرور */
const DEFAULT_MESSAGE = "درخواست ناموفق بود.";

/** پیام کلیدی که قابل قرار گرفتن در هدر نیست؛ مقدار کلید در پیام نمی‌آید */
const INVALID_TOKEN_MESSAGE =
  "کلید قالب درستی ندارد؛ آن را دوباره از پنل https://my.zarincall.ir کپی کنید.";

/** ساخت خروجی خطا با همان فیلدهای وضعیت OpenAPI */
export function apiError<T>(message: string, code = 0): ApiResult<T> {
  const status = { R_Success: false, R_Code: code, R_Error: null, R_Message: message };
  return status as ApiResult<T>;
}

/** تبدیل ورودی GET به query string؛ پارامتر بدون مقدار ارسال نمی‌شود */
function toQuery(input: object): string {
  const fields = Object.entries(input).filter(([, value]) => value !== undefined && value !== null);
  const query = new URLSearchParams(fields.map(([key, value]) => [key, String(value)]));
  return fields.length > 0 ? `?${query}` : "";
}

/**
 * ارسال درخواست به وب‌سرویس‌های زرین کال
 *
 * @param url آدرس کامل و ثابت سرویس
 * @param input ورودی سرویس؛ در POST بدنه‌ی JSON و در GET پارامترهای آدرس
 * @param timeout مقدار Timeout به ثانیه؛ بدون مقدار، از تنظیم سراسری خوانده می‌شود
 * @param method متد HTTP
 */
export async function request<T>(
  url: string,
  input: object,
  timeout: number = config.timeout,
  method: "GET" | "POST" = "POST",
): Promise<ApiResult<T>> {
  // ۱) نمونه‌ی خروجی — قبل از try ساخته می‌شود و در هر شرایطی همین برگردانده می‌شود
  let result = apiError<T>(DEFAULT_MESSAGE);

  try {
    // ۲) ارتباط با سرور
    // کلید با نویسه‌ی غیرمجاز پیش از ارسال رد می‌شود، چون متن خطای undici مقدار هدر را دارد
    const token = config.token.trim();
    if (!/^[ -~]*$/.test(token)) throw new Error(INVALID_TOKEN_MESSAGE);

    const isGet = method === "GET";
    const headers = { Accept: "application/json", Authorization: `Bearer ${token}` };

    const response = await fetch(isGet ? url + toQuery(input) : url, {
      method,
      // درخواست GET بدنه و هدر Content-Type ندارد
      headers: isGet ? headers : { ...headers, "Content-Type": "application/json" },
      ...(isGet ? {} : { body: JSON.stringify(input) }),
      // مقدار timeout به ثانیه است؛ فقط همین‌جا به میلی‌ثانیه تبدیل می‌شود
      signal: AbortSignal.timeout(timeout * 1000),
      ...(insecureAgent ? { dispatcher: insecureAgent } : {}),
    });

    // پاسخ سرور، با هر کد HTTP، همان‌طور که رسیده برگردانده می‌شود
    // JSON نامعتبر یا بدون R_Success → خطا → catch
    // تنها پاسخ متنی، Connection/Check است که با ok شروع می‌شود؛ متن آن در R_Message می‌آید
    const raw = await response.text();
    const plain = raw.trim().replaceAll('"', "");
    const isText = url.endsWith("/Connection/Check") && plain.startsWith("ok");
    const answer: unknown = isText
      ? { R_Success: true, R_Code: 0, R_Error: null, R_Message: plain }
      : JSON.parse(raw);

    if (
      answer === null ||
      typeof answer !== "object" ||
      !("R_Success" in answer) ||
      typeof answer.R_Success !== "boolean"
    ) {
      throw new Error("پاسخ سرور قالب استاندارد ندارد.");
    }

    // پر کردن result — آخرین دستور داخل try
    result = answer as ApiResult<T>;
  } catch (err) {
    // ۳) هر خطایی (اتصال، Timeout، JSON نامعتبر) — فقط R_Message پر می‌شود
    const text = err instanceof Error ? err.message : String(err);
    result.R_Message = text !== "" ? text : DEFAULT_MESSAGE;
  }

  // ۴) تنها نقطه‌ی بازگشت
  return result;
}
