/**
 * ZarinCall TypeScript SDK
 * ورودی اصلی؛ همه‌ی سرویس‌ها و تایپ‌ها از همین فایل export می‌شوند
 *
 * @see https://www.zarincall.ir
 */

export type { ApiResult, ApiStatus } from "./core.js";

export * from "./services/connection-new.js";
export * from "./services/connection-confirm.js";
export * from "./services/connection-is-valid.js";
export * from "./services/connection-terminate.js";
export * from "./services/connection-check.js";
export * from "./services/message-send.js";
export * from "./services/message-send-ivc.js";
export * from "./services/message-send-smart.js";
export * from "./services/message-send-otp.js";
export * from "./services/message-send-otp2.js";
export * from "./services/message-delete.js";
export * from "./services/message-get.js";
export * from "./services/user-get-pulse.js";
export * from "./services/user-transfer-pulse.js";
export * from "./services/user-sign-up.js";
export * from "./services/voice-upload-base64.js";
export * from "./services/voice-get.js";
export * from "./services/voice-delete.js";
export * from "./services/voice-list.js";
export * from "./services/voice-download.js";
export * from "./services/voice-text-to-voice.js";
