# نيكسورا / NEXORA — فهرس المواصفات
# NEXORA — Specification index

الإصدار 1.0 بتاريخ 6 ديسمبر 2026. الحزمة مواصفات تصميم لا كود إنتاج.  
Version 1.0, 6 December 2026. This package is a design specification, not production code.

الاسم الثابت: **NEXORA** / **نيكسورا**. الشعار: **Think. Learn. Create.** / **فكّر، تعلّم، ابتكر.**  
Fixed name: **NEXORA** / **نيكسورا**. Tagline: **Think. Learn. Create.** / **فكّر، تعلّم، ابتكر.**

---

## 1. الوثائق / Documents

| # | الملف | المحتوى |
|---|---|---|
| 00 | [00_README.md](00_README.md) | الفهرس والخلاصة |
| 01 | [01_NEXORA_Brand_Guidelines.md](01_NEXORA_Brand_Guidelines.md) | العلامة والشعار والألوان والخط |
| 02 | [02_NEXORA_Product_Requirements_Document_PRD.md](02_NEXORA_Product_Requirements_Document_PRD.md) | المنتج والنطاق والميزات |
| 03 | [03_NEXORA_Software_Requirements_Specification_SRS.md](03_NEXORA_Software_Requirements_Specification_SRS.md) | متطلبات قابلة للاختبار |
| 04 | [04_NEXORA_UX_UI_Design_Specification.md](04_NEXORA_UX_UI_Design_Specification.md) | ترتيب الشاشات المهمة |
| 05 | [05_NEXORA_Information_Architecture_and_Sitemap.md](05_NEXORA_Information_Architecture_and_Sitemap.md) | خرائط البوابات |
| 06 | [06_NEXORA_User_Journeys_and_Flows.md](06_NEXORA_User_Journeys_and_Flows.md) | الرحلات والاستثناءات |
| 07 | [07_NEXORA_Screen_Inventory.md](07_NEXORA_Screen_Inventory.md) | 110 شاشات |
| 08 | [08_NEXORA_Design_System.md](08_NEXORA_Design_System.md) | النظام البصري |
| 09 | [09_NEXORA_UI_Component_Specification.md](09_NEXORA_UI_Component_Specification.md) | المكونات |
| 10 | [10_NEXORA_Responsive_and_RTL_LTR_Guidelines.md](10_NEXORA_Responsive_and_RTL_LTR_Guidelines.md) | الاستجابة والاتجاه |
| 11 | [11_NEXORA_Accessibility_Specification.md](11_NEXORA_Accessibility_Specification.md) | WCAG 2.2 AA |
| 12 | [12_NEXORA_Acceptance_Criteria_and_Test_Matrix.md](12_NEXORA_Acceptance_Criteria_and_Test_Matrix.md) | القبول والتتبع |
| 13 | [13_NEXORA_Open_Decisions_and_Risk_Register.md](13_NEXORA_Open_Decisions_and_Risk_Register.md) | القرارات والمخاطر والصلاحيات |
| 16 | [16_NEXORA_Code_Architecture.md](16_NEXORA_Code_Architecture.md) | بنية الكود والطبقات والاختبارات |

ملفات مرافقة: [tokens/nexora.tokens.json](tokens/nexora.tokens.json) وشعارات [brand/](brand/).  
Companions: `tokens/nexora.tokens.json` and the [brand/](brand/) logos.

المصدر الذي بُنيت عليه الحزمة: `Educational_Platform_PRD_SRS_AR_v1.docx` إصدار 30 نوفمبر 2026. ما تغيّر عن المصدر مذكور كقرار لا كحذف صامت.  
The package is built from `Educational_Platform_PRD_SRS_AR_v1.docx`, 30 November 2026. Changes from that source are recorded as decisions, not silent deletions.

---

## 2. قرار الدخول / Login decision

`DEC-IAM-001`: حساب مستقل لكل دور. الدخول من SCR-AUTH-001 باختيار بوابة الطالب أو ولي الأمر أو المعلم أو الإدارة. الخادم يتحقق داخل تلك البوابة فقط. الدور الإداري لا يُختار من الشاشة. لا تبديل دور داخل الجلسة. هذا يلغي `FR-IAM-04` و`UC-006`.  
`DEC-IAM-001`: a separate account per role. Login on SCR-AUTH-001 starts by choosing the student, parent, teacher, or staff portal. The server checks only inside that portal. The staff sub-role is not chosen on the screen. There is no in-session role switch. This supersedes `FR-IAM-04` and `UC-006`.

البريد فريد داخل الدور `(email, role_id)`. الشخص الواحد قد يملك حساب طالب وحساب ولي أمر بالبريد نفسه وكلمتين مرور.  
Email is unique inside a role `(email, role_id)`. One person may hold a student account and a parent account with the same email and two passwords.

الصلاحيات تُفرض في الخادم. إخفاء الزر ليس أمناً. المصفوفة في الوثيقة 13.  
Permissions are enforced on the server. Hiding a button is not security. The matrix is in document 13.

---

## 3. الخلاصة التنفيذية / Executive summary

### ما اكتمل

وثائق المنتج والبرمجيات والعلامة وخرائط المعلومات والرحلات وجرد 112 شاشة. شعارات SVG مقترحة ورموز تصميم JSON. الدخول حسب الدور موصوف من القاعدة إلى الاختبار. السوق والسن وحسابات القبض مثبّتة: سوريا، مع أشخاص في أوروبا، ومن 5 إلى 40 سنة.  
The product, software, brand, information architecture, journeys, and an inventory of 112 screens are updated. Proposed SVG marks and JSON tokens are included. Role-based login is specified from the rule down to the test. Market, age, and receiving accounts are fixed: Syria, with people in Europe, and ages 5 through 40.

### ما هو جاهز للبناء الهيكلي

نموذج الحساب بدور واحد، البوابات الأربع، حالات المحتوى، فصل Enrollment عن Subscription عن Payment عن Entitlement، شرائح 5–12 و13–17 و18–40، وحسابات القبض في سوريا وأوروبا. المعمارية Modular Monolith وPostgreSQL توصية مصدر لا عقد معتمد.  
The single-role account model, four portals, content states, the split of enrollment, subscription, payment, and entitlement, the bands 5–12, 13–17, and 18–40, and receiving accounts in Syria and Europe. The modular monolith and PostgreSQL remain a source recommendation, not an approved contract.

### ما يحتاج اعتماد العمل

DEC-VND-001 مزود الفيديو والبث، DEC-AI-RET الاحتفاظ قبل AI لمن هم دون 13، وDEC-LIVE-001 قبل أي تسجيل حصة. هذه تُناقش بعد المرحلة الأولى. كذلك تأكيد DEC-IAM-002 لقيد البريد داخل الدور. السوق والسن وطريقة القبض وسعر الكورس الكامل والتحويل إلى الليرة لم تعُد مفتوحة.  
DEC-VND-001 the video and live vendors, DEC-AI-RET retention before AI for anyone under 13, and DEC-LIVE-001 before any class recording. These are discussed after phase 1. Also confirm DEC-IAM-002, the per-role email constraint. Market, age, the collection method, the full-course price, and conversion into the pound are no longer open.

### ما بقي معلقاً

لا امتثال قانوني مدعى لسوريا ولا لأوروبا. لا مزود فيديو أو بث مسمى. لا شعار يُدّعى تسجيله. رقم التحويل إلى الليرة يدخله المالي ولا يُكتب هنا. شهادة داخلية وتغييرات نموذج البيع تنتظر المراجعة بعد المرحلة الأولى. المدونة ذُكرت في المصدر بلا متطلب FR فأُجّلت. انتقال صلاحية الأسرة عند البلوغ ينتظر DEC-FAM-AGE.  
No legal compliance is claimed for Syria or for Europe. No video or live vendor is named. The logo is not claimed as registered. The number that converts into the pound is entered by finance and is not written here. An internal certificate and changes to the sales model wait for the review after phase 1. The blog was named in the source without an FR, so it was deferred. Family-permission transfer at adulthood waits on DEC-FAM-AGE.

### مرحلة التنفيذ التالية الموصى بها

مرحلة الأساس من خارطة المصدر: الهوية والدعوة وMFA الإدارة، الموقع العام، الكتالوج والدروس المسجلة، تقدم الطالب، واجب واختبار أساسيان، لوحة المعلم ضمن التكليف، ولوحة الإدارة للدعوات والتدقيق. حساب الطفل من 5 إلى 12 يُنشأ من ولي الأمر مع أول حساب قاصر. حسابات القبض والتأكيد المالي في P1. الحصص وAI بعد إغلاق ما بقي من القرارات، لا قبلها.  
The source foundation stage: identity, invites, staff MFA, the public site, the catalog and recorded lessons, student progress, a basic assignment and assessment, the teacher console inside assignments, and the admin console for invites and audit. A child aged 5 to 12 is created by a parent with the first minor account. Receiving accounts and finance confirmation are P1. Live classes and AI wait until the remaining decisions are closed.

---

## 4. بوابة الجودة / Quality gate

| الفحص | الحالة |
|---|---|
| الاسم نيكسورا / NEXORA ثابت | نعم في الوثائق |
| علامة واحدة لكل البوابات | نعم |
| PRD وSRS لا يعيدان تبديل الدور كالتزام | نعم، والإلغاء مسجّل |
| الأدوار الثمانية والحسابات مغطاة | نعم |
| الوحدات المطلوبة مغطاة | نعم، مع P1/P2 موسومة |
| الرحلات المهمة بما فيها الأخطاء والفراغ والمنع | نعم |
| الشاشات وحالاتها | 110 في الجرد، والتفصيل البصري للشاشات الحرجة في DOC-UX |
| RTL وLTR والاستجابة | DOC-RWD |
| الوصولية | DOC-A11Y هدف AA لا شهادة |
| حماية الطفل | قيود منتج افتراضية بلا ادعاء قانون |
| الأمن والخصوصية | SRS القسمان 13 و14 |
| متطلبات قابلة للاختبار | معرفات FR وTC |
| التتبع | DOC-QA |
| MVP واضح | P0 في PRD |
| قرارات مفتوحة | DOC-13 |
| ملفات قابلة للتحرير | Markdown وSVG وJSON |
