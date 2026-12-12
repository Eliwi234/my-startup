# NEXORA — سجل القرارات المفتوحة والمخاطر
# NEXORA — Open Decisions and Risk Register

وثيقة الحالة: مواصفة تصميم، الإصدار 1.0 للتسليم.  
Document status: design specification, delivery version 1.0.

تاريخ الاعتماد الداخلي لهذه الحزمة: 6 ديسمبر 2026.  
Internal package date: 6 December 2026.

المصدر الأولي: `Educational_Platform_PRD_SRS_AR_v1.docx`، الإصدار 1.0، 30 نوفمبر 2026. هذه الوثيقة لا تدّعي أن الاسم أو الشعار مسجّل قانونياً، ولا تدّعي امتثالاً قانونياً.  
Primary source: `Educational_Platform_PRD_SRS_AR_v1.docx`, version 1.0, 30 November 2026. This document does not claim that the name or logo is legally registered, and it does not claim legal compliance.

تصنيف القرارات:  
Decision classes:

- **A — حرج / Critical:** يجب حسْمه قبل بدء التنفيذ.
- **B — مهم / Important:** يُحسم أثناء التصميم. وُضع في هذه الحزمة خيار موصى به ومعتمد كخط أساس للمواصفة حتى لا يبقى المتطلب غامضاً.
- **C — اختياري / Optional:** يمكن تأجيله بعد الإطلاق الأول.

---

## 1. القرارات المؤكدة / Confirmed decisions

هذه البنود مأخوذة من المصدر أو من اعتماد صاحب المنتج على خطة هذه الحزمة.  
These items come from the source document or from the product owner’s approval of this package’s plan.

| ID | الموضوع / Topic | القرار / Decision | المصدر / Source |
|---|---|---|---|
| DEC-BRD-001 | الاسم | الاسم العربي **نيكسورا** والإنجليزي **NEXORA** ثابتان. لا اختصار ولا استبدال. | اعتماد الخطة + هوية المشروع |
| DEC-BRD-002 | الشعار النصي | «فكّر، تعلّم، ابتكر.» / “Think. Learn. Create.” | اعتماد الخطة |
| DEC-BRD-003 | الألوان | Navy `#0B1F44`، Electric Blue `#2563EB`، Innovation Purple `#8B5CF6`، Growth Cyan `#06B6D4`، White `#FFFFFF`. لا تُستبدل ألوان العلامة. الألوان الدلالية منفصلة. | اعتماد الخطة |
| DEC-BRD-004 | الخطوط | IBM Plex Sans Arabic للعربية، وManrope للإنجليزية. | اعتماد الخطة |
| DEC-PRD-001 | نموذج العمل | منصة مركزية. المعلمون تابعون للمنصة. المحتوى ملك المنصة. الإيراد الأساسي اشتراكات. ليست سوقاً مفتوحة. | المصدر §§4–5 |
| DEC-PRD-002 | اللغات | العربية والإنجليزية واجهتان أصليتان، RTL وLTR. | المصدر |
| DEC-PRD-003 | المواد الأولى | البرمجة، الرياضيات، الفيزياء. التوسع لاحقاً ممكن. | المصدر |
| DEC-PRD-004 | القنوات التعليمية | دروس مسجلة وحصص مباشرة وواجبات وتقييمات وتقدم ومساعد ذكاء اصطناعي ومتابعة ولي الأمر وإدارة. | المصدر |
| DEC-IAM-001 | الحساب والدور | **حساب مستقل لكل دور.** يُلغى العمل بـ `FR-IAM-04` و`UC-006`. التفاصيل في القسم 2. | اعتماد صاحب المنتج 6 ديسمبر 2026 |
| DEC-DATA-001 | فصل الحقوق | Enrollment وSubscription وPayment وEntitlement كيانات منفصلة. | BR-002، FR-BIL-08 |
| DEC-ACC-001 | الوصولية | هدف التصميم WCAG 2.2 مستوى AA. | NFR-06 |
| DEC-MVP-001 | ترتيب الإطلاق | P0 ثم P1 ثم P2 كما في المصدر، مع استبدال تبديل الأدوار بنموذج الحساب المستقل داخل P0. | المصدر §17 + DEC-IAM-001 |
| DEC-MKT-001 | بلد الإطلاق | الإطلاق في **سوريا**. يوجد أيضاً أشخاص في **أوروبا** يستخدمون المنصة. هذا يحدد السوق، وليس شهادة امتثال قانوني. | صاحب المنتج 6 ديسمبر 2026 |
| DEC-AGE-001 | الشرائح | طلاب من **5 سنوات إلى 40 سنة** مكتملة. خارج هذا المدى يُرفض حساب الطالب. التفاصيل في القسم 2ب. | صاحب المنتج 6 ديسمبر 2026 |
| DEC-PAY-001 | حسابات القبض | تُسجَّل حسابات دفع، ومنها حسابات أشخاص في أوروبا، والعملاء يحوّلون المبلغ إليها. لا يُفتح الوصول قبل تأكيد مالي على الخادم. | صاحب المنتج 6 ديسمبر 2026 |
| DEC-PROV-001 | من ينشئ الحسابات | حسابات الطالب وولي الأمر والأستاذ ينشئها **مدير النظام فقط**. لا تسجيل عام، وولي الأمر لا ينشئ حساب الابن. الربط بين الحسابين من المدير أيضاً. | صاحب المنتج 6 ديسمبر 2026 |
| DEC-CUR-001 | التحويل إلى الليرة | أي عملة غير الليرة السورية تُحوَّل إلى **الليرة السورية (SYP)**. السعر المستحق يُحفظ بالليرة. الرقم نفسه يدخله المالي ولا يُختلق في المواصفة. | صاحب المنتج 6 ديسمبر 2026 |
| DEC-PLAN-001 | دفع الكورس | أُبقي للتاريخ. يحل محله DEC-SALE-001. | 6 ديسمبر 2026، عُدّل 7 ديسمبر 2026 |
| DEC-SALE-001 | نماذج البيع | التحويل البنكي يبقى. العروض: كورس، اشتراك، تجربة، وكوبون. المدة والنطاق ونسبة الكوبون غير محددة. | صاحب المنتج 7 ديسمبر 2026 |
| DEC-IAM-004 | الدخول المؤقت | البريد وكلمة المرور يفتحان الحساب المطابق. إن طابق أكثر من دور يُختار. لا تبديل داخل الجلسة. يُراجع لاحقاً. | صاحب المنتج 7 ديسمبر 2026 |
| DEC-PHASE-001 | ما بعد المرحلة الأولى | التغييرات تُراجع معاً. إضافة الاشتراك والتجربة والكوبون استثناء معتمد في DEC-SALE-001. | 6 ديسمبر 2026، استثناء 7 ديسمبر 2026 |

---

## 2. DEC-IAM-001 — إلغاء تعدد الأدوار في الحساب الواحد

### لماذا هذا القرار

المصدر أوصى بحساب واحد يحمل عدة أدوار مع تبديل سياق (`FR-IAM-04`، `UC-006`). صاحب المنتج اعتمد العكس: الدخول حسب الدور عبر **حساب مستقل لكل دور**. هذا قرار منتج مؤكد، وليس توصية.  
The source recommended one account with multiple roles and an in-session context switch (`FR-IAM-04`, `UC-006`). The product owner approved the opposite: role-based login through a **separate account per role**. This is a confirmed product decision, not a recommendation.

### النص الأصلي وما استُبدل به

| البند | النص الأصلي في المصدر | ما يحل محله |
|---|---|---|
| FR-IAM-04 | دعم تعدد الأدوار والسياقات دون حسابات مكررة. | FR-AUTH-004 وFR-AUTH-010: كل حساب له دور واحد ثابت. لا تبديل داخل الجلسة. |
| UC-006 | تبديل الدور: اختيار السياق والتحقق من الصلاحيات ومنع تسرب البيانات. | UC-AUTH-006: محاولة فتح بوابة أخرى بجلسة الدور الحالي تُرفض بـ 403 دون تسريب بيانات. الدخول إلى الدور الآخر يتم بحساب ذلك الدور فقط. |

المتطلب القديم يبقى في سجل التتبع بحالة **Superseded** حتى لا يختفي من تاريخ المنتج.  
The old requirement remains in the trace log with status **Superseded** so it does not disappear from the product history.

### قواعد الحساب

الحساب هو سجل `users` واحد مرتبط بـ `role_id` واحد. الشخص الذي يحتاج دورين يملك حسابين. مثال: ولي أمر يدرس أيضاً يملك حساب طالب وحساب ولي أمر. الربط الأسري يتم بين الحسابين عبر `parent_student_links`، لا عبر تبديل سياق.  
An account is one `users` row bound to one `role_id`. A person who needs two roles has two accounts. Example: a parent who also studies has a student account and a parent account. Family linking connects those accounts through `parent_student_links`, not a context switch.

الأدوار الثمانية للحسابات:  
The eight account roles:

| Code | العربية | English | بوابة الدخول / Login portal | من ينشئ الحساب / Who creates it |
|---|---|---|---|---|
| ROLE-STU | طالب | Student | بوابة الطالب | مدير النظام فقط، DEC-PROV-001 |
| ROLE-PAR | ولي أمر | Parent | بوابة ولي الأمر | مدير النظام فقط، DEC-PROV-001 |
| ROLE-TEA | معلم | Teacher | بوابة المعلم | مدير النظام فقط، DEC-PROV-001 |
| ROLE-SUP | مشرف أكاديمي | Academic supervisor | بوابة الإدارة | دعوة من مدير النظام فقط |
| ROLE-CNT | مدير محتوى | Content manager | بوابة الإدارة | دعوة من مدير النظام فقط |
| ROLE-SUPP | الدعم | Support agent | بوابة الإدارة | دعوة من مدير النظام فقط |
| ROLE-FIN | مسؤول مالي | Finance officer | بوابة الإدارة | دعوة من مدير النظام فقط |
| ROLE-ADM | مدير النظام | System administrator | بوابة الإدارة | إجراء مؤسس محمي، ثم مدير نظام قائم |

الزائر `ROLE-VISITOR` ليس حساباً ولا جلسة.  
`ROLE-VISITOR` is not an account and has no session.

### قواعد الدخول

1. الشاشة الأولى تطلب اختيار البوابة: طالب، ولي أمر، معلم، إدارة.
2. الخادم يتحقق من كلمة المرور ضد حسابات تلك البوابة فقط. بوابة الطالب = `ROLE-STU` فقط. بوابة ولي الأمر = `ROLE-PAR` فقط. بوابة المعلم = `ROLE-TEA` فقط. بوابة الإدارة = `ROLE-SUP` أو `ROLE-CNT` أو `ROLE-SUPP` أو `ROLE-FIN` أو `ROLE-ADM`.
3. المستخدم لا يختار الدور الإداري الفرعي. الدور يُحمَّل من سجل الحساب بعد نجاح كلمة المرور.
4. فشل التحقق يعيد رسالة عامة واحدة. الرسالة لا تقول إن البريد موجود في بوابة أخرى.
5. إذا نجحت كلمة المرور والحساب موقوف، تظهر حالة الإيقاف بعد التحقق لا قبله.
6. كل أدوار بوابة الإدارة تلزم MFA قبل إصدار الجلسة.
7. الجلسة تحمل معرّف الحساب والدور. طلب مورد من بوابة أخرى بهذه الجلسة يعيد `403` ومن دون جسم بيانات.
8. لا يوجد مبدّل أدوار في أي واجهة.
9. الرابط العميق بعد الدخول يُستأنف فقط إذا كان ضمن بوابة الجلسة نفسها.

English equivalent: the login screen requires a portal choice; the server checks the password only against that portal’s roles; staff sub-role is never chosen by the user; failures stay generic; suspension is revealed only after a correct password; every staff role requires MFA before a session is issued; the session is bound to account and role; a cross-portal request returns `403` with an empty data body; there is no role switcher; a post-login deep link resumes only inside the same portal.

### قيد البريد المشتق من هذا القرار

`DEC-IAM-002` خط أساس مواصفة من الفئة B، معروض للاعتماد لأنه نتيجة مباشرة لـ DEC-IAM-001:  
`DEC-IAM-002` is a category-B specification baseline, exposed for approval because it follows directly from DEC-IAM-001:

- القيد الفريد هو `(email, role_id)` وليس البريد وحده.
- القيد نفسه على الهاتف إن استُخدم: `(phone, role_id)`.
- الحسابان بكلمة مرور مستقلة وجلسات مستقلة.
- عند التسجيل، إذا وُجد البريد نفسه على دور آخر، تُعرض معلومة محايدة: «يمكن استخدام هذا البريد لدور آخر لأنه حساب منفصل» دون كشف حالة ذلك الحساب أو كلمة مروره.

---

## 2ب. السوق والسن وحسابات القبض / Market, age, and receiving accounts

### DEC-MKT-001

الإطلاق في سوريا. المنصة ليست محصورة بمن هم داخل سوريا: أشخاص في أوروبا يستخدمونها أيضاً. منطقة الدافع تُحفظ كـ `SY` أو `EU`، وأوروبا هنا منطقة لا دولة واحدة.  
Launch is in Syria. The platform is not limited to people inside Syria: people in Europe use it as well. The payer region is stored as `SY` or `EU`. Europe here is a region, not one country.

هذا القرار لا يعني أن النصوص القانونية معتمدة، ولا أن المنصة متوافقة مع قانون سوري أو مع GDPR. المراجعة القانونية ما زالت لازمة قبل الإطلاق لأن هناك مستخدمين في أوروبا وأطفالاً من سن 5.  
This decision does not mean the legal texts are approved, or that the platform complies with Syrian law or GDPR. Legal review is still required before launch because there are users in Europe and children from age 5.

### DEC-AGE-001

حساب الطالب يُقبل فقط إذا كان العمر المكتمل من 5 إلى 40 سنة في يوم التسجيل. أقل من 5 أو أكثر من 40 يُرفض.  
A student account is accepted only when the completed age on the registration day is from 5 through 40. Under 5 or over 40 is rejected.

| الشريحة | العمر | الحساب | الدفع | AI |
|---|---|---|---|---|
| طفل / Child | 5–12 | ينشئه ولي الأمر كحساب طالب منفصل ويرتبط فوراً. لا تسجيل عام منفرد. | ولي الأمر فقط | متوقف لمن هم دون 13 حتى DEC-AI-RET |
| قاصر / Minor | 13–17 | يستطيع التسجيل بنفسه، ويُعلَّم `minor=true`. الربط قبل الرسائل والدردشة غير المراقبة. | ولي الأمر فقط | 13 سنة فما فوق ينتظر سياسة الاحتفاظ نفسها قبل الإنتاج |
| بالغ / Adult | 18–40 | تسجيل ذاتي، `minor=false` | عن نفسه إلى حساب قبض | مسموح عند تفعيل P2 |

العمر يُحسب من تاريخ الميلاد. لا يُقبل حساب طالب بلا تاريخ ميلاد.  
Age is calculated from the date of birth. A student account without a date of birth is not accepted.

### DEC-PAY-001

العميل لا يدفع ببطاقة تُخزَّن على المنصة. المالي يضيف **حسابات قبض**. بعض أصحاب هذه الحسابات في أوروبا. العميل يرى الحساب المخصص له ويحوّل المبلغ إليه، ثم يرسل رقم عملية. الوصول لا يُفتح إلا بعد أن يؤكد المالي الاستلام على الخادم.  
The customer does not pay with a card stored on the platform. Finance adds **receiving accounts**. Some holders of these accounts are in Europe. The customer sees the assigned account, transfers the amount to it, and submits a transfer reference. Access opens only after finance confirms receipt on the server.

اختيار الحساب: إن كانت منطقة الدافع `EU` ويوجد حساب أوروبي فعال، يُعرض. إن كانت `SY` ويوجد حساب سوري فعال، يُعرض. إن لم يوجد حساب في منطقة الدافع يُستخدم أي حساب فعال، ويُذكر ذلك في الشاشة. المبلغ المستحق دائماً بالليرة السورية حسب DEC-CUR-001.  
Account choice: if the payer region is `EU` and an active European account exists, that account is shown. If the region is `SY` and an active Syrian account exists, that account is shown. If none exists in the payer’s region, any active account is used and the screen says so. The amount due is always in Syrian pounds under DEC-CUR-001.

### DEC-CUR-001

عملة التسوية في المرحلة الأولى هي الليرة السورية، ورمزها `SYP`. إذا أُدخل سعر بعملة أخرى، يُضرب بسعر التحويل الساري إلى الليرة. اتجاه التحويل واحد: من العملة الأخرى إلى الليرة، لا العكس.  
The settlement currency in phase 1 is the Syrian pound, code `SYP`. If a price is entered in another currency, it is multiplied by the active rate into pounds. Conversion runs in one direction: from the other currency into the pound, not the reverse.

المالي يسجّل سعر كل عملة: كم ليرة تساوي وحدة واحدة من تلك العملة، مع وقت السريان. المواصفة لا تضع رقماً جاهزاً. عملية الدفع تحفظ السعر الذي طُبّق حتى لا يتغير المبلغ إذا تغيّر السعر لاحقاً.  
Finance records each currency rate: how many pounds equal one unit of that currency, with an effective time. This specification sets no ready-made number. A payment stores the rate that was applied so a later rate change does not change that amount.

### DEC-PLAN-001

هذا النص بقي للتاريخ. في 7 ديسمبر 2026 وسّع صاحب المنتج البيع بـ DEC-SALE-001، فلم يعد الكورس الكامل هو العرض الوحيد.  
This text remains as history. On 7 December 2026 the product owner widened sales under DEC-SALE-001, so the full course is no longer the only offer.

### DEC-SALE-001

صاحب المنتج اعتمد أربعة عروض: كورس، اشتراك، تجربة، وكوبون. طريقة القبض لم تتغير: تحويل إلى حساب قبض، المبلغ بالليرة، ولا يُفتح الوصول قبل تأكيد الخادم.  
The product owner approved four offers: a course, a subscription, a trial, and a coupon. Collection is unchanged: a transfer to a receiving account, the amount in pounds, and no access before server confirmation.

لم تُحدَّد مدة التجربة، ولا ما يفتحه الاشتراك، ولا نوع الكوبون أو نسبة الخصم. هذه الأرقام لا تُكتب هنا إلى أن يحددها صاحب المنتج.  
Trial length, what a subscription opens, and the coupon type or discount are not set. Those numbers are not written here until the product owner sets them.

### DEC-IAM-004

الدخول المؤقت هو السلوك الحالي في `/login`: البريد وكلمة المرور، وإن طابق حساب واحد يُفتح، وإن طابق أكثر من دور تُعرض المساحات المطابقة. الحساب ما زال دوراً واحداً، ولا يُبدَّل الدور داخل الجلسة. صاحب المنتج سيراجع هذا الشكل لاحقاً قبل تثبيته نهائياً. اختيار البوابة أولاً، كما في DEC-IAM-001، موقوف أثناء هذه المراجعة.  
Temporary login is the current `/login` behavior: email and password; one match opens that account, and more than one match shows the matching spaces. An account is still one role, and the role is not switched inside the session. The product owner will review this shape later before it is made final. Choosing the portal first, as in DEC-IAM-001, is paused during this review.

### DEC-PHASE-001

المرحلة الأولى تُبنى على الهوية، السن من 5 إلى 40، سوريا مع مستخدمين في أوروبا، حسابات القبض، وعروض DEC-SALE-001. البث والفيديو والذكاء الاصطناعي ما زالا خارج البناء إلى مراجعتهما.  
Phase 1 is built on identity, ages 5 through 40, Syria with users in Europe, receiving accounts, and the DEC-SALE-001 offers. Live classes, video, and AI stay out of the build until they are reviewed.

---

## 3. خط الأساس المعتمد للمواصفة / Specification defaults

هذه ليست قرارات سوق نهائية. هي القيم التي تجعل المتطلبات قابلة للاختبار. تغييرها قبل التنفيذ مقبول إذا سُجّل في هذا السجل.  
These are not final market decisions. They are the values that make requirements testable. Changing them before implementation is acceptable if this register is updated.

| ID | الفئة | الموضوع | الخط الأساس في المواصفة | إن أُجّل |
|---|---|---|---|---|
| DEC-SES-001 | B | مدة الجلسة | طالب/ولي أمر: خمول 24 ساعة، حد مطلق 30 يوماً مع تدوير refresh. معلم: خمول 8 ساعات، حد مطلق 14 يوماً. إدارة: خمول 30 دقيقة، حد مطلق 12 ساعة، MFA لكل جهاز جديد. | يبقى التنفيذ بلا رقم قبول. |
| DEC-SES-002 | B | قفل الدخول | 5 إخفاقات خلال 15 دقيقة تقفل المحاولة 15 دقيقة لذلك المعرف والبوابة. العداد لا يكشف وجود الحساب. | خطر تخمين كلمات المرور. |
| DEC-SES-003 | B | كلمة المرور | 10 محارف على الأقل، وفيها حرف ورقم. ليست مطابقة للبريد. تُخزَّن بتجزئة بطيئة فقط. رابط الاستعادة صالح 30 دقيقة ولمرة واحدة. | قبول أمني غير قابل للقياس. |
| DEC-IAM-002 | B | uniqueness | فريد `(email, role_id)` و`(phone, role_id)`. | يتعارض مع حسابين لنفس الشخص أو يمنع الحساب الثاني. |
| DEC-IAM-003 | B | ثبات الدور | الدور لا يتغير بعد تفعيل الحساب. تصحيح الخطأ يتم بإغلاق الحساب وإصدار دعوة أو تسجيل جديد، مع تدقيق. | تحويل الدور على نفس السجل يعيد مخاطر تبديل السياق. |
| DEC-AGE-DEF | B | علم القاصر | مؤكد مع DEC-AGE-001: أقل من 18 يعني `minor=true`. أقل من 13 يعني أيضاً `under13=true`. هذا حد منتج لا حكم قانوني. | لو تغيّر حد البلوغ السوري لاحقاً يُراجع الحد. |
| DEC-PAY-DEF | B | من يدفع | ولي الأمر يدفع عن الابن القاصر. الطالب من 18 إلى 40 يدفع عن نفسه. المعلم والإدارة لا يشترون من بواباتهم. | — |
| DEC-CLS-001 | B | إضافة طالب لصف | مدير النظام يضيف دائماً. المعلم يضيف فقط إذا مُنح `class.member.add` على ذلك الصف صراحة. | يخالف UC-017 أو يفتح إضافة غير مفوضة. |
| DEC-CMS-001 | B | النشر | المعلم يحفظ مسودة ويرسل للمراجعة. المشرف الأكاديمي يعتمد أو يطلب تعديلاً ضمن مواده. النشر إلى Published يتم فقط من حالة Approved وبواسطة المشرف أو مدير النظام مع تدقيق. مدير المحتوى يحرر الوسائط والترجمة ولا ينشر بلا اعتماد ولا يرى البيانات المالية. | محتوى غير معتمد قد يصل للطلاب. |
| DEC-AI-001 | B | تعطيل المساعد | مدير النظام والمشرف الأكاديمي يعطّلان المساعد لمستخدم أو صف. المعلم يعطّل مساعد المعلم لنفسه فقط. | FR-AI-10 بلا مالك. |
| DEC-SUP-001 | B | حد الدعم | الدعم يرى حقول التذكرة والحالة ووسيلة الاتصال اللازمة. لا يرى الدرجات ولا محتوى محادثات AI ولا يغيّر الأدوار ولا ينفّذ استرداداً. | يخالف «الحد الأدنى اللازم». |

---

## 4. القرارات المفتوحة / Open decisions

| ID | الفئة | الموضوع | لماذا يهم | الخيارات | التوصية | الأثر إن أُجّل | يمنع التنفيذ؟ |
|---|---|---|---|---|---|---|---|
| DEC-LIVE-001 | A | شكل الحصة والتسجيل | السعة، الموافقة، الاحتفاظ. | جماعية فقط؛ فردية فقط؛ الاثنان. التسجيل دائم أو بموافقة. | حصص جماعية مرتبطة بصف في مرحلة لاحقة. التسجيل متوقف. يُناقش بعد المرحلة الأولى. | FR-LIVE-08 يبقى غير قابل للإطلاق. | لا يمنع المرحلة الأولى. |
| DEC-CMS-002 | B | هل يكفي اعتماد المشرف | سلسلة الموافقة. | المشرف يكفي؛ يلزم اعتماد ثانٍ من الإدارة. | اعتماد المشرف يكفي للنشر، ومدير النظام يتدخل استثناءً مع تدقيق. وهو DEC-CMS-001. | ازدواجية مراجعة. | لا، ما دام الخط الأساس مطبقاً. |
| DEC-CNT-001 | B | حجم محتوى الإطلاق | موعد P0. | عدد دورات ودروس أدنى لكل مادة. | تحديد حد أدنى قبل Pilot، لا قبل كتابة المواصفة. | إطلاق بلا محتوى. | يمنع Pilot لا تصميم النظام. |
| DEC-CER-001 | C | الشهادات | قيمة الشهادة. | داخلية بمعرف تحقق؛ اعتماد خارجي. | شهادة داخلية بمعرف تحقق في P2. المصدر أصلاً أخرج الاعتماد الحكومي من MVP. | لا أثر على P0. | لا. |
| DEC-VND-001 | A | مزود الفيديو والبث | الدفع صار تحويلًا إلى حسابات مسجّلة، لا عقد بطاقة. الفيديو والبث ما زالا بلا مزود. | Mux أو Cloudflare Stream أو غيرهما؛ WebRTC SDK. | لا يُختار مزود فيديو أو بث هنا. | لا تشغيل إنتاجي للوسائط. | يمنع الفيديو والحصص الحية. لا يمنع حسابات القبض. |
| DEC-AI-RET | A | الاحتفاظ بمحادثات AI | السوق صار سوريا مع مستخدمين في أوروبا، والسن يشمل 5–12. | 30 يوماً؛ 12 شهراً؛ حتى يطلب الحذف. | الاحتفاظ الأقصر الذي يكفي للإبلاغ، ثم الحذف مع الطلب ما لم يوجد استثناء موثّق. المدة الرقمية ما زالت تحتاج مراجعة قانونية. | AI للقاصر يبقى متوقفاً. | يمنع إطلاق AI لمن هم دون 13. لا يمنع تصميم الإبلاغ. |
| DEC-MFA-TEA | C | MFA للمعلم | حسابات المعلمين حساسة لكنها ليست إدارة. | إلزامي في P0؛ لاحقاً. | لاحقاً. P0 يلزم MFA للإدارة فقط كما في المصدر FR-IAM-05. | خطر اختطاف حساب معلم. | لا. |
| DEC-FAM-AGE | A | انتقال صلاحيات الأسرة عند البلوغ | BR-006. | تبقى صلاحية الولي؛ تنتهي تلقائياً؛ موافقة الطالب البالغ. | لا تُنقل الصلاحية تلقائياً. عند بلوغ الحد المعتمد تُعلَّق رؤية الولي الجديدة حتى يوافق الطالب البالغ. | BR-006 غير مغلق. | يمنع أتمتة الانتقال. لا يمنع الربط نفسه. |

---

## 5. كتالوج الصلاحيات / Permission catalog

الصلاحية تُفرض في الخادم. إخفاء عنصر الواجهة ليس ضبط وصول. كل صلاحية إدارية حساسة تُكتب في `audit_logs`.  
Permissions are enforced on the server. Hiding a control is not access control. Every sensitive administrative permission writes to `audit_logs`.

النطاق السياقي يضيق الصلاحية ولا يوسّعها:  
Scope narrows a permission and never widens it:

- ولي الأمر: صفوف `parent_student_links` بحالة `active` فقط.
- المعلم: صفوف `teacher_assignments` السارية فقط، ومسوداته هو.
- المشرف: المواد المكلف بها فقط.
- مدير المحتوى: المحتوى والترجمة بلا جداول مالية.
- الدعم: الحقول الدنيا المرتبطة بتذكرة مفتوحة.
- المالي: البيانات المالية بلا محتوى الدرجات ومحادثات AI.
- مدير النظام: صلاحيات عليا مع تدقيق، بلا استثناء صامت.

| ID | العربية | English | الأدوار | قيد النطاق |
|---|---|---|---|---|
| PERM-PUB-001 | تصفح الصفحات العامة | View public pages | زائر وكل الحسابات | محتوى Published فقط |
| PERM-AUTH-001 | تسجيل حساب طالب | Register a student account | زائر | يفشل إن كان الدور المطلوب غير STU |
| PERM-AUTH-002 | تسجيل حساب ولي أمر | Register a parent account | زائر | يفشل إن كان الدور غير PAR |
| PERM-AUTH-003 | دخول بوابة الطالب | Sign in to the student portal | STU | لا يقبل أدواراً أخرى |
| PERM-AUTH-004 | دخول بوابة ولي الأمر | Sign in to the parent portal | PAR | لا يقبل أدواراً أخرى |
| PERM-AUTH-005 | دخول بوابة المعلم | Sign in to the teacher portal | TEA | حسابات الدعوة فقط |
| PERM-AUTH-006 | دخول بوابة الإدارة | Sign in to the staff portal | SUP, CNT, SUPP, FIN, ADM | الدور من السجل لا من الطلب |
| PERM-AUTH-007 | إدارة جلساته | Manage own sessions | كل الحسابات | جلسات الحساب نفسه فقط |
| PERM-AUTH-008 | إنشاء دعوة معلم أو إدارة | Invite teacher or staff | ADM | الدور يُحدَّد في الدعوة ويُقفل |
| PERM-AUTH-009 | إيقاف حساب أو إغلاقه | Suspend or close an account | ADM | سبب ومدة وتدقيق |
| PERM-FAM-001 | إنشاء علاقة ولي-طالب | Create a parent-student link | PAR, STU | موافقة الطرفين وحفظ الإصدار |
| PERM-FAM-002 | عرض الأبناء المرتبطين | View linked children | PAR | روابط active فقط |
| PERM-FAM-003 | إلغاء علاقة أسرية | Revoke a family link | PAR, STU البالغ, ADM | القاصر لا يلغي وحده؛ يُراجع ADM |
| PERM-LRN-001 | رؤية تعلمه | View own learning | STU | حسابه فقط |
| PERM-LRN-002 | تشغيل درس | Play a lesson | STU | Entitlement فعال + Enrollment حيث يُشترط |
| PERM-LRN-003 | تسليم واجب أو اختبار | Submit assignment or assessment | STU | تسجيله ومحاولاته فقط |
| PERM-LRN-004 | رؤية درجاته | View own grades | STU | درجاته المنشورة |
| PERM-LRN-005 | مساعد الطالب | Use the student AI tutor | STU | إن لم يُعطَّل، وبحدود العمر |
| PERM-CMS-001 | تحرير مسودة دورة مكلف بها | Edit an assigned course draft | TEA | مسوداته وتكليفه |
| PERM-CMS-002 | إرسال دورة للمراجعة | Submit a course for review | TEA | بعد فحص الاكتمال |
| PERM-CMS-003 | اعتماد أو طلب تعديل | Approve or request changes | SUP | مواده فقط |
| PERM-CMS-004 | نشر محتوى معتمد | Publish approved content | SUP, ADM | من حالة Approved فقط |
| PERM-CMS-005 | تحرير وسائط وترجمة | Edit media and translations | CNT, TEA ضمن مسودته | CNT لا ينشر |
| PERM-CMS-006 | أرشفة محتوى | Archive content | SUP, ADM | يحفظ التاريخ |
| PERM-CMS-007 | إدارة الهيكل الأكاديمي | Manage academic structure | ADM | مواد ومراحل ومهارات |
| PERM-CLS-001 | إنشاء صف | Create a class | ADM | — |
| PERM-CLS-002 | إسناد معلم | Assign a teacher | ADM | بداية ونهاية |
| PERM-CLS-003 | إضافة عضو صف | Add a class member | ADM؛ TEA إذا مُنح على الصف | سعة وأهلية |
| PERM-CLS-004 | رؤية طلاب التكليف | View assigned students | TEA, SUP ضمن المادة | التكليف الساري |
| PERM-AST-001 | إنشاء واجب أو اختبار للصف | Create assignment or assessment | TEA | صفوفه فقط |
| PERM-AST-002 | تصحيح ونشر نتيجة | Grade and publish a result | TEA | طلابه فقط؛ التصحيح حدث لا مسح |
| PERM-AST-003 | إدارة بنك أسئلة يؤلفه | Manage authored questions | TEA, CNT, SUP | ضمن المادة |
| PERM-LIVE-001 | جدولة حصة | Schedule a live session | TEA, ADM | TEA لصف مكلف |
| PERM-LIVE-002 | دخول حصة | Join a live session | STU, TEA المضيف, ADM | طالب: تسجيل + حق وصول |
| PERM-LIVE-003 | إلغاء حصة | Cancel a live session | TEA المنشئ, ADM | إشعار المسجلين |
| PERM-LIVE-004 | تعديل حضور بسبب | Correct attendance with a reason | TEA, ADM | السبب إلزامي |
| PERM-BIL-001 | إدارة الخطط | Manage plans | FIN | ADM يقرأ للتدقيق |
| PERM-BIL-002 | رؤية المدفوعات والفواتير | View payments and invoices | FIN, ADM | بلا بيانات بطاقة |
| PERM-BIL-003 | تنفيذ استرداد | Execute a refund | FIN | عبر المزود وبتدقيق |
| PERM-BIL-004 | إدارة الكوبونات | Manage coupons | FIN | — |
| PERM-BIL-005 | بدء دفع | Start a checkout | PAR؛ STU إذا minor=false | لا اعتماد على عودة المتصفح |
| PERM-BIL-006 | منح Entitlement إداري | Grant an entitlement administratively | ADM | سبب وتاريخ انتهاء |
| PERM-BIL-007 | رؤية اشتراك الأبناء | View linked children’s subscription | PAR | الأبناء المرتبطون |
| PERM-BIL-008 | إدارة حسابات القبض | Manage receiving accounts | FIN | بلا رقم بطاقة؛ المنطقة SY أو EU |
| PERM-BIL-009 | تأكيد استلام تحويل | Confirm a transfer | FIN | هذا التأكيد وحده ينشئ Entitlement المدفوع |
| PERM-COM-001 | إشعاراته | Read own notifications | كل الحسابات | حسابه |
| PERM-COM-002 | إدارة قوالب الإشعار | Manage notification templates | ADM | نسختان لغويتان |
| PERM-COM-003 | معالجة تذاكر الدعم | Handle support tickets | SUPP | إسناد وحالة |
| PERM-COM-004 | فتح تذكرة | Open a ticket | كل الحسابات | — |
| PERM-COM-005 | مراسلة تعليمية ضمن التكليف | Message inside an assignment scope | TEA, STU المرتبط | قناة مراقبة؛ لا رسائل خاصة مفتوحة للقاصر |
| PERM-COM-006 | ولي الأمر يراسل موظفاً مخولاً | Parent messages authorized staff | PAR, SUPP, TEA ضمن النطاق | ليس طالباً غريباً |
| PERM-AI-001 | مساعد الطالب | Student tutor | STU | تلميح قبل الحل عند الملاءمة |
| PERM-AI-002 | مساعد المعلم | Teacher copilot | TEA | المسودة لا تُنشر وحدها |
| PERM-AI-003 | مؤشرات مجمعة | Aggregated AI analytics | SUP, ADM | لا بيانات فردية بلا تفويض |
| PERM-AI-004 | مراجعة بلاغ AI | Review an AI report | ADM؛ SUP بسبب موثق | وصول مقيد |
| PERM-AI-005 | تعطيل المساعد | Disable the assistant | ADM, SUP؛ TEA لنفسه | حسب DEC-AI-001 |
| PERM-RPT-001 | تقرير تعلم شخصي | Own learning report | STU | — |
| PERM-RPT-002 | تقرير ابن | Child report | PAR | ابن مرتبط |
| PERM-RPT-003 | تقرير صف | Class report | TEA | صفه |
| PERM-RPT-004 | جودة محتوى | Content quality report | SUP | مواده |
| PERM-RPT-005 | تقارير إيراد | Revenue reports | FIN, ADM | فصل الإجمالي والصافي والاسترداد |
| PERM-RPT-006 | تصدير تقرير | Export a report | حسب التقرير أعلاه | سجل تصدير |
| PERM-AUD-001 | قراءة التدقيق | Read audit logs | ADM | تصدير بصلاحية إضافية مدققة |
| PERM-FLG-001 | إدارة Feature Flags | Manage feature flags | ADM | مجموعة محددة |
| PERM-INT-001 | صحة التكاملات | View integration health | ADM | بلا أسرار |
| PERM-SET-001 | إعدادات المنصة | Manage platform settings | ADM | — |

### عمليات المصدر الحساسة — من يملكها

| العملية | STU | PAR | TEA | SUP | CNT | SUPP | FIN | ADM |
|---|---|---|---|---|---|---|---|---|
| مشاهدة درس مدفوع | إذا مسجّل وله Entitlement | لا | للمعاينة داخل تكليفه | مراجعة مادته | معاينة المحتوى | لا | لا | حسب الصلاحية مع تدقيق |
| تعديل دورة | لا | لا | مسودته | تعليق/اعتماد | وسائط وترجمة | لا | لا | استثناء مدقق |
| مشاهدة درجات | درجاته | الأبناء | طلابه | ضمن المادة | لا | لا | لا | مدقق |
| إنشاء اختبار | لا | لا | صفوفه | مراجعة | لا | لا | لا | لا |
| استرداد دفعة | لا | طلب ومتابعة | لا | لا | لا | لا | ينفّذ | يقرأ التدقيق |
| تعيين دور حساب | لا | لا | لا | لا | لا | لا | لا | نعم، عند الإنشاء فقط |
| منح وصول بلا دفع | لا | لا | لا | لا | لا | لا | لا | نعم، بسبب |

---

## 6. تغييرات البيانات المقترحة / Proposed data changes

لا يُعاد تصميم قاعدة المصدر بصمت. المصدر اقترح `user_roles` لعلاقة كثير-إلى-كثير. DEC-IAM-001 يجعل ذلك غير صحيح.  
The source database is not silently redesigned. The source proposed `user_roles` as many-to-many. DEC-IAM-001 makes that incorrect.

| ID | التغيير المقترح | لماذا | أثر التأجيل |
|---|---|---|---|
| DATA-001 | استبدال تعدد صفوف `user_roles` بـ `users.role_id` إلزامي يشير إلى `roles`. الإبقاء على `roles` و`permissions` و`role_permissions`. | الدور واحد وثابت. | لو بقي الكثير-إلى-كثير يمكن إصدار جلسة بدورين. |
| DATA-002 | قيد فريد `(email, role_id)` و`(phone, role_id)`. | حسابان لنفس الشخص. | إما منع الحساب الثاني أو دمج الهوية. |
| DATA-003 | `sessions` تحفظ `user_id` و`role_id` نسخة وقت الإصدار. أي اختلاف عن `users.role_id` يبطل الجلسة. | منع استخدام جلسة بعد تصحيح إداري. | جلسة قديمة بصلاحية أوسع. |
| DATA-004 | `parent_student_links.parent_user_id` يجب أن يكون ROLE-PAR و`student_user_id` يجب أن يكون ROLE-STU. | الربط بين حسابين لا بين سياقين. | ربط معلم بطالب كولي أمر. |
| DATA-005 | `entitlements` لا تُشتق حصراً من `subscriptions`. مصدرها: `subscription` أو `admin_grant` أو `trial` أو `free`. | FR-BIL-08 وBR-001. | الدفع يصبح الطريق الوحيد خلافاً للمصدر. |
| DATA-006 | جداول وسيطة ناقصة في قائمة المصدر وتُضاف بالاسم: `learning_path_courses`، `lesson_skills`، `plan_entitlements`. المصدر ذكرها في العلاقات ولم يسمِّ بعضها في قائمة الجداول. | العلاقات المعلنة لا تعمل بلا جدول وسيط. | مسارات ومهارات بلا رابط. |
| DATA-007 | `invitations` لدعوات المعلم والإدارة: الدور، البريد، المُنشئ، الانتهاء، الاستهلاك. | الحسابات غير العامة. | إنشاء معلم من التسجيل العام. |
| DATA-008 | `login_attempts` أو أحداث تدقيق مكافئة لمعرف البوابة دون تخزين كلمة المرور. | قفل الدخول والقياس. | لا دليل على الهجوم. |
| DATA-009 | جدول `receiving_accounts`: صاحب الحساب، المنطقة `SY` أو `EU`، العملة، تعليمات التحويل، الحالة. بلا رقم بطاقة. | DEC-PAY-001. حسابات الأشخاص في أوروبا تُضاف هنا. | لا مكان لإظهار حساب القبض. |
| DATA-010 | `payment_reports`: الدافع، الكورس، الحساب، مرجع التحويل، المبلغ بالليرة، سعر التحويل المطبق، الحالة `submitted` أو `confirmed` أو `rejected`. | التأكيد المالي هو الذي ينشئ Entitlement للكورس الكامل. | ادعاء العميل بالدفع يفتح الوصول. |
| DATA-011 | جدول `fx_rates`: رمز العملة، عدد الليرات للوحدة الواحدة، وقت السريان، المُدخل. عملية الدفع تنسخ السعر المطبق. | DEC-CUR-001. بلا رقم ثابت في المواصفة. | المبلغ يتغير بأثر رجعي أو يُختلق سعر. |

باقي جداول المصدر تبقى كما هي: الملفات، المحتوى، الصفوف، التقدم، الحصص، التقييم، الواجبات، الاشتراك، الفواتير، الإشعارات، الدعم، AI، الشهادات، الموافقات، التدقيق. لا تُخزَّن بيانات البطاقة.  
The rest of the source tables stay: profiles, content, classes, progress, live sessions, assessment, assignments, subscription, invoices, notifications, support, AI, certificates, consents, audit. Card data is not stored.

---

## 7. سجل استخراج المصدر / Source extraction log

الحالة: Confirmed = ما زال سارياً. Superseded = أُلغي بقرار أحدث. Split = قُسّم إلى متطلبات قابلة للاختبار في SRS.  
Status: Confirmed = still in force. Superseded = replaced by a newer decision. Split = divided into testable SRS requirements.

| مصدر | الحالة | المعرف المعتمد |
|---|---|---|
| FR-IAM-01 | Split | FR-AUTH-001، FR-AUTH-002، FR-AUTH-003 |
| FR-IAM-02 | Confirmed | FR-AUTH-007 |
| FR-IAM-03 | Split | FR-AUTH-008 … FR-AUTH-016، FR-AUTH-022 |
| FR-IAM-04 | Superseded | FR-AUTH-004، FR-AUTH-010، UC-AUTH-006 |
| FR-IAM-05 | Confirmed | FR-AUTH-017 |
| FR-IAM-06 | Confirmed | FR-AUTH-024، FR-AUTH-025 |
| FR-IAM-07 | Confirmed | FR-AUTH-026 |
| FR-FAM-01 … 06 | Confirmed | FR-FAM-001 … 006 |
| FR-CMS-01 … 08 | Confirmed | FR-CMS-001 … 008 |
| FR-LRN-01 … 08 | Confirmed | FR-LRN-001 … 008 |
| FR-LIVE-01 … 08 | Confirmed | FR-LIVE-001 … 008 |
| FR-CLS-01 … 06 | Confirmed | FR-CLS-001 … 006 |
| FR-AST-01 … 10 | Confirmed | FR-AST-001 … 010 |
| FR-BIL-01 … 09 | Confirmed | FR-BIL-001 … 009 |
| FR-COM-01 … 07 | Confirmed | FR-COM-001 … 007 |
| FR-AI-01 … 10 | Confirmed | FR-AI-001 … 010 |
| FR-ADM-01 … 09 | Confirmed | FR-ADM-001 … 009 |
| UC-001 … UC-050 ما عدا UC-006 | Confirmed | تُفصَّل في وثيقة الرحلات |
| UC-006 | Superseded | UC-AUTH-006 |
| BR-001 … BR-018 | Confirmed | تُعاد في SRS |
| NFR-01 … NFR-15 | Confirmed | تُكمَّل بأرقام حيث المصدر تركها مفتوحة |

افتراضات المصدر التي تبقى افتراضات: البدء كتطبيق ويب متجاوب، وإضافة مواد لاحقاً. بلد الإطلاق والسن لم يعودا افتراضاً: سوريا، مع مستخدمين في أوروبا، والسن من 5 إلى 40.  
Source assumptions that remain assumptions: start as a responsive web app, and add subjects later. Launch country and age are no longer assumptions: Syria, with users in Europe, and ages 5 through 40.

تناقضات عولجت:  
Contradictions resolved:

1. تعدد الأدوار مقابل قرار صاحب المنتج. حُسم بـ DEC-IAM-001.
2. المصدر يذكر «قد يجمع المستخدم دور الطالب وولي الأمر». القرار الجديد: يجمعهما كشخص عبر حسابين لا داخل جلسة واحدة.
3. `user_roles` كثير-إلى-كثير مقابل دور واحد. مقترح DATA-001.
4. المصدر يضع بوابة ولي الأمر والاشتراكات والحصص في P1 بينما يعدّ المتابعة الأسرية جزءاً من الرؤية. أُبقي الترتيب كما هو حتى لا يُوسَّع MVP بصمت: الربط الأسري الأدنى الذي يحمي القاصر يبقى شرطاً على التسجيل القاصر في P0، بينما لوحة الولي الكاملة والاشتراك المدفوع في P1.

متطلبات لم تُحذف. ما خرج من MVP في المصدر يبقى خارج النطاق: سوق المعلمين، تطبيقات جوال أصلية، اعتماد حكومي، شبكة اجتماعية عامة، تشغيل أكواد بلا عزل.  
No requirement was dropped. Source MVP exclusions stay out of scope: teacher marketplace, native mobile apps, government accreditation, an open social network, and unsandboxed code execution.

---

## 8. سجل المخاطر / Risk register

| ID | الخطر | الأثر | الاحتمال | المعالجة في هذه الحزمة | المالك المقترح |
|---|---|---|---|---|---|
| RSK-01 | إطلاق في سوريا ومستخدمو أوروبا معاً | خصوصية وضرائب عبر الحدود، بلا امتثال مدعى | عالٍ | السوق محسوم. النص القانوني ما زال يحتاج مراجعة. | مالك المنتج |
| RSK-02 | السن من 5 إلى 40 واسع | تجربة طفل في الخامسة تختلف عن بالغ | متوسط | الشرائح الثلاث في DEC-AGE-001. AI دون 13 متوقف. | المنتج |
| RSK-03 | حسابان لنفس الشخص | نسيان أي حساب هو النشط، أو ربط خاطئ | متوسط | بوابات منفصلة وربط مؤكد من الطرفين | المنتج + التصميم |
| RSK-04 | تسريب وجود حساب عبر رسالة الخطأ | تعداد حسابات | متوسط | FR-AUTH-011 رسالة عامة | الهندسة |
| RSK-05 | تصعيد صلاحية باختيار دور إداري | استحواذ | عالٍ إذا سُمح | الدور لا يأتي من العميل | الهندسة |
| RSK-06 | إخفاء الأزرار بدل فحص الخادم | وصول أفقي | عالٍ إذا غاب الفحص | NFR-SEC و403 بلا جسم | الهندسة |
| RSK-07 | اشتراك يُفعَّل من المتصفح | وصول غير مدفوع | متوسط | BR-014 وwebhook موقّع | الهندسة |
| RSK-08 | محتوى غير معتمد يصل للطلاب | ضرر تعليمي | متوسط | حالات النشر DEC-CMS-001 | الإشراف الأكاديمي |
| RSK-09 | AI يعطي الحل مباشرة أو يخترع مصدراً | غش ومعلومة خاطئة | عالٍ | FR-AI-002 وFR-AI-004 | AI + أكاديمي |
| RSK-10 | رسائل خاصة للقاصر | أمان طفل | عالٍ | قنوات مراقبة فقط | المنتج + أمن |
| RSK-11 | تسجيل حصة بلا موافقة | خصوصية | متوسط | التسجيل متوقف حتى DEC-LIVE-001 | المنتج |
| RSK-12 | تكلفة فيديو وAI | هامش الاشتراك | متوسط | قياس تكلفة لكل متعلم، حدود استخدام | المالية + AI |
| RSK-13 | تشغيل أكواد ضار | عزل ضعيف | عالٍ إن أُطلق مبكراً | خارج P0؛ sandbox عند بنائه | الهندسة |
| RSK-14 | تضخم النطاق | تأخير MVP | عالٍ | P0 ثابت في PRD | مالك المنتج |
| RSK-15 | ترجمة غير متسقة | تجربة مكسورة | متوسط | مفاتيح ترجمة وحالة لكل نسخة | المحتوى |
| RSK-16 | حقوق وسائط غير موثقة | نزاع | متوسط | سجل حقوق قبل النشر | المحتوى |
| RSK-17 | تعديل درجة بصمت | نزاع أكاديمي | متوسط | BR-007 حدث تصحيح | الهندسة |
| RSK-18 | نفس البريد على دورين يربك الاستعادة | إعادة تعيين كلمة مرور الحساب الخطأ | متوسط | الاستعادة مربوطة بالبوابة المختارة | التصميم + الهندسة |

---

## 9. ما يحتاج اعتماداً قبل البناء / Approval needed before build

حرج قبل الإطلاق الحي: مراجعة قانونية لسوريا مع مستخدمين في أوروبا وأطفال من سن 5، وإدخال سعر تحويل فعلي لكل عملة يقبلها المالي، وDEC-VND-001 للفيديو والبث، وDEC-AI-RET قبل AI لمن هم دون 13. شكل البيع والعملة المستهدفة لم يعودا مفتوحين: الكورس الكامل، والتحويل إلى الليرة. ما بعد المرحلة الأولى يُراجع معاً.  
Critical before live launch: a legal review for Syria with users in Europe and children from age 5, an actual rate entered by finance for each accepted currency, and DEC-VND-001 for video and live streaming, plus DEC-AI-RET before AI for anyone under 13. The sales shape and the target currency are no longer open: the full course, and conversion into the pound. What comes after phase 1 is reviewed together.

جاهز كخط أساس للتصميم والتطوير الهيكلي: الهوية، الأدوار، الدخول حسب الحساب المستقل، فصل الاشتراك عن التسجيل عن حق الوصول، حالات المحتوى، وP0.  
Ready as the baseline for design and structural development: identity, roles, separate-account login, the split between subscription, enrollment, and entitlement, content states, and P0.

التوصية المعمارية تبقى توصية: Modular Monolith، ويب متجاوب، PostgreSQL. ليست قرار شراء ولا قرار إطار معتمد.  
The architecture recommendation remains a recommendation: modular monolith, responsive web, PostgreSQL. It is not a purchasing decision or an approved framework choice.
