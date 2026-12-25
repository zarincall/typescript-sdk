<div dir="rtl">

# زرین کال – SDK رسمی TypeScript

نسخه‌ی `2.0.0` — Node.js 22.19 و بالاتر — مجوز MIT

## ۱. معرفی زرین کال

**زرین کال** پلتفرم تخصصی **پیام صوتی، تماس تعاملی و هوشمند و کد تایید تلفنی (OTP)** است که صدای کسب‌وکار شما را در چند ثانیه به مشتریانتان می‌رساند. با یک **وب‌سرویس RESTful**، نرم‌افزار شما مستقیماً با موبایل و تلفن ثابت تماس می‌گیرد؛ از ارسال کد تایید تا اطلاع‌رسانی گروهی و گفت‌وگوی تعاملی. با **پایداری ۹۹.۹٪**، پیام‌های مهم خود را با اطمینان به زرین کال بسپارید. همین امروز رایگان ثبت‌نام کنید و با **تماس هدیه** شروع کنید.

### ویژگی‌های کلیدی

- **کد تایید تلفنی (OTP)** روی موبایل و تلفن ثابت
- **کد تایید با پیش‌اعلان صوتی (OTP2)** برای پخش نام برند یا نکات امنیتی پیش از کد
- **پیام صوتی تکی و گروهی** برای اطلاع‌رسانی و کمپین‌های تلفنی
- **تماس تعاملی** با شماره‌گیری مخاطب و پاسخ پیامکی
- **تماس هوشمند**؛ تبدیل متن به صوت با هوش مصنوعی و برقراری تماس
- **شروع رایگان با تماس هدیه** از پنل `https://my.zarincall.ir`
- **کلید به تعداد نامحدود** و امکان **محدودیت IP برای هر کلید**
- احراز هویت استاندارد **Bearer Token** و ورودی و خروجی **JSON**
- **نمونه‌کد آماده برای زبان‌های برنامه‌نویسی** در `https://ws.zarincall.ir/code`
- **محیط تست و مدل‌های JSON** در `https://ws.zarincall.ir/test` و **OpenAPI** در `https://ws.zarincall.ir/json`
- **مستندات Postman** در `https://documenter.getpostman.com/view/15680541/TzRPjUYw`
- **پایداری ۹۹.۹٪**

## ۲. ثبت‌نام و دریافت کلید

1. **ثبت‌نام**: در پنل کاربری [my.zarincall.ir](https://my.zarincall.ir) حساب رایگان بسازید. حساب جدید **تماس هدیه** دارد.
2. **ساخت کلید**: وارد پنل [my.zarincall.ir](https://my.zarincall.ir) شوید و از منوی **وب سرویس ← کلیدها** کلید بسازید. تعداد کلیدها **نامحدود** است و برای هر کلید می‌توانید **محدودیت IP** تعیین کنید.
3. **قرار دادن کلید در SDK**: کلید ساخته‌شده در [my.zarincall.ir](https://my.zarincall.ir) را کپی کنید و فقط سمت سرور در متغیر محیطی `ZARINCALL_TOKEN` قرار دهید، سپس به بخش ۳ «شروع سریع» بروید. مانده‌ی اعتبار در همان پنل و با سرویس `User/GetPulse` دیده می‌شود.

> برای هر نرم‌افزار یک کلید مجزا بسازید و پس از تحویل پروژه کلید را حذف کنید.

## ۳. شروع سریع

پیش‌نیاز: Node.js 22.19 یا بالاتر (پیشنهادی: 24 یا 26 LTS) و TypeScript 7.

> **هشدار:** این SDK فقط سمت سرور اجرا می‌شود. کلید زرین کال هرگز نباید به مرورگر برسد.

ابتدا در [my.zarincall.ir](https://my.zarincall.ir) ثبت‌نام کنید و کلید بسازید. سپس پروژه را دریافت و build کنید:

</div>

```bash
git clone https://github.com/zarincall/typescript-sdk.git
cd typescript-sdk
npm install
npm run build
```

<div dir="rtl">

کلید را در متغیر محیطی قرار دهید:

</div>

```bash
# Linux و macOS
export ZARINCALL_TOKEN="YOUR_API_TOKEN"
```

```powershell
# Windows PowerShell
$env:ZARINCALL_TOKEN = "YOUR_API_TOKEN"
```

<div dir="rtl">

### نمونه کد شروع سریع

این کد را در فایل `example.ts` در ریشه‌ی پروژه قرار دهید و شماره‌ی خودتان را بنویسید. این فراخوانی تماس واقعی برقرار می‌کند.

</div>

```ts
import { messageSendOtp } from "./src/index.js";

const result = await messageSendOtp("482913", "09120000000");

if (!result.R_Success) {
  console.log(`ارسال انجام نشد: ${result.R_Message ?? result.R_Error} (code: ${result.R_Code})`);
} else {
  console.log(`کد تایید ارسال شد. شناسه‌ی پیام: ${result.MsgID}`);
}
```

<div dir="rtl">

سپس اجرا کنید:

</div>

```bash
npm run build
node dist/example.js
```

<div dir="rtl">

### احراز هویت

احراز هویت با استاندارد **Bearer Token** انجام می‌شود:

- کلید را در پنل [my.zarincall.ir](https://my.zarincall.ir)، منوی **وب سرویس ← کلیدها** و به تعداد نامحدود بسازید.
- فقط متغیر محیطی `ZARINCALL_TOKEN` (یا `config.token` در `src/config.ts`) را تنظیم کنید. SDK آن را به‌صورت خودکار در هدر <code dir="ltr">Authorization: Bearer {token}</code> همه‌ی درخواست‌ها قرار می‌دهد و هیچ تابعی پارامتر کلید ندارد.
- کلید نامعتبر یا تنظیم‌نشده با `R_Success === false` و `R_Code === 403` برمی‌گردد (بخش ۹).
- محدودیت IP هر کلید از همان پنل تنظیم می‌شود. کلید هرگز نباید به مرورگر برسد.

سه تنظیم `token`، `timeout` و `sslVerify` کنار هم در `src/config.ts` قرار دارند. پس از هر تغییر در این فایل، `npm run build` را دوباره اجرا کنید:

</div>

```ts
export const config = {
  token: process.env.ZARINCALL_TOKEN ?? "YOUR_API_TOKEN",
  timeout: 90,
  sslVerify: true,
};
```

<div dir="rtl">

### تنظیم Timeout

مقدار Timeout همه‌جا به **ثانیه** است و مقدار سراسری آن برای همه‌ی سرویس‌ها ۹۰ ثانیه است.

- مقدار سراسری با `config.timeout` در `src/config.ts` تغییر می‌کند.
- در هر فراخوانی می‌توانید آن را با آرگومان آخر `timeout`، یا در توابعی که آبجکت ورودی می‌گیرند با فیلد `timeout`، تغییر دهید:

</div>

```ts
const result = await messageSendOtp("482913", "09120000000", 10); // ۱۰ ثانیه
```

<div dir="rtl">

پس از پایان Timeout، خروجی همان ساختار با `R_Success === false` و متن خطا در `R_Message` است و Promise هرگز reject نمی‌شود.

### اعتبارسنجی SSL

تنظیم `config.sslVerify` به‌صورت پیش‌فرض `true` است و گواهی سرور `ws.zarincall.ir` را بررسی می‌کند.

- این تنظیم سراسری است، برای همه‌ی توابع یکسان اعمال می‌شود و به‌ازای هر فراخوانی قابل تغییر نیست.
- شیء `Agent` یک بار در سطح ماژول ساخته می‌شود؛ بنابراین مقدار `sslVerify` باید **قبل از اولین import هسته** در `src/config.ts` تنظیم شده باشد.
- فقط اگر محیط داخلی شما خطای گواهی می‌دهد و **فقط به‌صورت موقت** آن را `false` کنید. راه‌حل درست، نصب گواهی معتبر روی سرور است.

> **هشدار:** خاموش کردن `sslVerify` امنیت ارتباط را از بین می‌برد. این تنظیم فقط در Node کار می‌کند.

## ۴. قرارداد خروجی

خروجی هر تابع همان پاسخ وب‌سرویس زرین کال است، با همان ساختار و همان نام فیلدها در OpenAPI. چهار فیلد وضعیت در همه‌ی سرویس‌ها وجود دارد:

| فیلد | تایپ | توضیح |
|---|---|---|
| `R_Success` | `boolean` | فقط در صورت موفق بودن درخواست `true` است |
| `R_Code` | `number` | کد نتیجه‌ی سرویس |
| `R_Error` | `string \| null` | عنوان خطای سرویس |
| `R_Message` | `string \| null` | پیام سرویس یا دلیل خطا |

فیلدهای نتیجه‌ی هر سرویس، مثل `MsgID` یا `Pulse`، کنار همین چهار فیلد می‌آیند. تایپ خروجی <code dir="ltr">Promise&lt;ApiResult&lt;T&gt;&gt;</code> است و پس از بررسی `R_Success`، فیلدهای نتیجه با تایپ کامل در دسترس‌اند.

> **همیشه اول `R_Success` را بررسی کنید، سپس فیلدهای نتیجه را بخوانید.**

الگوی استاندارد مدیریت خطا:

</div>

```ts
import { userGetPulse } from "./src/index.js";

const result = await userGetPulse();

if (!result.R_Success) {
  console.log(`خطا: ${result.R_Message ?? result.R_Error} (code: ${result.R_Code})`);
} else {
  console.log(`مانده‌ی اعتبار: ${result.Pulse}`);
}
```

<div dir="rtl">

هیچ تابعی `throw` نمی‌کند، پس `try/catch` لازم نیست. اگر پاسخی از سرور نرسد یا قابل خواندن نباشد، همین چهار فیلد با `R_Success = false`، `R_Code = 0` و متن خطا در `R_Message` برمی‌گردند.

## ۵. فهرست کامل وب‌سرویس‌ها

| سرویس | نام فارسی | شرح مختصر | پیاده‌سازی |
|---|---|---|---|
| `Connection/New` | ایجاد نشست | ایجاد توکن موقت برای اتصال سامانه‌ی شما به زرین کال | [connection-new.ts](src/services/connection-new.ts) |
| `Connection/Confirm` | تایید نشست | تایید توکن موقت با کد پیامک‌شده و دریافت شناسه‌ی نشست | [connection-confirm.ts](src/services/connection-confirm.ts) |
| `Connection/IsValid` | بررسی اعتبار نشست | بررسی معتبر بودن یک نشست | [connection-is-valid.ts](src/services/connection-is-valid.ts) |
| `Connection/Terminate` | پایان نشست | خاتمه دادن به یک نشست | [connection-terminate.ts](src/services/connection-terminate.ts) |
| `Connection/Check` | بررسی اتصال | بررسی در دسترس بودن سرور زرین کال | [connection-check.ts](src/services/connection-check.ts) |
| `Message/Send` (GET) | ارسال پیام صوتی | ارسال پیام صوتی با متد GET | [message-send.ts](src/services/message-send.ts) |
| `Message/Send` (POST) | ارسال پیام صوتی | ارسال پیام صوتی به یک یا چند گیرنده | [message-send.ts](src/services/message-send.ts) |
| `Message/SendIVC` (GET) | ارسال پیام صوتی تعاملی | تماس تعاملی با متد GET | [message-send-ivc.ts](src/services/message-send-ivc.ts) |
| `Message/SendIVC` (POST) | ارسال پیام صوتی تعاملی | تماس تعاملی با دریافت عدد از مخاطب و ارسال پیامک | [message-send-ivc.ts](src/services/message-send-ivc.ts) |
| `Message/SendSmart` | ارسال پیام صوتی هوشمند | تبدیل متن اختصاصی هر گیرنده به صوت و برقراری تماس | [message-send-smart.ts](src/services/message-send-smart.ts) |
| `Message/SendOTP` | ارسال کد تایید تلفنی (OTP) | خواندن کد تایید برای گیرنده با تماس تلفنی | [message-send-otp.ts](src/services/message-send-otp.ts) |
| `Message/SendOTP2` | ارسال کد تایید با پیش‌اعلان (OTP2) | پخش پیام صوتی دلخواه پیش از خواندن کد تایید | [message-send-otp2.ts](src/services/message-send-otp2.ts) |
| `Message/Delete` | حذف پیام صوتی | حذف یک پیام ارسالی | [message-delete.ts](src/services/message-delete.ts) |
| `Message/Get` | دریافت اطلاعات پیام صوتی | وضعیت ارسال و تعداد موفق و ناموفق یک پیام | [message-get.ts](src/services/message-get.ts) |
| `User/GetPulse` | دریافت مانده‌ی اعتبار | مانده‌ی اعتبار حساب بر حسب پالس | [user-get-pulse.ts](src/services/user-get-pulse.ts) |
| `User/TransferPulse` | انتقال اعتبار به کاربر | انتقال پالس از حساب کسب‌وکار به کاربر زیرمجموعه | [user-transfer-pulse.ts](src/services/user-transfer-pulse.ts) |
| `User/SignUp` | ثبت‌نام کاربر | ثبت‌نام کاربر زیرمجموعه‌ی کسب‌وکار | [user-sign-up.ts](src/services/user-sign-up.ts) |
| `Voice/UploadBase64` | بارگذاری فایل صوتی | بارگذاری فایل صوتی با محتوای Base64 | [voice-upload-base64.ts](src/services/voice-upload-base64.ts) |
| `Voice/Get` | دریافت مشخصات فایل صوتی | مشخصات یک فایل صوتی ذخیره‌شده | [voice-get.ts](src/services/voice-get.ts) |
| `Voice/Delete` | حذف فایل صوتی | حذف یک فایل صوتی ذخیره‌شده | [voice-delete.ts](src/services/voice-delete.ts) |
| `Voice/List` | فهرست فایل‌های صوتی | فهرست صفحه‌بندی‌شده‌ی فایل‌های صوتی حساب | [voice-list.ts](src/services/voice-list.ts) |
| `Voice/Download` | دریافت محتوای فایل صوتی | دریافت نام و محتوای Base64 فایل صوتی | [voice-download.ts](src/services/voice-download.ts) |
| `Voice/TextToVoice` | تبدیل متن به فایل صوتی | ساخت فایل صوتی از متن با گوینده‌ی آقا یا خانم | [voice-text-to-voice.ts](src/services/voice-text-to-voice.ts) |

## ۶. راهنمای هر سرویس

همه‌ی نمونه‌ها مانند بخش ۳ در ریشه‌ی پروژه اجرا می‌شوند.

### ایجاد نشست — Connection/New

ایجاد توکن موقت برای اتصال سامانه‌ی شما به زرین کال، با تابع <code dir="ltr">connectionNew()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `businessId` | `string` | بله | شناسه‌ی کسب‌وکار؛ از پشتیبانی زرین کال دریافت می‌شود | <code dir="ltr">"c6f1b027-94de-4a83-b5c0-7d2e8f61a349"</code> |
| `userId` | `string` | بله | شناسه‌ی کاربر | <code dir="ltr">"a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"</code> |
| `mobile` | `string` | بله | شماره‌ی موبایل کاربر | <code dir="ltr">"09120000000"</code> |
| `description` | `string` | بله | شرح نشست | `"اتصال نرم‌افزار فروش"` |

</div>

```ts
import { connectionNew } from "./src/index.js";

const result = await connectionNew(
  "c6f1b027-94de-4a83-b5c0-7d2e8f61a349",
  "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643",
  "09120000000",
  "اتصال نرم‌افزار فروش",
);
console.log(result.R_Success ? result.Token : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "Token": "4B7E92D0-1C5F-4A68-8E3B-F60D27A9C514"
}
```

<div dir="rtl">

**نکته:** کد تایید برای کاربر پیامک می‌شود؛ توکن موقت را همراه با همان کد به <code dir="ltr">connectionConfirm()</code> بدهید.

### تایید نشست — Connection/Confirm

تایید توکن موقت با کد پیامک‌شده و دریافت شناسه‌ی نشست، با تابع <code dir="ltr">connectionConfirm()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `token` | `string` | بله | توکن موقت دریافت‌شده از connectionNew | <code dir="ltr">"4B7E92D0-1C5F-4A68-8E3B-F60D27A9C514"</code> |
| `verifyCode` | `string` | بله | کد پیامک‌شده برای کاربر | <code dir="ltr">"739204"</code> |

</div>

```ts
import { connectionConfirm } from "./src/index.js";

const result = await connectionConfirm("4B7E92D0-1C5F-4A68-8E3B-F60D27A9C514", "739204");
console.log(result.R_Success ? result.ID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "ID": "e7b4128f-05d3-4c96-b1fa-3d68c2907e5a"
}
```

<div dir="rtl">

**نکته:** شناسه‌ی نشست را نگه دارید؛ برای بررسی اعتبار و پایان نشست لازم است.

### بررسی اعتبار نشست — Connection/IsValid

بررسی معتبر بودن یک نشست، با تابع <code dir="ltr">connectionIsValid()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `id` | `string` | بله | شناسه‌ی نشست | <code dir="ltr">"e7b4128f-05d3-4c96-b1fa-3d68c2907e5a"</code> |

</div>

```ts
import { connectionIsValid } from "./src/index.js";

const result = await connectionIsValid("e7b4128f-05d3-4c96-b1fa-3d68c2907e5a");
console.log(result.R_Success ? "نشست معتبر است." : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null
}
```

<div dir="rtl">

این سرویس فیلد نتیجه ندارد؛ نتیجه را از `R_Success` بخوانید.

### پایان نشست — Connection/Terminate

خاتمه دادن به یک نشست، با تابع <code dir="ltr">connectionTerminate()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `userId` | `string` | بله | شناسه‌ی کاربر | <code dir="ltr">"a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"</code> |
| `id` | `string` | بله | شناسه‌ی نشست | <code dir="ltr">"e7b4128f-05d3-4c96-b1fa-3d68c2907e5a"</code> |

</div>

```ts
import { connectionTerminate } from "./src/index.js";

const result = await connectionTerminate(
  "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643",
  "e7b4128f-05d3-4c96-b1fa-3d68c2907e5a",
);
console.log(result.R_Success ? "نشست پایان یافت." : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null
}
```

<div dir="rtl">

این سرویس فیلد نتیجه ندارد؛ نتیجه را از `R_Success` بخوانید.

### بررسی اتصال — Connection/Check

بررسی در دسترس بودن سرور زرین کال، با تابع <code dir="ltr">connectionCheck()</code>.

این سرویس پارامتر ورودی ندارد.

</div>

```ts
import { connectionCheck } from "./src/index.js";

const result = await connectionCheck();
console.log(result.R_Success ? result.R_Message : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

پاسخ سرور فقط یک متن است که با `ok` شروع می‌شود و SDK آن را در `R_Message` می‌گذارد؛ مثل `ok-639337525814345107`.

**نکته:** این سرویس به کلید نیاز ندارد، پس درستی کلید را نشان نمی‌دهد.

### ارسال پیام صوتی — Message/Send (GET)

ارسال پیام صوتی با متد GET، با تابع <code dir="ltr">messageSendGet()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |
| `numbers` | `string` | بله | شماره‌ی گیرنده با صفر ابتدایی | <code dir="ltr">"09120000000"</code> |

</div>

```ts
import { messageSendGet } from "./src/index.js";

const result = await messageSendGet("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18", "09120000000");
console.log(result.R_Success ? result.MsgID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند. در متد GET، کلید در آدرس ارسال می‌شود و ممکن است در لاگ سرور یا پروکسی بماند؛ نسخه‌ی POST پیشنهاد می‌شود.

### ارسال پیام صوتی — Message/Send (POST)

ارسال پیام صوتی به یک یا چند گیرنده، با تابع <code dir="ltr">messageSend()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |
| `numbers` | <code dir="ltr">string[]</code> | بله | شماره‌ی موبایل یا تلفن ثابت گیرندگان با صفر ابتدایی | <code dir="ltr">["09120000000"]</code> |

</div>

```ts
import { messageSend } from "./src/index.js";

const result = await messageSend("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18", ["09120000000"]);
console.log(result.R_Success ? result.MsgID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند. شناسه‌ی `MsgID` را برای دریافت وضعیت با <code dir="ltr">messageGet()</code> نگه دارید.

### ارسال پیام صوتی تعاملی — Message/SendIVC (GET)

تماس تعاملی با متد GET، با تابع <code dir="ltr">messageSendIvcGet()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |
| `numbers` | `string` | بله | شماره‌ی گیرنده با صفر ابتدایی | <code dir="ltr">"09120000000"</code> |
| `digit` | `number` | بله | عدد تعاملی که مخاطب شماره‌گیری می‌کند | `5` |
| `sms` | `string` | خیر | متن پیامک تعاملی | `"درخواست شما دریافت شد."` |

</div>

```ts
import { messageSendIvcGet } from "./src/index.js";

const result = await messageSendIvcGet(
  "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  "09120000000",
  5,
  "درخواست شما دریافت شد.",
);
console.log(result.R_Success ? result.MsgID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند. در متد GET، کلید در آدرس ارسال می‌شود و ممکن است در لاگ سرور یا پروکسی بماند؛ نسخه‌ی POST پیشنهاد می‌شود.

### ارسال پیام صوتی تعاملی — Message/SendIVC (POST)

تماس تعاملی با دریافت عدد از مخاطب و ارسال پیامک، با تابع <code dir="ltr">messageSendIvc()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |
| `numbers` | <code dir="ltr">string[]</code> | بله | شماره‌ی موبایل یا تلفن ثابت گیرندگان با صفر ابتدایی | <code dir="ltr">["09120000000"]</code> |
| `digit` | `number` | بله | عدد تعاملی که مخاطب شماره‌گیری می‌کند | `5` |
| `sms` | `string` | بله | متن پیامک تعاملی | `"درخواست شما دریافت شد."` |

</div>

```ts
import { messageSendIvc } from "./src/index.js";

const result = await messageSendIvc(
  "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  ["09120000000"],
  5,
  "درخواست شما دریافت شد.",
);
console.log(result.R_Success ? result.MsgID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.

### ارسال پیام صوتی هوشمند — Message/SendSmart

تبدیل متن اختصاصی هر گیرنده به صوت و برقراری تماس، با تابع <code dir="ltr">messageSendSmart()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `data` | <code dir="ltr">MessageSendSmartItem[]</code> | بله | فهرست پیام‌ها؛ هر عضو برای یک گیرنده | جدول زیر |

فیلدهای هر عضو `MessageSendSmartItem`:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `Text` | `string` | بله | متن پیام صوتی هوشمند | `"سفارش شما آماده‌ی تحویل است."` |
| `Number` | `string` | بله | شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی | <code dir="ltr">"09120000000"</code> |
| `Gender` | `1 \| 2` | بله | گوینده: آقا = `1`، خانم = `2` | `2` |
| `SpeechType` | `1 \| 2` | بله | موتور تبدیل صدا: هوش مصنوعی = `1`، نسل قبل = `2` | `1` |
| `Digit` | `number` | بله | عدد تعاملی که مخاطب شماره‌گیری می‌کند | `5` |
| `Sms` | `string` | خیر | متن پیامک تعاملی | `"درخواست شما دریافت شد."` |

</div>

```ts
import { messageSendSmart } from "./src/index.js";

const result = await messageSendSmart([
  { Text: "سفارش شما آماده‌ی تحویل است.", Number: "09120000000", Gender: 2, SpeechType: 1, Digit: 5 },
]);
console.log(result.R_Success ? result.MsgIDs : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgIDs": [
    "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
  ]
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.

### ارسال کد تایید تلفنی (OTP) — Message/SendOTP

خواندن کد تایید برای گیرنده با تماس تلفنی، با تابع <code dir="ltr">messageSendOtp()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `code` | `string` | بله | کد تاییدی که برای گیرنده خوانده می‌شود | <code dir="ltr">"482913"</code> |
| `number` | `string` | بله | شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی | <code dir="ltr">"09120000000"</code> |

</div>

```ts
import { messageSendOtp } from "./src/index.js";

const result = await messageSendOtp("482913", "09120000000");
console.log(result.R_Success ? result.MsgID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند. کد را در برنامه‌ی خود تولید کنید؛ الگوی کامل در بخش ۷ آمده است.

### ارسال کد تایید با پیش‌اعلان (OTP2) — Message/SendOTP2

پخش پیام صوتی دلخواه پیش از خواندن کد تایید، با تابع <code dir="ltr">messageSendOtp2()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی پیش‌اعلان | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |
| `code` | `string` | بله | کد تاییدی که برای گیرنده خوانده می‌شود | <code dir="ltr">"482913"</code> |
| `number` | `string` | بله | شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی | <code dir="ltr">"09120000000"</code> |

</div>

```ts
import { messageSendOtp2 } from "./src/index.js";

const result = await messageSendOtp2(
  "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  "482913",
  "09120000000",
);
console.log(result.R_Success ? result.MsgID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.

### حذف پیام صوتی — Message/Delete

حذف یک پیام ارسالی، با تابع <code dir="ltr">messageDelete()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `msgId` | `string` | بله | شناسه‌ی پیام صوتی | <code dir="ltr">"8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"</code> |

</div>

```ts
import { messageDelete } from "./src/index.js";

const result = await messageDelete("8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362");
console.log(result.R_Success ? "پیام حذف شد." : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null
}
```

<div dir="rtl">

این سرویس فیلد نتیجه ندارد؛ نتیجه را از `R_Success` بخوانید.

**نکته:** این سرویس داده را حذف می‌کند؛ پیش از فراخوانی از درستی شناسه مطمئن شوید.

### دریافت اطلاعات پیام صوتی — Message/Get

وضعیت ارسال و تعداد موفق و ناموفق یک پیام، با تابع <code dir="ltr">messageGet()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `msgId` | `string` | بله | شناسه‌ی پیام صوتی | <code dir="ltr">"8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"</code> |

</div>

```ts
import { messageGet } from "./src/index.js";

const result = await messageGet("8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362");
console.log(result.R_Success ? [result.Data.SendStatus, result.Data.RecSuccess] : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "Data": {
    "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362",
    "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
    "Title": "اطلاع‌رسانی مشتریان",
    "AddDate": "2026-12-24T10:15:00",
    "AddDateFarsi": "1405/10/3 10:15:00",
    "ScheduleDate": "2026-12-24T10:15:00",
    "ScheduleDateFarsi": "1405/10/3 10:15:00",
    "RecCount": 250,
    "SendStatus": 4,
    "SendDate": "2026-12-24T10:16:00",
    "SendDateFarsi": "1405/10/3 10:16:00",
    "RecSuccess": 241,
    "RecFailed": 9,
    "SendDes": null
  }
}
```

<div dir="rtl">

**نکته:** `SendStatus` یکی از مقدارهای `0`، `1`، `2`، `3`، `4`، `5`، `6` یا `8` است.

### دریافت مانده‌ی اعتبار — User/GetPulse

مانده‌ی اعتبار حساب بر حسب پالس، با تابع <code dir="ltr">userGetPulse()</code>.

این سرویس پارامتر ورودی ندارد.

</div>

```ts
import { userGetPulse } from "./src/index.js";

const result = await userGetPulse();
console.log(result.R_Success ? result.Pulse : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "Pulse": 58200
}
```

<div dir="rtl">

**نکته:** این سرویس تماسی برقرار نمی‌کند و برای بررسی درستی کلید نیز مناسب است.

### انتقال اعتبار به کاربر — User/TransferPulse

انتقال پالس از حساب کسب‌وکار به کاربر زیرمجموعه، با تابع <code dir="ltr">userTransferPulse()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `userId` | `string` | بله | شناسه‌ی کاربر گیرنده‌ی اعتبار | <code dir="ltr">"a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"</code> |
| `pulseAmount` | `number` | بله | مقدار پالس برای انتقال | `500` |
| `description` | `string` | بله | شرح انتقال | `"شارژ ماهانه‌ی کاربر"` |

</div>

```ts
import { userTransferPulse } from "./src/index.js";

const result = await userTransferPulse(
  "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643",
  500,
  "شارژ ماهانه‌ی کاربر",
);
console.log(result.R_Success ? "اعتبار منتقل شد." : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null
}
```

<div dir="rtl">

این سرویس فیلد نتیجه ندارد؛ نتیجه را از `R_Success` بخوانید.

**نکته:** این سرویس اعتبار را از حساب شما منتقل می‌کند؛ شناسه‌ی کاربر و مقدار پالس را پیش از فراخوانی بررسی کنید.

### ثبت‌نام کاربر — User/SignUp

ثبت‌نام کاربر زیرمجموعه‌ی کسب‌وکار، با تابع <code dir="ltr">userSignUp()</code>.

ورودی این تابع یک آبجکت از نوع `UserSignUpInput` است:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `mobile` | `string` | بله | شماره‌ی موبایل | <code dir="ltr">"09120000000"</code> |
| `domain` | `string` | خیر | دامنه‌ی کسب‌وکار؛ از پشتیبانی زرین کال دریافت می‌شود | دامنه‌ی دریافتی از پشتیبانی |
| `ownerCode` | `string` | خیر | کد کاربر معرف برای کارمزد معرفی | کد معرف |
| `firstName` | `string` | خیر | نام | نام کاربر |
| `lastName` | `string` | خیر | نام خانوادگی | نام خانوادگی کاربر |
| `company` | `string` | خیر | نام شرکت یا کسب‌وکار | نام شرکت |
| `email` | `string` | خیر | آدرس ایمیل | ایمیل کاربر |

</div>

```ts
import { userSignUp } from "./src/index.js";

const result = await userSignUp({
  mobile: "09120000000",
  domain: "دامنه‌ی دریافتی از پشتیبانی",
  firstName: "نام کاربر",
  lastName: "نام خانوادگی کاربر",
});
console.log(result.R_Success ? result.ID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "ID": "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"
}
```

<div dir="rtl">

**نکته:** مقدار `domain` برای هر کسب‌وکار ثابت است و از پشتیبانی زرین کال دریافت می‌شود.

### بارگذاری فایل صوتی — Voice/UploadBase64

بارگذاری فایل صوتی با محتوای Base64، با تابع <code dir="ltr">voiceUploadBase64()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `fileName` | `string` | بله | نام فایل صوتی همراه با پسوند | <code dir="ltr">"welcome.wav"</code> |
| `fileByteBase64` | `string` | بله | محتوای فایل به‌صورت Base64 | محتوای Base64 فایل |

</div>

```ts
import { voiceUploadFile } from "./src/index.js";

const result = await voiceUploadFile("./welcome.wav");
console.log(result.R_Success ? result.VoiceID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"
}
```

<div dir="rtl">

**نکته:** هلپر <code dir="ltr">voiceUploadFile(path)</code> فایل را از روی دیسک می‌خواند، به Base64 تبدیل و با همین سرویس بارگذاری می‌کند. اگر محتوای Base64 را از قبل دارید، <code dir="ltr">voiceUploadBase64(fileName, fileByteBase64)</code> را فراخوانی کنید.

### دریافت مشخصات فایل صوتی — Voice/Get

مشخصات یک فایل صوتی ذخیره‌شده، با تابع <code dir="ltr">voiceGet()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |

</div>

```ts
import { voiceGet } from "./src/index.js";

const result = await voiceGet("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18");
console.log(result.R_Success ? [result.Data.Title, result.Data.Duration] : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "Data": {
    "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
    "AddDate": "2026-12-24T10:15:00",
    "AddDateFarsi": "1405/10/3 10:15:00",
    "Title": "پیام خوش‌آمد",
    "Duration": 12,
    "VoiceStatus": 2,
    "MediaTypeName": "audio/wav",
    "DataSize": 192044,
    "StoreForEver": false
  }
}
```

<div dir="rtl">

**نکته:** `VoiceStatus` یکی از مقدارهای `0`، `2` یا `3` است.

### حذف فایل صوتی — Voice/Delete

حذف یک فایل صوتی ذخیره‌شده، با تابع <code dir="ltr">voiceDelete()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |

</div>

```ts
import { voiceDelete } from "./src/index.js";

const result = await voiceDelete("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18");
console.log(result.R_Success ? "فایل صوتی حذف شد." : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null
}
```

<div dir="rtl">

این سرویس فیلد نتیجه ندارد؛ نتیجه را از `R_Success` بخوانید.

**نکته:** این سرویس داده را حذف می‌کند؛ پیش از فراخوانی از درستی شناسه مطمئن شوید.

### فهرست فایل‌های صوتی — Voice/List

فهرست صفحه‌بندی‌شده‌ی فایل‌های صوتی حساب، با تابع <code dir="ltr">voiceList()</code>.

ورودی این تابع یک آبجکت از نوع `VoiceListInput` است:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `addDateFrom` | `string` | خیر | فیلتر از تاریخ میلادی | <code dir="ltr">"2026-12-01T00:00:00"</code> |
| `addDateTo` | `string` | خیر | فیلتر تا تاریخ میلادی | <code dir="ltr">"2026-12-24T00:00:00"</code> |
| `voiceStatus` | `VoiceStatus` | خیر | فیلتر وضعیت فایل صوتی: `0`، `2` یا `3` | `2` |
| `page` | `number` | خیر | شماره‌ی صفحه؛ پیش‌فرض ۱ | `1` |
| `pageSize` | `number` | خیر | تعداد در هر صفحه؛ پیش‌فرض ۱۰۰ | `20` |
| `search` | `string` | خیر | کلیدواژه‌ی جستجو | `"خوش‌آمد"` |

</div>

```ts
import { voiceList } from "./src/index.js";

const result = await voiceList({ page: 1, pageSize: 20 });
console.log(result.R_Success ? result.DataList?.length : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "DataList": [
    {
      "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
      "AddDate": "2026-12-24T10:15:00",
      "AddDateFarsi": "1405/10/3 10:15:00",
      "Title": "پیام خوش‌آمد",
      "Duration": 12,
      "VoiceStatus": 2,
      "MediaTypeName": "audio/wav",
      "DataSize": 192044,
      "StoreForEver": false
    }
  ]
}
```

<div dir="rtl">

**نکته:** همه‌ی ورودی‌ها اختیاری‌اند و <code dir="ltr">voiceList()</code> بدون ورودی، صفحه‌ی نخست را برمی‌گرداند.

### دریافت محتوای فایل صوتی — Voice/Download

دریافت نام و محتوای Base64 فایل صوتی، با تابع <code dir="ltr">voiceDownload()</code>.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | <code dir="ltr">"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"</code> |

</div>

```ts
import { voiceDownload } from "./src/index.js";

const result = await voiceDownload("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18");
console.log(result.R_Success ? result.FileName : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "FileName": "welcome.wav",
  "FileByteBase64": "UklGRiQAAABXQVZF..."
}
```

<div dir="rtl">

**نکته:** برای ذخیره‌ی فایل، محتوا را با <code dir="ltr">Buffer.from(content, "base64")</code> به بایت تبدیل کنید.

### تبدیل متن به فایل صوتی — Voice/TextToVoice

ساخت فایل صوتی از متن با گوینده‌ی آقا یا خانم، با تابع <code dir="ltr">voiceTextToVoice()</code>.

ورودی این تابع یک آبجکت از نوع `VoiceTextToVoiceInput` است:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `title` | `string` | بله | عنوان فایل صوتی | `"پیام خوش‌آمد"` |
| `text` | `string` | بله | متنی که به صوت تبدیل می‌شود | `"به فروشگاه ما خوش آمدید."` |
| `gender` | `1 \| 2` | بله | گوینده: آقا = 1، خانم = 2 | `2` |
| `speechType` | `1 \| 2` | بله | موتور تبدیل صدا: هوش مصنوعی = 1، نسل قبل = 2 | `1` |
| `saveDays` | `number` | بله | مدت نگه‌داری فایل به روز؛ 0 یعنی فقط تبدیل | `7` |

</div>

```ts
import { voiceTextToVoice } from "./src/index.js";

const result = await voiceTextToVoice({
  title: "پیام خوش‌آمد",
  text: "به فروشگاه ما خوش آمدید.",
  gender: 2,
  speechType: 1,
  saveDays: 7,
});
console.log(result.R_Success ? result.VoiceID : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

نمونه‌ی خروجی:

</div>

```json
{
  "R_Success": true,
  "R_Code": 200,
  "R_Error": null,
  "R_Message": null,
  "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  "VoiceBase64": null
}
```

<div dir="rtl">

**نکته:** با `saveDays` بزرگ‌تر از صفر، `VoiceID` و با `saveDays` برابر صفر، `VoiceBase64` برمی‌گردد.

## ۷. سناریوهای پرکاربرد

در هر سه سناریو ورودی پیش از ارسال بررسی می‌شود، هر مرحله یک فراخوانی دارد و پس از `R_Success === false` برنامه پیام را نمایش می‌دهد و متوقف می‌شود. مرحله‌ی بعد فقط پس از موفقیت مرحله‌ی قبل اجرا می‌شود.

### سناریوی ۱: ورود با کد تایید تلفنی

</div>

```ts
import { randomInt } from "node:crypto";
import { messageSendOtp } from "./src/index.js";

const codes = new Map<string, { code: string; expiresAt: number; attempts: number }>();

export async function sendLoginCode(mobile: string): Promise<string> {
  if (!/^09\d{9}$/.test(mobile)) return "شماره‌ی موبایل معتبر نیست.";
  const saved = codes.get(mobile);
  if (saved && Date.now() < saved.expiresAt) return "تا پایان اعتبار کد قبلی صبر کنید.";

  const code = String(randomInt(100000, 1000000));
  codes.set(mobile, { code, expiresAt: Date.now() + 120_000, attempts: 0 });
  const result = await messageSendOtp(code, mobile);
  return result.R_Success ? "کد تایید ارسال شد." : `ارسال انجام نشد: ${result.R_Message ?? result.R_Error}`;
}

export function verifyLoginCode(mobile: string, input: string): boolean {
  const saved = codes.get(mobile);
  if (!saved || Date.now() >= saved.expiresAt || saved.attempts >= 5) return false;
  saved.attempts += 1;
  if (saved.code !== input) return false;
  codes.delete(mobile);
  return true;
}
```

<div dir="rtl">

- کد دو دقیقه اعتبار دارد، پس از مصرف حذف می‌شود، حداکثر پنج بار قابل بررسی است و ارسال مجدد تا پایان اعتبار آن ممکن نیست.
- ساختار `Map` درون‌حافظه‌ای فقط برای تست مناسب است؛ در محیط production از Redis با زمان انقضا استفاده کنید.

> **هشدار:** کد تایید را در پاسخ HTTP یا لاگ برنگردانید.

### سناریوی ۲: پیام صوتی از روی متن

</div>

```ts
import { messageGet, messageSend, voiceTextToVoice } from "./src/index.js";

export async function sendTextAsVoice(text: string, number: string): Promise<string> {
  if (text.trim() === "" || !/^0\d{10}$/.test(number)) return "متن یا شماره معتبر نیست.";

  const voice = await voiceTextToVoice({
    title: "اطلاع‌رسانی", text, gender: 2, speechType: 1, saveDays: 7,
  });
  if (!voice.R_Success) return `تبدیل متن انجام نشد: ${voice.R_Message ?? voice.R_Error}`;
  if (!voice.VoiceID) return "شناسه‌ی فایل صوتی دریافت نشد.";

  const sent = await messageSend(voice.VoiceID, [number]);
  if (!sent.R_Success) return `ارسال انجام نشد: ${sent.R_Message ?? sent.R_Error}`;
  return `شناسه‌ی پیام: ${sent.MsgID}`; // این شناسه را نگه دارید
}

// در یک درخواست جداگانه، با شناسه‌ی نگه‌داری‌شده
export async function getMessageStatus(msgId: string): Promise<string> {
  const result = await messageGet(msgId);
  if (!result.R_Success) return `وضعیت دریافت نشد: ${result.R_Message ?? result.R_Error}`;
  return `موفق: ${result.Data.RecSuccess}، ناموفق: ${result.Data.RecFailed}`;
}
```

<div dir="rtl">

### سناریوی ۳: بررسی مانده‌ی اعتبار پیش از ارسال گروهی

</div>

```ts
import { messageSend, userGetPulse } from "./src/index.js";

const MIN_PULSE = 1000; // حداقل اعتبار لازم به تشخیص برنامه‌ی شما

export async function sendCampaign(voiceId: string, numbers: string[]): Promise<string> {
  if (voiceId === "" || numbers.length === 0) return "فایل صوتی یا گیرنده مشخص نیست.";

  const balance = await userGetPulse();
  if (!balance.R_Success) return `اعتبار دریافت نشد: ${balance.R_Message ?? balance.R_Error}`;
  if (balance.Pulse < MIN_PULSE) return "اعتبار حساب کافی نیست.";

  const sent = await messageSend(voiceId, numbers);
  if (!sent.R_Success) return `ارسال انجام نشد: ${sent.R_Message ?? sent.R_Error}`;
  return `شناسه‌ی پیام: ${sent.MsgID}`;
}
```

<div dir="rtl">

## ۸. بررسی اتصال و کلید

این دو گام هیچ تماسی برقرار نمی‌کنند.

**گام ۱: مسیر شبکه**

</div>

```ts
import { connectionCheck } from "./src/index.js";

const result = await connectionCheck();
console.log(result.R_Success ? "سرور در دسترس است." : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

موفق بودن یعنی سرور در دسترس است. این سرویس به کلید نیاز ندارد، پس درستی کلید را نشان نمی‌دهد. همین بررسی بدون SDK:

</div>

```bash
curl https://ws.zarincall.ir/apiv2/Connection/Check
```

<div dir="rtl">

**گام ۲: درستی کلید** (مناسب برای health check)

</div>

```ts
import { userGetPulse } from "./src/index.js";

const result = await userGetPulse();
console.log(result.R_Success ? `کلید معتبر است. مانده: ${result.Pulse}` : result.R_Message ?? result.R_Error);
```

<div dir="rtl">

موفق بودن یعنی کلید معتبر است و مانده‌ی اعتبار در `Pulse` برمی‌گردد. کد `403` یعنی کلید نامعتبر است یا IP سرور مجاز نیست.

## ۹. مدیریت خطا

فقط `R_Success` را بررسی کنید:

- مقدار `R_Success === true` یعنی سرویس موفق بوده و فیلدهای نتیجه قابل استفاده‌اند.
- هر چیزی غیر از آن یعنی ناموفق؛ دلیل در `R_Message` یا `R_Error` و کد آن در `R_Code` است.

مقدار `R_Code === 403` یعنی مشکل کلید یا محدودیت IP آن. پاسخ سرور با هر کد HTTP، حتی ۴۰۳، با همین ساختار برمی‌گردد.

| خطای رایج | راه‌حل |
|---|---|
| کلید تنظیم نشده است | متغیر محیطی `ZARINCALL_TOKEN` را در همان محیط اجرای برنامه تنظیم کنید |
| مسیر خروجی سرور بسته است | دسترسی سرور به `ws.zarincall.ir` را با گام ۱ بخش ۸ بررسی کنید |
| خطای گواهی در محیط داخلی | گواهی معتبر روی سرور نصب کنید؛ بخش ۳، «اعتبارسنجی SSL» |
| اجرای SDK در مرورگر | فراخوانی را به کد سمت سرور منتقل کنید |

> از حلقه‌ی بی‌نهایت پرهیز کنید. تلاش مجدد خودکار توصیه نمی‌شود، چون هر فراخوانی هزینه دارد.

## ۱۰. نکات امنیتی و عملیاتی

- کلید را فقط سمت سرور و در متغیر محیطی نگه دارید.
- در Next.js از Route Handler یا Server Action استفاده کنید و کلید را هرگز در متغیرهای <code dir="ltr">NEXT_PUBLIC_</code> قرار ندهید.
- پس از تحویل پروژه کلید را حذف کنید؛ مالک پروژه باید کلید خودش را بسازد.
- روی فرم‌ها قفل ضد ارسال دوباره بگذارید.
- ورودی کاربر را پیش از ارسال اعتبارسنجی کنید.

## ۱۱. پشتیبانی و منابع

- وب‌سایت: https://www.zarincall.ir
- پنل کاربری: https://my.zarincall.ir
- نمونه‌کد سایر زبان‌ها: https://ws.zarincall.ir/code
- محیط تست: https://ws.zarincall.ir/test
- OpenAPI: https://ws.zarincall.ir/json
- مستندات Postman: https://documenter.getpostman.com/view/15680541/TzRPjUYw
- مخزن: https://github.com/zarincall/typescript-sdk
- تعرفه‌ها: [zarincall.ir/pricing](https://www.zarincall.ir/pricing/)
- تلفن: `90009955`
- ایمیل: info@zarincall.ir
- نشانی: تهران، خیابان مطهری، پلاک ۲۸
- شبکه‌های اجتماعی: [تلگرام](https://t.me/zarincall)، [بله](https://ble.ir/zarincall)، [روبیکا](https://rubika.ir/zarincall)، [اینستاگرام](https://instagram.com/zarincall)، [لینکدین](https://linkedin.com/company/zarincall)

</div>
