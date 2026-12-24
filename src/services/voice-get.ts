/**
 * ZarinCall TypeScript SDK — دریافت مشخصات فایل صوتی
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/Get";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/** وضعیت فایل صوتی */
export type VoiceStatus = 0 | 2 | 3;

/** مشخصات یک فایل صوتی */
export interface VoiceDataModel {
  /** شناسه‌ی فایل صوتی */
  VoiceID: string | null;
  /** تاریخ درج به میلادی */
  AddDate: string;
  /** تاریخ درج به شمسی */
  AddDateFarsi: string | null;
  /** عنوان فایل صوتی */
  Title: string | null;
  /** مدت فایل صوتی به ثانیه */
  Duration: number;
  /** وضعیت فایل صوتی */
  VoiceStatus: VoiceStatus;
  /** نوع محتوا */
  MediaTypeName: string | null;
  /** اندازه‌ی فایل به بایت */
  DataSize: number;
  /** وضعیت ذخیره‌ی بلندمدت */
  StoreForEver: boolean;
}

/** نتیجه‌ی دریافت مشخصات فایل صوتی */
export interface VoiceGetData {
  /** مشخصات فایل صوتی */
  Data: VoiceDataModel;
}

/**
 * مشخصات یک فایل صوتی ذخیره‌شده
 *
 * @param voiceId شناسه‌ی فایل صوتی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns مشخصات فایل در data.Data
 */
export function voiceGet(
  voiceId: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<VoiceGetData>> {
  return request<VoiceGetData>(URL, { VoiceID: voiceId }, timeout);
}
