# نيكسورا / NEXORA — بنية الكود
# NEXORA — Code architecture

التطبيق في `web/` خادم Node بلا مكتبات خارجية (ESM، `node:http`). فيه تطبيقان يتشاركان الطبقة المشتركة فقط:

- **المنصة (phase 1):** دخول حقيقي، إنشاء الحسابات، الدفع بالتحويل، مساحات الأدوار، مكتب الموظفين. البيانات في `data/db.json`.
- **النموذج التفاعلي `/demo`:** عالم مزروع بتاريخ ثابت (2026-12-07) وتبديل أدوار بدل الدخول. البيانات في `data/demo.json`.

The two apps never read each other's store. They share only `src/shared/` and `src/http/`.

## 1. الشجرة / Tree

```
web/
  server.mjs                 نقطة التشغيل فقط: createServer().listen(PORT)
  src/
    config.mjs               المسارات، المنفذ، مدد الجلسات، أسماء الكوكيز، حد محاولات الدخول
    app.mjs                  ملفات ثابتة، اللغة، فحص Origin، توجيه إلى /demo أو موجّه المنصة، 404/500
    http/
      respond.mjs            send / redirect / cookie / readBody / sameOrigin / localPath
      router.mjs             موجّه تصريحي: router.get("/courses/:id", handler)
    shared/                  قواعد نقية بلا قراءة أو كتابة ملفات
      domain.mjs             العمر، المبلغ بالليرة، الأدوار، escapeHtml
      crypto.mjs             كلمات المرور، التوقيع، TOTP
      i18n.mjs               نصوص المنصة عربي/إنجليزي
      ui.mjs                 هيكل الصفحة، القوائم، الأيقونات، حقول النماذج
    platform/
      store.mjs  catalog.mjs طبقة البيانات (طابور كتابة واحد) والكتالوج الافتراضي
      session.mjs            الجلسة، guard، MFA، تذاكر اختيار الحساب
      permissions.mjs        مصفوفة الصلاحيات CAN وصفحات الموظفين
      queries.mjs            قراءات فقط: hasAccess، pickAccount، أسماء
      services/
        accounts.mjs         الدخول، الإنشاء، الربط العائلي، الإيقاف، الدعوات
        payments.mjs         تسجيل التحويل، التأكيد، الرفض، المنح، الأسعار، حسابات القبض
      routes/                public · auth · workspaces · staff
      views/                 common · catalog · auth · workspaces · calendar · payments · staff
    demo/
      routes.mjs             جدول الصفحات + جدول الأفعال مع الأدوار المسموحة
      store.mjs  seed.mjs    بيانات النموذج وإعادة الزرع
      copy.mjs               نصوص النموذج
      queries.mjs            قراءات وما يراه كل دور (visibleStudents/Sessions/Tasks)
      actions.mjs            كل تغيير حالة، ويُرجع { to } أو { error, back }
      views/                 layout · parts · home · courses · calendar · assignments · family · account · admin
  public/css/                طبقات CSS مرتبة: 01-tokens … 08-showcase-and-roles، تُقدَّم كملف /app.css واحد
  test/                      node:test — units · platform · demo
  data/                      (gitignored) db.json · demo.json · secret · local-admin.txt
```

## 2. اتجاه الاعتماد / Dependency direction

```
routes  →  services  →  store
   ↓          ↓
 views  →  queries  →  shared
```

- **routes** تقرأ المدخلات، تستدعي `guard`، تستدعي خدمة واحدة، وتختار الرد. لا منطق أعمال فيها.
- **services** هي المكان الوحيد الذي يكتب الحالة. كل فحص وكتابة يحدثان داخل `withDb` نفسه، فلا سباق بين الفحص والكتابة، وكل كتابة حساسة تُسجَّل في `audit`.
- **views** دوال نقية: (بيانات) → HTML. لا تكتب ولا تقرأ الطلب.
- **shared** لا يعرف شيئاً عن المنصة أو النموذج.

## 3. الصلاحيات / Permissions

`platform/permissions.mjs` هو المصدر الوحيد:

| القدرة | الأدوار |
|---|---|
| enterStaff | SUP, CNT, SUPP, FIN, ADM |
| managePeople · inviteStaff · readAudit · grantAccess | ADM |
| handleMoney | FIN, ADM |

كل مسار موظفين يمرّر قائمة من `CAN` إلى `guard`. والعرض يفحص القدرة نفسها، حماية ثانية.  
في النموذج كل فعل في `ACTIONS` يعلن أدواره، وصفحة الطفل تظهر فقط إن كان الطالب ضمن `visibleStudents` للمستخدم.

## 4. التدفقات الأساسية / Core flows

| التدفق | المسار | الخدمة |
|---|---|---|
| دخول بباب واحد (DEC-IAM-004) | `POST /login` → `/login/choose` → `/staff/mfa` | `accounts.login` / `chooseAccount` / `completeMfa` |
| إنشاء حساب وربط عائلة (DEC-PROV-001) | `POST /staff/people` · `/staff/links` | `provisionAccount` · `linkFamily` |
| تحويل → تأكيد → فتح الكورس (DEC-PAY-001) | `POST /courses/:id` → `/staff/payments/:id/confirm` | `submitPayment` → `confirmPayment` |
| رفض بسبب | `POST /staff/payments/:id/reject` | `rejectPayment` |
| منح وصول يدوي | `POST /staff/grants` | `grantAccess` |
| إيقاف/استعادة حساب | `POST /staff/users/:id/status` | `setAccountStatus` (يُنهي جلسات الحساب الموقوف) |
| نموذج: واجب → تسليم → درجة → إشعار الطالب والأهل | `/demo/assignments` → `/submit` → `/demo/submissions/:id/grade` | `actions.*` |

## 5. ما أُصلح أثناء إعادة البناء / Fixed during the restructure

- الجلسة لم تكن تُحدَّث: `lastSeen` كان يتغير في نسخة لا تُحفظ، فتنتهي جلسة الموظف بعد 30 دقيقة من الدخول مهما كان نشطاً. صار يُحفظ (مرة كل دقيقة على الأكثر).
- الجلسات المنتهية ومحاولات الدخول القديمة كانت تتراكم بلا حد؛ صارت تُنظَّف.
- فحوص التكرار والوصول في الدفع والمنح كانت خارج قفل الكتابة؛ صارت داخله.
- إضافة حساب قبض بلا اسم أو تعليمات كانت مقبولة على الخادم؛ صارت مرفوضة.
- `?next=` في تبديل اللغة كان يقبل `/\host`؛ صار يقبل مسارات الموقع فقط.
- في النموذج: صفحة أي طفل كانت مفتوحة لأي دور؛ صارت لمن يراه فقط. والمدير لا يستطيع إيقاف نفسه، والحساب الموقوف لا يدخل.
- أي خطأ غير متوقع يعطي صفحة 500 بدل انقطاع الاتصال.

## 6. التشغيل والاختبار / Run and test

```
node server.mjs                       # أو start.bat
node --test "test/*.test.mjs"         # npm test
```

الاختبارات تشغّل الخادم الحقيقي على منفذ عشوائي ومجلد بيانات مؤقت (`NEXORA_DATA_DIR`)، فلا تلمس `data/`. تغطي: الصفحات العامة، رفض الطلبات من أصل آخر، الدور الثابت لكل حساب، قفل الدخول بعد 5 محاولات، دورة الدفع كاملة، منع القاصر من الدفع، المنح، الإيقاف، دعوة موظف مالي وحدود صلاحياته، ودورات النموذج (واجب، حضور، إشعارات، رؤية الأطفال، حدود الأدوار).

## 7. قواعد للإضافة / Rules for new code

1. صفحة جديدة: دالة عرض في `views/`، ومسار في `routes/` يستدعيها. لا HTML داخل المسارات.
2. تغيير حالة جديد: دالة في `services/` (أو `demo/actions.mjs`) تفحص وتكتب داخل `withDb` وتسجّل في `audit`.
3. صلاحية جديدة: سطر في `CAN`، ثم استخدامه في المسار والعرض.
4. نصوص: `shared/i18n.mjs` للمنصة و`demo/copy.mjs` للنموذج، بالعربية والإنجليزية معاً.
5. CSS: أضف إلى الطبقة المناسبة في `public/css/`. الترتيب الرقمي هو ترتيب الأولوية.
6. كل تدفق جديد يحتاج اختباراً في `test/`.

## 8. ما بقي / Still open

- رسائل أخطاء أفعال النموذج بالإنجليزية فقط.
- التخزين ملفات JSON بطابور كتابة واحد؛ يصلح للمرحلة الأولى لا للإنتاج.
- الاشتراك والتجربة والقسائم تنتظر أرقام المالك (DEC-SALE-001).
- الفيديو والذكاء الاصطناعي مؤجلان (DEC-PHASE-001).
