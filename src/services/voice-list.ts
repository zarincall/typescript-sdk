/**
 * ZarinCall TypeScript SDK
 * فهرست فایل‌های صوتی
 *
 * @see https://www.zarincall.ir
 */

import { request, type ApiResult } from "../core.js";
import type { VoiceDataModel, VoiceStatus } from "./voice-get.js";

const URL = "https://ws.zarincall.ir/apiv2/Voice/List";

/** فیلترها و صفحه‌بندی فهرست فایل‌های صوتی */
export interface VoiceListInput {
  /** فیلتر از تاریخ میلادی */
  addDateFrom?: string;
  /** فیلتر تا تاریخ میلادی */
  addDateTo?: string;
  /** فیلتر وضعیت فایل صوتی */
  voiceStatus?: VoiceStatus;
  /** شماره‌ی صفحه؛ پیش‌فرض ۱ */
  page?: number;
  /** تعداد در هر صفحه؛ پیش‌فرض ۱۰۰ */
  pageSize?: number;
  /** کلیدواژه‌ی جستجو */
  search?: string;
  /** مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری */
  timeout?: number;
}

/** نتیجه‌ی فهرست فایل‌های صوتی */
export interface VoiceListData {
  /** فهرست فایل‌های صوتی */
  DataList: VoiceDataModel[] | null;
}

/**
 * فهرست صفحه‌بندی‌شده‌ی فایل‌های صوتی حساب
 *
 * @param input فیلترها و صفحه‌بندی فهرست فایل‌های صوتی؛ مقدار Timeout با input.timeout
 * @returns فهرست فایل‌ها در data.DataList
 */
export function voiceList(input: VoiceListInput = {}): Promise<ApiResult<VoiceListData>> {
  return request<VoiceListData>(
    URL,
    {
      AddDateFrom: input.addDateFrom,
      AddDateTo: input.addDateTo,
      VoiceStatus: input.voiceStatus,
      Page: input.page ?? 1,
      PageSize: input.pageSize ?? 100,
      Search: input.search,
    },
    input.timeout,
  );
}
