/**
 * ZarinCall TypeScript SDK — بارگذاری فایل صوتی
 *
 * @see https://www.zarincall.ir
 */

import { readFile } from "node:fs/promises";
import { basename } from "node:path";

import { apiError, request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/UploadBase64";

/** مهلت پیش‌فرض این سرویس به ثانیه — ارسال فایل حجیم */
const DEFAULT_TIMEOUT = 120;

/** نتیجه‌ی بارگذاری فایل صوتی */
export interface VoiceUploadBase64Data {
  /** شناسه‌ی فایل صوتی */
  VoiceID: string | null;
}

/**
 * بارگذاری فایل صوتی با محتوای Base64
 *
 * @param fileName نام فایل صوتی همراه با پسوند
 * @param fileByteBase64 محتوای فایل به‌صورت Base64
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۱۲۰ ثانیه، به‌دلیل ارسال فایل حجیم
 * @returns شناسه‌ی فایل صوتی در data.VoiceID
 */
export function voiceUploadBase64(
  fileName: string,
  fileByteBase64: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<VoiceUploadBase64Data>> {
  return request<VoiceUploadBase64Data>(
    URL,
    { FileName: fileName, FileByteBase64: fileByteBase64 },
    timeout,
  );
}

/**
 * خواندن فایل صوتی از روی دیسک و بارگذاری آن با voiceUploadBase64
 *
 * @param path مسیر فایل صوتی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۱۲۰ ثانیه، به‌دلیل ارسال فایل حجیم
 * @returns شناسه‌ی فایل صوتی در data.VoiceID
 */
export function voiceUploadFile(
  path: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<VoiceUploadBase64Data>> {
  return readFile(path, "base64").then(
    (content) => voiceUploadBase64(basename(path), content, timeout),
    () => apiError<VoiceUploadBase64Data>(`خواندن فایل ممکن نشد: ${path}`),
  );
}
