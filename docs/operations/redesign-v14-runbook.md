# Runbook بازطراحی v14 + خط تولید خبر — راهنمای اجرا

این سند راهنمای گام‌به‌گام اعمال بازطراحی روی مخزن `amirmotefaker-site` و فعال‌سازی خبر روزانه است. همه مراحل با PowerShell انجام می‌شود.

## ۰) پیش‌نیازها

- PowerShell 7+ (`pwsh`)، Node.js 22+، git
- دسترسی push به `github.com/AmirMotefaker/amirmotefaker-site`
- (اختیاری، توصیه‌شده) کلید API سازگار با OpenAI برای بازنویسی سردبیری دوزبانه

## ۱) اعمال تغییرات (دو روش)

### روش الف — اعمال پچ (اگر کلون محلی دارید)

```powershell
cd amirmotefaker-site
git checkout -b redesign/v14-news-v2
git apply redesign-v14-news-v2.patch
git add -A
git commit -m "feat: news v2 static architecture + v14 design system + daily news automation"
```

### روش ب — جایگزینی کامل سورس

محتوای `amirmotefaker-redesign-v14.zip` را جایگزین پوشه کد کنید (دیتای خبر وردپرس و همه مستندات داخل آن موجود است) و ادامه دهید.

## ۲) تست کامل قبل از انتشار

```powershell
pwsh ./scripts/Test-Redesign.ps1
```

این اسکریپت: `npm ci` + لینت صفرخطا + بیلد کامل (تولید ۱۹۸۰ صفحه استاتیک) + تست دود روی سرور محلی (صفحه اصلی دوزبانه، آرشیو خبر غیرخالی، صفحه‌بندی، مقاله نمونه با JSON-LD، فید RSS پر، llms.txt و نقشه سایت). اگر همه چیز سبز بود، ادامه دهید.

> نکته: تست دود محلی برای کلرک، پرچم `NEWS_ROUTING_SMOKE=1` را استفاده می‌کند و به کلید واقعی نیاز ندارد. پروداکشن کلید خود را از تنظیمات Cloudflare می‌خواند.

## ۳) انتشار

```powershell
# از طریق Pull Request (پیشنهادی — گیت CI موجود اجرا می‌شود)
pwsh ./scripts/Publish-Redesign.ps1

# یا مستقیم روی main
pwsh ./scripts/Publish-Redesign.ps1 -ToMain
```

پس از merge، خط استقرار موجود (OpenNext → Cloudflare) فعال می‌شود.

## ۴) فعال‌سازی خبر روزانه خودکار

1. در تنظیمات ریپو (Settings → Secrets and variables → Actions) این Secretها را اضافه کنید:
   - `OPENAI_API_KEY` — کلید API (برای بازنویسی دوزبانه)
   - `OPENAI_BASE_URL` — فقط اگر از سرویس دیگری استفاده می‌کنید
   - `NEWS_MODEL` — مثلاً `gpt-4o-mini` (پیش‌فرض)
2. ورک‌فلو `Daily Tech News` (.github/workflows/tech-news-daily.yml) هر روز ساعت **۰۹:۰۰ تهران** خودکار اجرا می‌شود. از تب Actions می‌توانید دستی هم اجرا کنید (Run workflow).
3. کامیت خودکار `news(daily): top 5 ...` را ببینید؛ دیپلوی بعد از آن انجام می‌شود.

### اجرای محلی (جایگزین GitHub Actions)

```powershell
# یک‌بار دستی
./automation/tech-news/Update-TopTechNews.ps1 -Model gpt-4o-mini -Push

# زمان‌بندی روی ویندوز (هر روز ۹ صبح)
$action  = New-ScheduledTaskAction -Execute "pwsh" -Argument "-NoProfile -File C:\path\to\repo\automation\tech-news\Update-TopTechNews.ps1 -Push"
$trigger = New-ScheduledTaskTrigger -Daily -At 9am
Register-ScheduledTask -TaskName "AmirMotefaker Daily News" -Action $action -Trigger $trigger
```

## ۵) پایش بعد از انتشار

- Google Search Console: پوشش ایندکس صفحات `/fa/news/...` (پس از چند هفته باید به سمت ۱۸۰۰ برود)
- یک بار در هفته فایل `automation/tech-news/state/published.json` را چک کنید که رشد روزانه ~۵ آیتم دارد
- `/feed.xml` باید همیشه ۵۰ آیتم داشته باشد؛ اگر خالی بود یعنی خط تولید دچار مشکل شده

## ۶) چک‌لیست سلامت سریع (هر هفته)

```powershell
# روی پروداکشن
$checks = @("/fa", "/fa/news", "/feed.xml", "/llms.txt", "/sitemap.xml")
foreach ($c in $checks) {
  $r = Invoke-WebRequest -Uri "https://amirmotefaker.ir$c" -UseBasicParsing
  "{0,-15} {1}" -f $c, $r.StatusCode
}
(Invoke-WebRequest -Uri "https://amirmotefaker.ir/feed.xml" -UseBasicParsing).Content.Split("<item>").Count - 1  # باید ۵۰+ باشد
```
