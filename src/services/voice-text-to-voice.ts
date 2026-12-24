/**
 * ZarinCall TypeScript SDK — تبدیل متن به فایل صوتی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/TextToVoice";

/** مهلت پیش‌فرض این سرویس به ثانیه — پردازش زمان‌بر تبدیل متن به صوت */
const DEFAULT_TIMEOUT = 120;

/** ورودی تبدیل متن به فایل صوتی */
export interface VoiceTextToVoiceInput {
  /** عنوان فایل صوتی */
  title: string;
  /** متنی که به صوت تبدیل می‌شود */
  text: string;
  /** گوینده: آقا = 1، خانم = 2 */
  gender: 1 | 2;
  /** موتور تبدیل صدا: هوش مصنوعی = 1، نسل قبل = 2 */
  speechType: 1 | 2;
  /** مدت نگه‌داری فایل به روز؛ 0 یعنی فقط تبدیل */
  saveDays: number;
  /** مهلت پاسخ به ثانیه؛ پیش‌فرض ۱۲۰ ثانیه، به‌دلیل پردازش زمان‌بر تبدیل متن به صوت */
  timeout?: number;
}

/** نتیجه‌ی تبدیل متن به فایل صوتی */
export interface VoiceTextToVoiceData {
  /** شناسه‌ی فایل صوتی؛ وقتی saveDays بزرگ‌تر از صفر باشد */
  VoiceID: string | null;
  /** محتوای Base64 فایل صوتی؛ وقتی saveDays برابر صفر باشد */
  VoiceBase64: string | null;
}

/**
 * ساخت فایل صوتی از متن با گوینده‌ی آقا یا خانم
 *
 * @param input ورودی تبدیل متن به فایل صوتی؛ مهلت پاسخ با input.timeout، پیش‌فرض ۱۲۰ ثانیه، به‌دلیل پردازش زمان‌بر تبدیل متن به صوت
 * @returns شناسه‌ی فایل در data.VoiceID یا محتوای آن در data.VoiceBase64
 */
export function voiceTextToVoice(input: VoiceTextToVoiceInput): Promise<ApiResult<VoiceTextToVoiceData>> {
  return request<VoiceTextToVoiceData>(
    URL,
    {
      Title: input.title,
      Text: input.text,
      Gender: input.gender,
      SpeechType: input.speechType,
      SaveDays: input.saveDays,
    },
    input.timeout ?? DEFAULT_TIMEOUT,
  );
}
