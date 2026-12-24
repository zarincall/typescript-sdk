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

/** قرارداد خروجی همه‌ی سرویس‌ها */
export interface ApiResult<T> {
  /** فقط وقتی true است که R_Success سرویس true باشد */
  success: boolean;
  /** مقدار R_Code سرویس */
  code: number;
  /** در حالت خطا هرگز null نیست */
  message: string | null;
  /** فیلدهای نتیجه‌ی سرویس؛ در حالت خطا null است */
  data: T | null;
}

/** پیام پیش‌فرض خطا وقتی سرویس پیامی نداده باشد */
const DEFAULT_MESSAGE = "درخواست ناموفق بود.";

/** پیام کلیدی که قابل قرار گرفتن در هدر نیست؛ مقدار کلید در پیام نمی‌آید */
const INVALID_TOKEN_MESSAGE =
  "کلید قالب درستی ندارد؛ آن را دوباره از پنل https://my.zarincall.ir کپی کنید.";

/** ساخت خروجی خطا با همان ساختار پاسخ موفق */
export function apiError<T>(message: string, code = 0): ApiResult<T> {
  return { success: false, code, message, data: null };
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
  const result = apiError<T>(DEFAULT_MESSAGE);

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

    // پاسخ سرور، با هر کد HTTP، به قالب استاندارد تبدیل می‌شود
    // JSON نامعتبر یا خارج از قالب → خطا → catch
    // تنها پاسخ متنی، Connection/Check است که با ok شروع می‌شود و فیلد R_Success ندارد
    const raw = await response.text();
    const plain = raw.trim().replaceAll('"', "");
    const isText = url.endsWith("/Connection/Check") && plain.startsWith("ok");
    const envelope: unknown = isText ? { R_Success: true } : JSON.parse(raw);

    if (envelope === null || typeof envelope !== "object" || !("R_Success" in envelope)) {
      throw new Error("پاسخ سرور قالب استاندارد ندارد.");
    }

    // هر فیلدی به‌جز چهار فیلد وضعیت، نتیجه‌ی سرویس است
    const { R_Success, R_Code, R_Error, R_Message, ...fields } =
      envelope as Record<string, unknown>;

    const success = R_Success === true;
    const code = typeof R_Code === "number" ? R_Code : 0;
    const data = success && Object.keys(fields).length > 0 ? (fields as T) : null;

    // اگر پیام خالی بود، متن خطای سرویس جای آن می‌نشیند
    const text = [R_Message, R_Error].find(
      (value): value is string => typeof value === "string" && value !== "",
    );

    // پر کردن result — آخرین دستور داخل try
    // کاربر هرگز نباید خطای بی‌پیام ببیند
    result.success = success;
    result.code = code;
    result.message = text ?? (success ? null : DEFAULT_MESSAGE);
    result.data = isText ? (plain as T) : data;
  } catch (err) {
    // ۳) هر خطایی (اتصال، Timeout، JSON نامعتبر) — فقط message پر می‌شود
    const text = err instanceof Error ? err.message : String(err);
    result.message = text !== "" ? text : DEFAULT_MESSAGE;
  }

  // ۴) تنها نقطه‌ی بازگشت
  return result;
}
