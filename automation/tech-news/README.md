# Technology News Automation — اتوماسیون خبر روزانه

**هر روز، خودکار، ۵ خبر تاپ فناوری و هوش مصنوعی — دوزبانه — روی amirmotefaker.ir**

این پوشه مغز «تحریریه فناوری» سایت است. خروجی آن فایل `apps/web/content/news/daily/<yyyy-MM-dd>.json` است که خط تولید بیلد (`apps/web/scripts/build-news.mjs`) آن را به‌صورت خودکار با آرشیو تاریخی ۸۹۵ مطلبی وردپرس ادغام می‌کند؛ نیازی به کار دستی نیست.

---

## معماری

```
منابع RSS معتبر ──► Update-TopTechNews.ps1 ──► daily/<date>.json ──► build-news.mjs ──► Next.js SSG ──► استقرار
   (۶ فید)          امتیازدهی + ددوپ + خلاصه‌سازی         (قرارداد داده)      (ادغام با آرشیو)      (OpenNext/Cloudflare)
```

- **منابع:** TechCrunch AI، VentureBeat AI، MIT Technology Review، TechCrunch، The Verge، Ars Technica (قابل افزودن در آرایه `$feeds`).
- **انتخاب هوشمند:** هر خبر با کلیدواژه‌های هوش مصنوعی (وزن بالا)، فناوری (وزن متوسط)، تازگی (۲۴ ساعت اخیر) و اعتبار منبع امتیاز می‌گیرد؛ ۵ خبر برتر پس از حذف تکراری‌ها انتخاب می‌شوند.
- **ددوپ دائمی:** رجیستری `state/published.json` تضمین می‌کند هیچ خبری دو بار منتشر نشود.
- **خلاصه‌سازی دوزبانه:** اگر `OPENAI_API_KEY` تنظیم باشد، هر خبر به یک کارت سردبیری فارسی + انگلیسی (تیتر، خلاصه، بدنه ۳ تا ۵ پاراگرافی) بازنویسی می‌شود؛ بدون کلید، خبر با خلاصه وفادارِ منبع و مقدمه سردبیری منتشر می‌شود.

## اجرای دستی (PowerShell 7)

```powershell
# آزمایش محلی — فقط فایل امروز را می‌سازد
./automation/tech-news/Update-TopTechNews.ps1

# بازنویسی سردبیری با مدل + کامیت و پوش (ترغیب خط استقرار)
./automation/tech-news/Update-TopTechNews.ps1 -Count 5 -Model gpt-4o-mini -Push

# انتشار مجدد امروز
./automation/tech-news/Update-TopTechNews.ps1 -Force
```

## اجرای خودکار

### ۱) GitHub Actions (پیشنهادی — بدون نیاز به سرور)

ورک‌فلو `.github/workflows/tech-news-daily.yml` هر روز ساعت **۰۹:۰۰ به وقت تهران** اجرا می‌شود. کافی است این Secret را در تنظیمات ریپو اضافه کنید:

| Secret | مقدار |
|---|---|
| `OPENAI_API_KEY` | کلید API سازگار با OpenAI (اختیاری ولی توصیه‌شده) |
| `OPENAI_BASE_URL` | در صورت استفاده از سرویس دیگر (پیش‌فرض: `https://api.openai.com/v1`) |
| `NEWS_MODEL` | نام مدل (پیش‌فرض: `gpt-4o-mini`) |

کامیت خودکار، خط استقرار موجود (OpenNext → Cloudflare) را فعال می‌کند.

### ۲) ویندوز / Task Scheduler (اجرای محلی)

```powershell
# یک‌بار در روز، ساعت ۹ صبح، روی سیستم شخصی
$action  = New-ScheduledTaskAction -Execute "pwsh" -Argument "-NoProfile -File C:\path\to\repo\automation\tech-news\Update-TopTechNews.ps1 -Push"
$trigger = New-ScheduledTaskTrigger -Daily -At 9am
Register-ScheduledTask -TaskName "AmirMotefaker Daily News" -Action $action -Trigger $trigger
```

## قرارداد داده (خروجی)

```json
{
  "date": "2026-11-27",
  "generatedAt": "2026-11-27T05:30:12Z",
  "items": [
    {
      "id": "daily-20261127-01",
      "slug": "daily-2026-11-27-<english-slug>",
      "title": "…فارسی…",
      "titleEn": "…English…",
      "excerpt": "…فارسی…",
      "excerptEn": "…English…",
      "bodyHtml": "<p>…</p>",
      "bodyHtmlEn": "<p>…</p>",
      "publishedAt": "2026-11-27T05:30:12Z",
      "sourceName": "تک‌کرانچ",
      "sourceUrl": "https://techcrunch.com/…",
      "categories": [{ "name": "هوش مصنوعی" }, { "name": "فناوری" }],
      "tags": ["OpenAI", "LLM"]
    }
  ]
}
```

## نکات عملیاتی

- فایل‌های `daily/` کامیت می‌شوند (تاریخچه دائمی خبر)؛ دیتای تولیدی بیلد (`content/news/generated/`) هرگز کامیت نمی‌شود.
- اگر همه فیدها در دسترس نباشند، اسکریپت با هشدار ادامه می‌دهد؛ اگر هیچ کاندیدای تازه‌ای نباشد، فایل نمی‌سازد تا آرشیو «خالی» منتشر نشود.
- برای افزودن منبع جدید فقط یک ردیف به آرایه `$feeds` اضافه کنید (URL + وزن اعتبار + نام فارسی).
