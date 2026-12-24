/**
 * ZarinCall TypeScript SDK
 * ارسال پیام صوتی هوشمند
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/SendSmart";

/** پیام اختصاصی یک گیرنده */
export interface MessageSendSmartItem {
  /** متن پیام صوتی هوشمند */
  Text: string;
  /** شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی */
  Number: string;
  /** گوینده: آقا = 1، خانم = 2 */
  Gender: 1 | 2;
  /** موتور تبدیل صدا: هوش مصنوعی = 1، نسل قبل = 2 */
  SpeechType: 1 | 2;
  /** عدد تعاملی که مخاطب شماره‌گیری می‌کند */
  Digit: number;
  /** متن پیامک تعاملی */
  Sms?: string;
}

/** نتیجه‌ی ارسال پیام صوتی هوشمند */
export interface MessageSendSmartData {
  /** شناسه‌های پیام‌های صوتی */
  MsgIDs: string[] | null;
}

/**
 * تبدیل متن اختصاصی هر گیرنده به صوت و برقراری تماس
 *
 * این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.
 *
 * @param data فهرست پیام‌ها؛ هر عضو برای یک گیرنده
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns شناسه‌های پیام در data.MsgIDs
 */
export function messageSendSmart(
  data: MessageSendSmartItem[],
  timeout?: number,
): Promise<ApiResult<MessageSendSmartData>> {
  return request<MessageSendSmartData>(URL, { Data: data }, timeout);
}
