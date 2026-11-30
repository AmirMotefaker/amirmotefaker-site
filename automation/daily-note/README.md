# Daily Note Automation — یادداشت روزانه تحلیلی

**هر روز، خودکار، یک یادداشت حرفه‌ای تحلیلی دوزبانه از گزارش‌های مرجع جهانی کسب‌وکار، بازاریابی و کارآفرینی — روی amirmotefaker.ir**

## منابع مرجع

| ناشر | وزن | روش دریافت |
|---|---|---|
| McKinsey & Company | 3.0 | فید RSS رسمی |
| Brand Finance | 2.9 | فید RSS + اسکرپ صفحه insights |
| Kantar | 2.8 | فید + اسکرپ صفحه news |
| Interbrand | 2.8 | اسکرپ صفحه insights |
| Forbes | 2.6 | فید RSS بخش Business |

خروجی: `apps/web/content/notes/daily/<yyyy-MM-dd>.json` — صفحه اختصاصی هر یادداشت در مسیر `/<locale>/notes/<slug>` رندر می‌شود.

## گردش کار روزانه (GitHub Actions)

ورک‌فلو `.github/workflows/daily-note.yml` هر روز ساعت **۰۸:۳۰ تهران** (۰۵:۰۰ UTC) اجرا می‌شود:

1. جمع‌آوری و امتیازدهی مقالات روز از ۵ ناشر مرجع (کلیدواژه‌های استراتژی/برند/بازاریابی/کارآفرینی + تازگی)
2. انتخاب بهترین مقاله منتشرنشده (رجیستری `state/published.json` از تکرار جلوگیری می‌کند)
3. دریافت متن کامل مقاله (در صورت بلاک بودن، از خلاصه فید استفاده می‌شود)
4. تحلیل و نگارش یادداشت اصیل دوزبانه با **GitHub Models** (`openai/gpt-4o-mini`) — **کاملاً رایگان**، بدون نیاز به هیچ کلید یا پرداخت خارجی؛ از `GITHUB_TOKEN` خودِ ورک‌فلو استفاده می‌کند
5. کامیت خودکار + انتشار با خط استقرار ArvanCloud

## اجرای دستی

```bash
# فقط جمع‌آوری و رتبه‌بندی کاندیدها (بدون AI و بدون نوشتن فایل)
DRY_RUN=1 node automation/daily-note/fetch-note.mjs

# تولید و انتشار یادداشت امروز (نیازمند OPENAI_API_KEY)
OPENAI_API_KEY=... OPENAI_BASE_URL=https://models.github.ai/inference \
  NOTE_MODEL=openai/gpt-4o-mini node automation/daily-note/fetch-note.mjs

# انتشار مجدد (بازنویسی فایل امروز)
FORCE=1 ...
```

## قرارداد داده

```json
{
  "date": "2026-11-30",
  "generatedAt": "ISO-8601",
  "note": {
    "id", "slug", "titleFa", "titleEn",
    "excerptFa", "excerptEn",
    "bodyHtmlFa", "bodyHtmlEn",
    "categoryFa", "categoryEn", "tags",
    "readingMinutesFa", "readingMinutesEn",
    "rating", "ratingNoteFa",
    "sourcePublisher", "sourceTitle", "sourceUrl",
    "publishedAt", "model"
  }
}
```

قواعد تحریریه (در پرامپت سیستم تثبیت شده):
- یادداشت **تحلیل اصیل** است، نه ترجمه؛ صدای یک کارآفرین باتجربه
- هیچ عدد، نقل‌قول یا نامی بیرون از منبع ساخته نمی‌شود
- پایان هر یادداشت: «جمع‌بندی تحریریه» با توصیه عملی برای سازندگان محصول
