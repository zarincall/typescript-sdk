# زرین کال – SDK رسمی TypeScript

نسخه‌ی `1.0.0` — Node.js 22.19 و بالاتر — مجوز MIT

## ۱. معرفی زرین کال

**زرین کال** پلتفرم تخصصی **پیام صوتی، تماس تعاملی و هوشمند و ارسال کد تایید تلفنی (OTP)** برای کسب‌وکارهاست و همه‌ی این سرویس‌ها را از طریق **یک وب‌سرویس RESTful** در اختیار نرم‌افزار شما می‌گذارد.

### ویژگی‌های کلیدی

- **کد تایید تلفنی (OTP)** روی موبایل و تلفن ثابت
- **کد تایید با پیش‌اعلان صوتی (OTP2)** برای پخش نام برند یا نکات امنیتی پیش از کد
- **پیام صوتی تکی و گروهی** برای اطلاع‌رسانی و کمپین‌های تلفنی
- **تماس تعاملی** با شماره‌گیری مخاطب و پاسخ پیامکی
- **تماس هوشمند**؛ تبدیل متن به صوت با هوش مصنوعی و برقراری تماس
- **شروع رایگان با ۱۰۰ تماس هدیه** از پنل `https://my.zarincall.ir`
- **کلید به تعداد نامحدود** و امکان **محدودیت IP برای هر کلید**
- احراز هویت استاندارد **Bearer Token** و ورودی و خروجی **JSON**
- **نمونه‌کد آماده برای زبان‌های برنامه‌نویسی** در `https://ws.zarincall.ir/code`
- **محیط تست و مدل‌های JSON** در `https://ws.zarincall.ir/test` و **OpenAPI** در `https://ws.zarincall.ir/json`
- **مستندات Postman** در `https://documenter.getpostman.com/view/15680541/TzRPjUYw`
- **۱۱ سال سابقه**، **بیش از ۱۲٬۰۰۰ کسب‌وکار** و **پایداری ۹۹.۹٪**

## ۲. ثبت‌نام و دریافت کلید

1. **ثبت‌نام**: در پنل کاربری [my.zarincall.ir](https://my.zarincall.ir) حساب رایگان بسازید. حساب جدید **۱۰۰ تماس هدیه** دارد.
2. **ساخت کلید**: وارد پنل [my.zarincall.ir](https://my.zarincall.ir) شوید و از منوی **وب سرویس ← کلیدها** کلید بسازید. تعداد کلیدها **نامحدود** است و برای هر کلید می‌توانید **محدودیت IP** تعیین کنید.
3. **قرار دادن کلید در SDK**: کلید ساخته‌شده در [my.zarincall.ir](https://my.zarincall.ir) را کپی کنید و فقط سمت سرور در متغیر محیطی `ZARINCALL_TOKEN` قرار دهید، سپس به بخش ۳ «شروع سریع» بروید. مانده‌ی اعتبار در همان پنل و با سرویس `User/GetPulse` دیده می‌شود.

> برای هر نرم‌افزار یک کلید مجزا بسازید و پس از تحویل پروژه کلید را حذف کنید.

## ۳. شروع سریع

پیش‌نیاز: Node.js 22.19 یا بالاتر (پیشنهادی: 24 یا 26 LTS) و TypeScript 7.

> **هشدار:** این SDK فقط سمت سرور اجرا می‌شود. توکن زرین کال هرگز نباید به مرورگر برسد.

ابتدا در [my.zarincall.ir](https://my.zarincall.ir) ثبت‌نام کنید و کلید بسازید. سپس پروژه را دریافت و build کنید:

```bash
git clone https://github.com/zarincall/typescript-sdk.git
cd typescript-sdk
npm install
npm run build
```

کلید را در متغیر محیطی قرار دهید:

```bash
# Linux و macOS
export ZARINCALL_TOKEN="YOUR_API_TOKEN"
```

```powershell
# Windows PowerShell
$env:ZARINCALL_TOKEN = "YOUR_API_TOKEN"
```

### نمونه کد شروع سریع

این کد را در فایل `example.ts` در ریشه‌ی پروژه قرار دهید و شماره‌ی خودتان را بنویسید. این فراخوانی تماس واقعی برقرار می‌کند.

```ts
import { messageSendOtp } from "./src/index.js";

const result = await messageSendOtp("482913", "09120000000");

if (!result.success) {
  console.log(`ارسال انجام نشد: ${result.message} (code: ${result.code})`);
} else {
  console.log(`کد تایید ارسال شد. شناسه‌ی پیام: ${result.data?.MsgID}`);
}
```

سپس اجرا کنید:

```bash
npm run build
node dist/example.js
```

### احراز هویت

احراز هویت با استاندارد **Bearer Token** انجام می‌شود:

- کلید را در پنل [my.zarincall.ir](https://my.zarincall.ir)، منوی **وب سرویس ← کلیدها** و به تعداد نامحدود بسازید.
- فقط متغیر محیطی `ZARINCALL_TOKEN` (یا `config.token` در `src/config.ts`) را تنظیم کنید. SDK آن را به‌صورت خودکار در هدر `Authorization: Bearer {token}` همه‌ی درخواست‌ها قرار می‌دهد و هیچ تابعی پارامتر توکن ندارد.
- کلید نامعتبر یا تنظیم‌نشده با `success === false` و `code === 403` برمی‌گردد (بخش ۹).
- محدودیت IP هر کلید از همان پنل تنظیم می‌شود. توکن هرگز نباید به مرورگر برسد.

سه تنظیم `token`، `timeout` و `sslVerify` کنار هم در `src/config.ts` قرار دارند. پس از هر تغییر در این فایل، `npm run build` را دوباره اجرا کنید:

```ts
export const config = {
  token: process.env.ZARINCALL_TOKEN ?? "YOUR_API_TOKEN",
  timeout: 30,
  sslVerify: true,
};
```

### مهلت پاسخ (timeout)

واحد مهلت پاسخ همه‌جا **ثانیه** است.

- تنظیم `config.timeout` مهلت سراسری سرویس‌های سبک است و مقدار پیش‌فرض آن ۳۰ ثانیه است.
- هر سرویس `DEFAULT_TIMEOUT` مخصوص خودش را دارد؛ سرویس‌های حجیم مانند بارگذاری فایل و تبدیل متن به صوت ۱۲۰ ثانیه مهلت دارند و `config.timeout` بر آن‌ها اثر ندارد.
- در هر فراخوانی می‌توانید مهلت را با آرگومان آخر `timeout`، یا در توابعی که آبجکت ورودی می‌گیرند با فیلد `timeout`، تغییر دهید:

```ts
const result = await messageSendOtp("482913", "09120000000", 10); // ۱۰ ثانیه
```

با پایان مهلت، خروجی همان `ApiResult<T>` با `success === false` و متن خطا در `message` است و Promise هرگز reject نمی‌شود.

### اعتبارسنجی SSL

تنظیم `config.sslVerify` به‌صورت پیش‌فرض `true` است و گواهی سرور `ws.zarincall.ir` را بررسی می‌کند.

- این تنظیم سراسری است، برای همه‌ی توابع یکسان اعمال می‌شود و به‌ازای هر فراخوانی قابل تغییر نیست.
- شیء `Agent` یک بار در سطح ماژول ساخته می‌شود؛ بنابراین مقدار `sslVerify` باید **قبل از اولین import هسته** در `src/config.ts` تنظیم شده باشد.
- فقط اگر محیط داخلی شما خطای گواهی می‌دهد و **فقط به‌صورت موقت** آن را `false` کنید. راه‌حل درست، نصب گواهی معتبر روی سرور است.

> **هشدار:** خاموش کردن `sslVerify` امنیت ارتباط را از بین می‌برد. این تنظیم فقط در Node کار می‌کند.

## ۴. قرارداد خروجی

همه‌ی توابع یک `Promise<ApiResult<T>>` با ساختار یکسان برمی‌گردانند:

| فیلد | تایپ | توضیح |
|---|---|---|
| `success` | `boolean` | فقط در صورت موفقیت سرویس `true` است |
| `code` | `number` | کد نتیجه‌ی سرویس |
| `message` | `string \| null` | پیام سرویس یا متن خطا؛ در حالت خطا هرگز `null` نیست |
| `data` | `T \| null` | فیلدهای نتیجه‌ی سرویس؛ در حالت خطا `null` است |

> همیشه اول `success` را بررسی کنید، سپس در صورت `null` نبودن `data`، مقدار آن را بخوانید.

الگوی استاندارد مدیریت خطا:

```ts
import { userGetPulse } from "./src/index.js";

const result = await userGetPulse();

if (!result.success) {
  console.log(`خطا: ${result.message} (code: ${result.code})`);
} else if (result.data !== null) {
  console.log(`مانده‌ی اعتبار: ${result.data.Pulse}`);
}
```

هیچ تابعی `throw` نمی‌کند، پس `try/catch` لازم نیست. در هر شرایطی (خطای شبکه، پاسخ غیر ۲۰۰ یا پاسخ غیرقابل تبدیل) همین شیء برمی‌گردد و اگر خطایی رخ داده باشد، متن آن در `message` است.

## ۵. فهرست کامل وب‌سرویس‌ها

| سرویس | نام فارسی | شرح مختصر | پیاده‌سازی |
|---|---|---|---|
| `Connection/New` | ایجاد نشست | ایجاد توکن موقت برای اتصال سامانه‌ی شما به زرین کال | [connection-new.ts](src/services/connection-new.ts) |
| `Connection/Confirm` | تایید نشست | تایید توکن موقت با کد پیامک‌شده و دریافت شناسه‌ی نشست | [connection-confirm.ts](src/services/connection-confirm.ts) |
| `Connection/IsValid` | بررسی اعتبار نشست | بررسی معتبر بودن یک نشست | [connection-is-valid.ts](src/services/connection-is-valid.ts) |
| `Connection/Terminate` | پایان نشست | خاتمه دادن به یک نشست | [connection-terminate.ts](src/services/connection-terminate.ts) |
| `Message/Send` | ارسال پیام صوتی | ارسال پیام صوتی به یک یا چند گیرنده | [message-send.ts](src/services/message-send.ts) |
| `Message/SendIVC` | ارسال پیام صوتی تعاملی | تماس تعاملی با دریافت عدد از مخاطب و ارسال پیامک | [message-send-ivc.ts](src/services/message-send-ivc.ts) |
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

### ایجاد نشست — `connectionNew()`

ایجاد توکن موقت برای اتصال سامانه‌ی شما به زرین کال.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `businessId` | `string` | بله | شناسه‌ی کسب‌وکار؛ از پشتیبانی زرین کال دریافت می‌شود | `"c6f1b027-94de-4a83-b5c0-7d2e8f61a349"` |
| `userId` | `string` | بله | شناسه‌ی کاربر | `"a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"` |
| `mobile` | `string` | بله | شماره‌ی موبایل کاربر | `"09120000000"` |
| `description` | `string` | بله | شرح نشست | `"اتصال نرم‌افزار فروش"` |

```ts
import { connectionNew } from "./src/index.js";

const result = await connectionNew(
  "c6f1b027-94de-4a83-b5c0-7d2e8f61a349",
  "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643",
  "09120000000",
  "اتصال نرم‌افزار فروش",
);
console.log(result.success ? result.data?.Token : result.message);
```

نمونه‌ی `data`:

```json
{
  "Token": "4B7E92D0-1C5F-4A68-8E3B-F60D27A9C514"
}
```

**نکته:** کد تایید برای کاربر پیامک می‌شود؛ توکن موقت را همراه با همان کد به `connectionConfirm()` بدهید.

### تایید نشست — `connectionConfirm()`

تایید توکن موقت با کد پیامک‌شده و دریافت شناسه‌ی نشست.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `token` | `string` | بله | توکن موقت دریافت‌شده از connectionNew | `"4B7E92D0-1C5F-4A68-8E3B-F60D27A9C514"` |
| `verifyCode` | `string` | بله | کد پیامک‌شده برای کاربر | `"739204"` |

```ts
import { connectionConfirm } from "./src/index.js";

const result = await connectionConfirm("4B7E92D0-1C5F-4A68-8E3B-F60D27A9C514", "739204");
console.log(result.success ? result.data?.ID : result.message);
```

نمونه‌ی `data`:

```json
{
  "ID": "e7b4128f-05d3-4c96-b1fa-3d68c2907e5a"
}
```

**نکته:** شناسه‌ی نشست را نگه دارید؛ برای بررسی اعتبار و پایان نشست لازم است.

### بررسی اعتبار نشست — `connectionIsValid()`

بررسی معتبر بودن یک نشست.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `id` | `string` | بله | شناسه‌ی نشست | `"e7b4128f-05d3-4c96-b1fa-3d68c2907e5a"` |

```ts
import { connectionIsValid } from "./src/index.js";

const result = await connectionIsValid("e7b4128f-05d3-4c96-b1fa-3d68c2907e5a");
console.log(result.success ? "نشست معتبر است." : result.message);
```

فیلد `data` در این سرویس خالی (`null`) است و نتیجه با `success` مشخص می‌شود.

### پایان نشست — `connectionTerminate()`

خاتمه دادن به یک نشست.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `userId` | `string` | بله | شناسه‌ی کاربر | `"a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"` |
| `id` | `string` | بله | شناسه‌ی نشست | `"e7b4128f-05d3-4c96-b1fa-3d68c2907e5a"` |

```ts
import { connectionTerminate } from "./src/index.js";

const result = await connectionTerminate(
  "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643",
  "e7b4128f-05d3-4c96-b1fa-3d68c2907e5a",
);
console.log(result.success ? "نشست پایان یافت." : result.message);
```

فیلد `data` در این سرویس خالی (`null`) است و نتیجه با `success` مشخص می‌شود.

### ارسال پیام صوتی — `messageSend()`

ارسال پیام صوتی به یک یا چند گیرنده.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | `"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"` |
| `numbers` | `string[]` | بله | شماره‌ی موبایل یا تلفن ثابت گیرندگان با صفر ابتدایی | `["09120000000"]` |

مهلت پیش‌فرض این سرویس **۱۲۰ ثانیه** است، به‌دلیل ارسال گروهی و پردازش فهرست گیرندگان.

```ts
import { messageSend } from "./src/index.js";

const result = await messageSend("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18", ["09120000000"]);
console.log(result.success ? result.data?.MsgID : result.message);
```

نمونه‌ی `data`:

```json
{
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند. شناسه‌ی `MsgID` را برای دریافت وضعیت با `messageGet()` نگه دارید.

### ارسال پیام صوتی تعاملی — `messageSendIvc()`

تماس تعاملی با دریافت عدد از مخاطب و ارسال پیامک.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | `"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"` |
| `numbers` | `string[]` | بله | شماره‌ی موبایل یا تلفن ثابت گیرندگان با صفر ابتدایی | `["09120000000"]` |
| `digit` | `number` | بله | عدد تعاملی که مخاطب شماره‌گیری می‌کند | `5` |
| `sms` | `string` | بله | متن پیامک تعاملی | `"درخواست شما دریافت شد."` |

مهلت پیش‌فرض این سرویس **۱۲۰ ثانیه** است، به‌دلیل ارسال گروهی و پردازش فهرست گیرندگان.

```ts
import { messageSendIvc } from "./src/index.js";

const result = await messageSendIvc(
  "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  ["09120000000"],
  5,
  "درخواست شما دریافت شد.",
);
console.log(result.success ? result.data?.MsgID : result.message);
```

نمونه‌ی `data`:

```json
{
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.

### ارسال پیام صوتی هوشمند — `messageSendSmart()`

تبدیل متن اختصاصی هر گیرنده به صوت و برقراری تماس.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `data` | `MessageSendSmartItem[]` | بله | فهرست پیام‌ها؛ هر عضو برای یک گیرنده | جدول زیر |

فیلدهای هر عضو `MessageSendSmartItem`:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `Text` | `string` | بله | متن پیام صوتی هوشمند | `"سفارش شما آماده‌ی تحویل است."` |
| `Number` | `string` | بله | شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی | `"09120000000"` |
| `Gender` | `1 \| 2` | بله | گوینده: آقا = `1`، خانم = `2` | `2` |
| `SpeechType` | `1 \| 2` | بله | موتور تبدیل صدا: هوش مصنوعی = `1`، نسل قبل = `2` | `1` |
| `Digit` | `number` | بله | عدد تعاملی که مخاطب شماره‌گیری می‌کند | `5` |
| `Sms` | `string` | خیر | متن پیامک تعاملی | `"درخواست شما دریافت شد."` |

مهلت پیش‌فرض این سرویس **۱۲۰ ثانیه** است، به‌دلیل تبدیل متن هر گیرنده به صوت.

```ts
import { messageSendSmart } from "./src/index.js";

const result = await messageSendSmart([
  { Text: "سفارش شما آماده‌ی تحویل است.", Number: "09120000000", Gender: 2, SpeechType: 1, Digit: 5 },
]);
console.log(result.success ? result.data?.MsgIDs : result.message);
```

نمونه‌ی `data`:

```json
{
  "MsgIDs": [
    "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
  ]
}
```

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.

### ارسال کد تایید تلفنی (OTP) — `messageSendOtp()`

خواندن کد تایید برای گیرنده با تماس تلفنی.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `code` | `string` | بله | کد تاییدی که برای گیرنده خوانده می‌شود | `"482913"` |
| `number` | `string` | بله | شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی | `"09120000000"` |

```ts
import { messageSendOtp } from "./src/index.js";

const result = await messageSendOtp("482913", "09120000000");
console.log(result.success ? result.data?.MsgID : result.message);
```

نمونه‌ی `data`:

```json
{
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند. کد را در برنامه‌ی خود تولید کنید؛ الگوی کامل در بخش ۷ آمده است.

### ارسال کد تایید با پیش‌اعلان (OTP2) — `messageSendOtp2()`

پخش پیام صوتی دلخواه پیش از خواندن کد تایید.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی پیش‌اعلان | `"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"` |
| `code` | `string` | بله | کد تاییدی که برای گیرنده خوانده می‌شود | `"482913"` |
| `number` | `string` | بله | شماره‌ی موبایل یا تلفن ثابت گیرنده با صفر ابتدایی | `"09120000000"` |

```ts
import { messageSendOtp2 } from "./src/index.js";

const result = await messageSendOtp2(
  "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  "482913",
  "09120000000",
);
console.log(result.success ? result.data?.MsgID : result.message);
```

نمونه‌ی `data`:

```json
{
  "MsgID": "8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"
}
```

**نکته:** این سرویس تماس واقعی برقرار می‌کند و اعتبار حساب شما را مصرف می‌کند.

### حذف پیام صوتی — `messageDelete()`

حذف یک پیام ارسالی.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `msgId` | `string` | بله | شناسه‌ی پیام صوتی | `"8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"` |

```ts
import { messageDelete } from "./src/index.js";

const result = await messageDelete("8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362");
console.log(result.success ? "پیام حذف شد." : result.message);
```

فیلد `data` در این سرویس خالی (`null`) است و نتیجه با `success` مشخص می‌شود.

**نکته:** این سرویس داده را حذف می‌کند؛ پیش از فراخوانی از درستی شناسه مطمئن شوید.

### دریافت اطلاعات پیام صوتی — `messageGet()`

وضعیت ارسال و تعداد موفق و ناموفق یک پیام.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `msgId` | `string` | بله | شناسه‌ی پیام صوتی | `"8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362"` |

```ts
import { messageGet } from "./src/index.js";

const result = await messageGet("8F2D6B14-70AC-4E35-9B7D-1A4C58E0D362");
console.log(result.success ? [result.data?.Data.SendStatus, result.data?.Data.RecSuccess] : result.message);
```

نمونه‌ی `data`:

```json
{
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

**نکته:** `SendStatus` یکی از مقدارهای `0`، `1`، `2`، `3`، `4`، `5`، `6` یا `8` است.

### دریافت مانده‌ی اعتبار — `userGetPulse()`

مانده‌ی اعتبار حساب بر حسب پالس.

این سرویس پارامتر ورودی ندارد.

```ts
import { userGetPulse } from "./src/index.js";

const result = await userGetPulse();
console.log(result.success ? result.data?.Pulse : result.message);
```

نمونه‌ی `data`:

```json
{
  "Pulse": 58200
}
```

**نکته:** این سرویس تماسی برقرار نمی‌کند و برای بررسی درستی کلید نیز مناسب است.

### انتقال اعتبار به کاربر — `userTransferPulse()`

انتقال پالس از حساب کسب‌وکار به کاربر زیرمجموعه.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `userId` | `string` | بله | شناسه‌ی کاربر گیرنده‌ی اعتبار | `"a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"` |
| `pulseAmount` | `number` | بله | مقدار پالس برای انتقال | `500` |
| `description` | `string` | بله | شرح انتقال | `"شارژ ماهانه‌ی کاربر"` |

```ts
import { userTransferPulse } from "./src/index.js";

const result = await userTransferPulse(
  "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643",
  500,
  "شارژ ماهانه‌ی کاربر",
);
console.log(result.success ? "اعتبار منتقل شد." : result.message);
```

فیلد `data` در این سرویس خالی (`null`) است و نتیجه با `success` مشخص می‌شود.

**نکته:** این سرویس اعتبار را از حساب شما منتقل می‌کند؛ شناسه‌ی کاربر و مقدار پالس را پیش از فراخوانی بررسی کنید.

### ثبت‌نام کاربر — `userSignUp()`

ثبت‌نام کاربر زیرمجموعه‌ی کسب‌وکار.

ورودی این تابع یک آبجکت از نوع `UserSignUpInput` است:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `mobile` | `string` | بله | شماره‌ی موبایل | `"09120000000"` |
| `domain` | `string` | خیر | دامنه‌ی کسب‌وکار؛ از پشتیبانی زرین کال دریافت می‌شود | دامنه‌ی دریافتی از پشتیبانی |
| `ownerCode` | `string` | خیر | کد کاربر معرف برای کارمزد معرفی | کد معرف |
| `firstName` | `string` | خیر | نام | نام کاربر |
| `lastName` | `string` | خیر | نام خانوادگی | نام خانوادگی کاربر |
| `company` | `string` | خیر | نام شرکت یا کسب‌وکار | نام شرکت |
| `email` | `string` | خیر | آدرس ایمیل | ایمیل کاربر |

```ts
import { userSignUp } from "./src/index.js";

const result = await userSignUp({
  mobile: "09120000000",
  domain: "دامنه‌ی دریافتی از پشتیبانی",
  firstName: "نام کاربر",
  lastName: "نام خانوادگی کاربر",
});
console.log(result.success ? result.data?.ID : result.message);
```

نمونه‌ی `data`:

```json
{
  "ID": "a3d90c52-6e1b-4f78-8c24-5b7e19f0d643"
}
```

**نکته:** مقدار `domain` برای هر کسب‌وکار ثابت است و از پشتیبانی زرین کال دریافت می‌شود.

### بارگذاری فایل صوتی — `voiceUploadBase64()`

بارگذاری فایل صوتی با محتوای Base64.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `fileName` | `string` | بله | نام فایل صوتی همراه با پسوند | `"welcome.wav"` |
| `fileByteBase64` | `string` | بله | محتوای فایل به‌صورت Base64 | محتوای Base64 فایل |

مهلت پیش‌فرض این سرویس **۱۲۰ ثانیه** است، به‌دلیل ارسال فایل حجیم.

```ts
import { voiceUploadFile } from "./src/index.js";

const result = await voiceUploadFile("./welcome.wav");
console.log(result.success ? result.data?.VoiceID : result.message);
```

نمونه‌ی `data`:

```json
{
  "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"
}
```

**نکته:** هلپر `voiceUploadFile(path)` فایل را از روی دیسک می‌خواند، به Base64 تبدیل و با همین سرویس بارگذاری می‌کند. اگر محتوای Base64 را از قبل دارید، `voiceUploadBase64(fileName, fileByteBase64)` را فراخوانی کنید.

### دریافت مشخصات فایل صوتی — `voiceGet()`

مشخصات یک فایل صوتی ذخیره‌شده.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | `"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"` |

```ts
import { voiceGet } from "./src/index.js";

const result = await voiceGet("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18");
console.log(result.success ? [result.data?.Data.Title, result.data?.Data.Duration] : result.message);
```

نمونه‌ی `data`:

```json
{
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

**نکته:** `VoiceStatus` یکی از مقدارهای `0`، `2` یا `3` است.

### حذف فایل صوتی — `voiceDelete()`

حذف یک فایل صوتی ذخیره‌شده.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | `"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"` |

```ts
import { voiceDelete } from "./src/index.js";

const result = await voiceDelete("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18");
console.log(result.success ? "فایل صوتی حذف شد." : result.message);
```

فیلد `data` در این سرویس خالی (`null`) است و نتیجه با `success` مشخص می‌شود.

**نکته:** این سرویس داده را حذف می‌کند؛ پیش از فراخوانی از درستی شناسه مطمئن شوید.

### فهرست فایل‌های صوتی — `voiceList()`

فهرست صفحه‌بندی‌شده‌ی فایل‌های صوتی حساب.

ورودی این تابع یک آبجکت از نوع `VoiceListInput` است:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `addDateFrom` | `string` | خیر | فیلتر از تاریخ میلادی | `"2026-12-01T00:00:00"` |
| `addDateTo` | `string` | خیر | فیلتر تا تاریخ میلادی | `"2026-12-24T00:00:00"` |
| `voiceStatus` | `VoiceStatus` | خیر | فیلتر وضعیت فایل صوتی: `0`، `2` یا `3` | `2` |
| `page` | `number` | خیر | شماره‌ی صفحه؛ پیش‌فرض ۱ | `1` |
| `pageSize` | `number` | خیر | تعداد در هر صفحه؛ پیش‌فرض ۱۰۰ | `20` |
| `search` | `string` | خیر | کلیدواژه‌ی جستجو | `"خوش‌آمد"` |

```ts
import { voiceList } from "./src/index.js";

const result = await voiceList({ page: 1, pageSize: 20 });
console.log(result.success ? result.data?.DataList?.length : result.message);
```

نمونه‌ی `data`:

```json
{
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

**نکته:** همه‌ی ورودی‌ها اختیاری‌اند و `voiceList()` بدون ورودی، صفحه‌ی نخست را برمی‌گرداند.

### دریافت محتوای فایل صوتی — `voiceDownload()`

دریافت نام و محتوای Base64 فایل صوتی.

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceId` | `string` | بله | شناسه‌ی فایل صوتی | `"5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18"` |

مهلت پیش‌فرض این سرویس **۱۲۰ ثانیه** است، به‌دلیل دریافت فایل حجیم.

```ts
import { voiceDownload } from "./src/index.js";

const result = await voiceDownload("5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18");
console.log(result.success ? result.data?.FileName : result.message);
```

نمونه‌ی `data`:

```json
{
  "FileName": "welcome.wav",
  "FileByteBase64": "UklGRiQAAABXQVZF..."
}
```

**نکته:** برای ذخیره‌ی فایل، محتوا را با `Buffer.from(content, "base64")` به بایت تبدیل کنید.

### تبدیل متن به فایل صوتی — `voiceTextToVoice()`

ساخت فایل صوتی از متن با گوینده‌ی آقا یا خانم.

ورودی این تابع یک آبجکت از نوع `VoiceTextToVoiceInput` است:

| نام | تایپ | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `title` | `string` | بله | عنوان فایل صوتی | `"پیام خوش‌آمد"` |
| `text` | `string` | بله | متنی که به صوت تبدیل می‌شود | `"به فروشگاه ما خوش آمدید."` |
| `gender` | `1 \| 2` | بله | گوینده: آقا = 1، خانم = 2 | `2` |
| `speechType` | `1 \| 2` | بله | موتور تبدیل صدا: هوش مصنوعی = 1، نسل قبل = 2 | `1` |
| `saveDays` | `number` | بله | مدت نگه‌داری فایل به روز؛ 0 یعنی فقط تبدیل | `7` |

مهلت پیش‌فرض این سرویس **۱۲۰ ثانیه** است، به‌دلیل پردازش زمان‌بر تبدیل متن به صوت.

```ts
import { voiceTextToVoice } from "./src/index.js";

const result = await voiceTextToVoice({
  title: "پیام خوش‌آمد",
  text: "به فروشگاه ما خوش آمدید.",
  gender: 2,
  speechType: 1,
  saveDays: 7,
});
console.log(result.success ? result.data?.VoiceID : result.message);
```

نمونه‌ی `data`:

```json
{
  "VoiceID": "5C1E7A90-3D42-4B8F-A6D1-92F0B3E47C18",
  "VoiceBase64": null
}
```

**نکته:** با `saveDays` بزرگ‌تر از صفر، `VoiceID` و با `saveDays` برابر صفر، `VoiceBase64` برمی‌گردد.

## ۷. سناریوهای پرکاربرد

در هر سه سناریو ورودی پیش از ارسال بررسی می‌شود، هر مرحله یک فراخوانی دارد و پس از `success === false` برنامه پیام را نمایش می‌دهد و متوقف می‌شود. مرحله‌ی بعد فقط پس از موفقیت مرحله‌ی قبل اجرا می‌شود.

### سناریوی ۱: ورود با کد تایید تلفنی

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
  return result.success ? "کد تایید ارسال شد." : `ارسال انجام نشد: ${result.message}`;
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

- کد دو دقیقه اعتبار دارد، پس از مصرف حذف می‌شود، حداکثر پنج بار قابل بررسی است و ارسال مجدد تا پایان اعتبار آن ممکن نیست.
- ساختار `Map` درون‌حافظه‌ای فقط برای تست مناسب است؛ در محیط production از Redis با زمان انقضا استفاده کنید.

> **هشدار:** کد تایید را در پاسخ HTTP یا لاگ برنگردانید.

### سناریوی ۲: پیام صوتی از روی متن

```ts
import { messageGet, messageSend, voiceTextToVoice } from "./src/index.js";

export async function sendTextAsVoice(text: string, number: string): Promise<string> {
  if (text.trim() === "" || !/^0\d{10}$/.test(number)) return "متن یا شماره معتبر نیست.";

  const voice = await voiceTextToVoice({
    title: "اطلاع‌رسانی", text, gender: 2, speechType: 1, saveDays: 7,
  });
  if (!voice.success) return `تبدیل متن انجام نشد: ${voice.message}`;
  if (!voice.data?.VoiceID) return "شناسه‌ی فایل صوتی دریافت نشد.";

  const sent = await messageSend(voice.data.VoiceID, [number]);
  if (!sent.success) return `ارسال انجام نشد: ${sent.message}`;
  return `شناسه‌ی پیام: ${sent.data?.MsgID}`; // این شناسه را نگه دارید
}

// در یک درخواست جداگانه، با شناسه‌ی نگه‌داری‌شده
export async function getMessageStatus(msgId: string): Promise<string> {
  const result = await messageGet(msgId);
  if (!result.success) return `وضعیت دریافت نشد: ${result.message}`;
  return `موفق: ${result.data?.Data.RecSuccess}، ناموفق: ${result.data?.Data.RecFailed}`;
}
```

### سناریوی ۳: بررسی مانده‌ی اعتبار پیش از ارسال گروهی

```ts
import { messageSend, userGetPulse } from "./src/index.js";

const MIN_PULSE = 1000; // حداقل اعتبار لازم به تشخیص برنامه‌ی شما

export async function sendCampaign(voiceId: string, numbers: string[]): Promise<string> {
  if (voiceId === "" || numbers.length === 0) return "فایل صوتی یا گیرنده مشخص نیست.";

  const balance = await userGetPulse();
  if (!balance.success) return `اعتبار دریافت نشد: ${balance.message}`;
  if (balance.data === null || balance.data.Pulse < MIN_PULSE) return "اعتبار حساب کافی نیست.";

  const sent = await messageSend(voiceId, numbers);
  if (!sent.success) return `ارسال انجام نشد: ${sent.message}`;
  return `شناسه‌ی پیام: ${sent.data?.MsgID}`;
}
```

## ۸. بررسی اتصال و کلید

این دو گام هیچ تماسی برقرار نمی‌کنند.

**گام ۱: مسیر شبکه**

```bash
curl https://ws.zarincall.ir/apiv2/Connection/Check
```

پاسخ متنی که با `ok` شروع می‌شود یعنی سرور در دسترس است. این سرویس به کلید نیاز ندارد، پس درستی کلید را نشان نمی‌دهد. پاسخ آن JSON نیست و از SDK فراخوانی نمی‌شود.

**گام ۲: درستی کلید** (مناسب برای health check)

```ts
import { userGetPulse } from "./src/index.js";

const result = await userGetPulse();
console.log(result.success ? `کلید معتبر است. مانده: ${result.data?.Pulse}` : result.message);
```

موفق بودن یعنی کلید معتبر است و مانده‌ی اعتبار در `Pulse` برمی‌گردد. کد `403` یعنی کلید نامعتبر است یا IP سرور مجاز نیست.

## ۹. مدیریت خطا

فقط `success` را بررسی کنید:

- مقدار `success === true` یعنی پاسخ پردازش شده و قابل استفاده است و `data` نتیجه‌ی سرویس را دارد.
- هر چیزی غیر از آن یعنی ناموفق؛ دلیل در `message` و معادل عددی همان دلیل در `code` است.

مقدار `code === 403` یعنی مشکل کلید یا محدودیت IP آن. کد HTTP در این SDK وجود ندارد و همه‌ی پاسخ‌ها، حتی ۴۰۳، با همان قالب `ApiResult<T>` برمی‌گردند.

| خطای رایج | راه‌حل |
|---|---|
| توکن تنظیم نشده است | متغیر محیطی `ZARINCALL_TOKEN` را در همان محیط اجرای برنامه تنظیم کنید |
| مسیر خروجی سرور بسته است | دسترسی سرور به `ws.zarincall.ir` را با گام ۱ بخش ۸ بررسی کنید |
| خطای گواهی در محیط داخلی | گواهی معتبر روی سرور نصب کنید؛ بخش ۳، «اعتبارسنجی SSL» |
| اجرای SDK در مرورگر | فراخوانی را به کد سمت سرور منتقل کنید |

> از حلقه‌ی بی‌نهایت پرهیز کنید. تلاش مجدد خودکار توصیه نمی‌شود، چون هر فراخوانی هزینه دارد.

## ۱۰. نکات امنیتی و عملیاتی

- توکن را فقط سمت سرور و در متغیر محیطی نگه دارید.
- در Next.js از Route Handler یا Server Action استفاده کنید و توکن را هرگز در متغیرهای `NEXT_PUBLIC_` قرار ندهید.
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
- تعرفه‌ها: https://www.zarincall.ir/pricing/
- تلفن: `90009955`
- ایمیل: info@zarincall.ir
- نشانی: تهران، خیابان مطهری، پلاک ۲۸
- شبکه‌های اجتماعی: [تلگرام](https://t.me/zarincall)، [بله](https://ble.ir/zarincall)، [روبیکا](https://rubika.ir/zarincall)، [اینستاگرام](https://instagram.com/zarincall)، [لینکدین](https://linkedin.com/company/zarincall)
