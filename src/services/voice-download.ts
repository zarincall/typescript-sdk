/**
 * ZarinCall TypeScript SDK
 * دریافت محتوای فایل صوتی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/Download";

/** نتیجه‌ی دریافت محتوای فایل صوتی */
export interface VoiceDownloadData {
  /** نام فایل صوتی */
  FileName: string | null;
  /** محتوای فایل به‌صورت Base64 */
  FileByteBase64: string | null;
}

/**
 * دریافت نام و محتوای Base64 فایل صوتی
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نام و محتوای فایل در data.FileName و data.FileByteBase64
 */
export function voiceDownload(
  voiceId: string,
  timeout?: number,
): Promise<ApiResult<VoiceDownloadData>> {
  return request<VoiceDownloadData>(URL, { VoiceId: voiceId }, timeout);
}
