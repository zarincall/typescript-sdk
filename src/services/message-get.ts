/**
 * ZarinCall TypeScript SDK — دریافت اطلاعات پیام صوتی
 *
 * @see https://www.zarincall.ir
 */

import { config } from "../config.js";
import { request, type ApiResult } from "../core.js";

const URL = "https://ws.zarincall.ir/apiv2/Message/Get";

/** مهلت پیش‌فرض این سرویس به ثانیه — سرویس سبک، از تنظیم سراسری */
const DEFAULT_TIMEOUT = config.timeout;

/** وضعیت ارسال پیام */
export type SendStatus = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8;

/** اطلاعات یک پیام صوتی */
export interface MessageDataModel {
  /** شناسه‌ی پیام صوتی */
  MsgID: string | null;
  /** شناسه‌ی فایل صوتی */
  VoiceID: string | null;
  /** عنوان پیام صوتی یا کمپین */
  Title: string | null;
  /** تاریخ ثبت به میلادی */
  AddDate: string;
  /** تاریخ ثبت به شمسی */
  AddDateFarsi: string | null;
  /** تاریخ تنظیم‌شده برای ارسال به میلادی */
  ScheduleDate: string;
  /** تاریخ تنظیم‌شده برای ارسال به شمسی */
  ScheduleDateFarsi: string | null;
  /** تعداد درخواست */
  RecCount: number;
  /** وضعیت ارسال */
  SendStatus: SendStatus;
  /** تاریخ انجام ارسال به میلادی */
  SendDate: string | null;
  /** تاریخ انجام ارسال به شمسی */
  SendDateFarsi: string | null;
  /** تعداد ارسال موفق */
  RecSuccess: number;
  /** تعداد ارسال ناموفق */
  RecFailed: number;
  /** شرح ارسال */
  SendDes: string | null;
}

/** نتیجه‌ی دریافت اطلاعات پیام صوتی */
export interface MessageGetData {
  /** اطلاعات پیام صوتی */
  Data: MessageDataModel;
}

/**
 * وضعیت ارسال و تعداد موفق و ناموفق یک پیام
 *
 * @param msgId شناسه‌ی پیام صوتی
 * @param timeout مهلت پاسخ به ثانیه؛ پیش‌فرض ۳۰ ثانیه (تنظیم سراسری)، چون سرویس سبک است
 * @returns اطلاعات پیام در data.Data
 */
export function messageGet(
  msgId: string,
  timeout: number = DEFAULT_TIMEOUT,
): Promise<ApiResult<MessageGetData>> {
  return request<MessageGetData>(URL, { MsgID: msgId }, timeout);
}
