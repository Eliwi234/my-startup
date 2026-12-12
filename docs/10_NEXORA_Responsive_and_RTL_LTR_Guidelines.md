# NEXORA — الاستجابة وRTL/LTR
# NEXORA — Responsive and RTL/LTR Guidelines

المعرف: DOC-RWD. الإصدار 1.0.  
ID: DOC-RWD. Version 1.0.

العربية واجهة أصيلة لا ترجمة لاحقة. تصغير سطح المكتب ليس سلوك الهاتف.  
Arabic is a native interface, not a later translation. Shrinking the desktop is not the phone behavior.

---

## 1. نقاط الانكسار / Breakpoints

| الاسم | العرض | سلوك التنقل | عدد الأعمدة |
|---|---|---|---|
| Mobile | 0–767 | شريط سفلي أو درج. لا شريط جانبي ثابت | 4، وغالباً عمود واحد |
| Tablet | 768–1023 | شريط جانبي قابل للطي بعرض 72 للأيقونات | 8 |
| Desktop | 1024–1439 | شريط 264 ثابت | 12 |
| Wide | 1440+ | نفس سطح المكتب مع هامش يتسع. المحتوى لا يتمدد بلا حد | 12 داخل 1280 |

الاختبار الأدنى للعرض: 360 و768 و1024 و1440.  
Minimum widths to test: 360, 768, 1024, and 1440.

---

## 2. إعادة التركيب لا التصغير / Reflow, not scale

| الشاشة | سطح المكتب | الهاتف |
|---|---|---|
| SCR-AUTH-001 | عمود علامة + عمود نموذج | شريط علامة ثم بطاقات البوابة عمودياً ثم الحقول |
| SCR-STU-001 | شبكة 8+4 | بطاقة تحت بطاقة |
| SCR-STU-005 | فيديو 8 وعمود 4 | فيديو كامل ثم ألسنة |
| SCR-TEA-003 | شجرة 320 + محرر | الشجرة زر «الهيكل» يفتح درجاً |
| SCR-ADM-007 | جدول | بطاقات نعم/لا لكل صلاحية |
| SCR-PAR-010 | ملخص بجانب الحالة | الملخص ثم الحالة |
| جداول الدرجات | جدول | بطاقة لكل صف مع التسمية |

الإجراء الأساسي يبقى ظاهراً دون تمرير أفقي. التمرير الأفقي للجدول ممنوع تحت 768.  
The primary action stays visible without horizontal scrolling. Horizontal table scroll is forbidden under 768.

اللمس: هدف لا يقل عن 44×44. المسافة بين هدفين 8.  
Touch: a target is at least 44×44. The gap between two targets is 8.

---

## 3. اتجاه الواجهة / Direction

`dir=rtl` و`lang=ar` للعربية. `dir=ltr` و`lang=en` للإنجليزية. الاتجاه على `html` لا على كل بطاقة عشوائياً.  
`dir=rtl` and `lang=ar` for Arabic. `dir=ltr` and `lang=en` for English. Direction is on `html`, not randomly on each card.

ما ينعكس: الشريط، ترتيب الأعمدة، محاذاة النص، مسار التتبع، أيقونات التالي والسابق، سهم الرجوع، مؤشر العنصر الحالي، شريط التقدم الممتلئ من البداية المنطقية.  
What mirrors: the sidebar, column order, text alignment, breadcrumb, next and back icons, the back arrow, the current-item marker, and a progress fill from the logical start.

ما لا ينعكس: الشعار الهندسي، صور الأشخاص، أيقونة التشغيل، القفل، الجرس، الرسوم البيانية التي محورها زمن من اليسار في البيانات اللاتينية، خانات OTP، المعرفات، وأرقام LTR المعزولة.  
What does not mirror: the geometric logo, photos of people, the play icon, the lock, the bell, charts whose time axis stays left-to-right for Latin data, OTP cells, identifiers, and isolated LTR numbers.

أيقونة AI لا تنعكس. أيقونة «تقدم الدرس» إذا كانت سهماً تنعكس. إذا كانت قوساً كالشعار لا تنعكس.  
The AI icon does not mirror. A “lesson forward” icon mirrors if it is an arrow. If it is an arc like the logo, it does not mirror.

---

## 4. النماذج العربية / Arabic forms

التسمية فوق الحقل ومحاذية للبداية أي اليمين في RTL. النص العربي داخل الحقل يمين. البريد وكلمة المرور وOTP تبقى `dir=ltr` داخل الحقل مع محاذاة منطقية حتى لا تنقلب الكتابة. رسالة الخطأ تحت الحقل وبداية السطر يمين في العربية.  
The label sits above the field and aligns to the start, which is the right in RTL. Arabic text inside the field is right-aligned. Email, password, and OTP stay `dir=ltr` inside the field so typing does not reverse. The error sits under the field and starts on the right in Arabic.

زر النموذج على نهاية السطر المنطقية: اليسار في RTL.  
The form button sits at the logical end: the left in RTL.

---

## 5. الأرقام والتاريخ والعملة / Numbers, dates, currency

التخزين UTC. العرض بمنطقة المستخدم.  
Storage is UTC. Display uses the user’s zone.

| اللغة | التاريخ | الرقم | العملة |
|---|---|---|---|
| ar | مثال: 6 ديسمبر 2026 | 0–9 افتراضياً في الدرجات | المبلغ المستحق بالليرة السورية SYP |
| en | Dec 6, 2026 | 0–9 | Amount due in Syrian pounds, SYP |

الإدخال يقبل أرقام العربية المشرقية والغربية ويُطبّع إلى قيمة واحدة قبل الحفظ.  
Input accepts Eastern Arabic and Western digits and normalizes them to one value before save.

---

## 6. النص المختلط / Mixed text

جملة عربية تتضمن NEXORA أو معرّف شهادة تعزل تلك الكلمة. لا تُعكس حروف NEXORA.  
An Arabic sentence that includes NEXORA or a certificate ID isolates that token. The letters of NEXORA are not reversed.

عنوان دورة إنجليزي داخل واجهة عربية يحتفظ باتجاهه عبر العزل.  
An English course title inside the Arabic UI keeps its direction through isolation.

---

## 7. تبديل اللغة / Language switching

المبدل في الرأس. يغيّر `lang` و`dir` والنصوص ويبقي المسار ومعرّف المورد والبوابة المختارة في SCR-AUTH-001 إن لم يُرسل النموذج بعد.  
The switch is in the header. It changes `lang` and `dir` and the strings, and it keeps the path, the resource id, and the portal selected on SCR-AUTH-001 if the form was not submitted.

لا يعيد المستخدم إلى الرئيسية. لا يبدّل حسابه. لا يغيّر الدور.  
It does not send the user home. It does not switch the account. It does not change the role.

إذا غابت ترجمة محتوى تعليمي تظهر حالة الترجمة Missing مع إمكانية فتح اللغة الأخرى، لا نصاً مقطوعاً.  
If a learning translation is missing, the translation state Missing is shown with a way to open the other language, not clipped text.

---

## 8. قبول الاستجابة / Responsive acceptance

مسار P0 على 360 و1024 بالعربية والإنجليزية: الدخول، التسجيل، اليوم، المشغل، واجب، ممنوع 403. لا قص للزر الأساسي، ولا تداخل للشريط مع المحتوى، ولا حقل تحت لوحة المفاتيح بلا تمرير إليه عند التركيز.  
The P0 path at 360 and 1024 in Arabic and English: login, registration, today, player, assignment, and 403. The primary button is not clipped, the bar does not overlap content, and a focused field can scroll above the keyboard.
