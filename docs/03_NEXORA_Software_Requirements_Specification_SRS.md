# NEXORA — مواصفة متطلبات البرمجيات
# NEXORA — Software Requirements Specification

المعرف: DOC-SRS. الإصدار 1.0. التاريخ 6 ديسمبر 2026.  
ID: DOC-SRS. Version 1.0. Date 6 December 2026.

هذه الوثيقة هي مرجع البناء والاختبار. إذا تعارضت جملة تسويقية مع متطلب هنا، يُعتمد المتطلب ذو المعرف. مصدر الإلغاء الوحيد لبند من وثيقة 30 نوفمبر 2026 هو قرار مسجّل، وأهمه `DEC-IAM-001`.  
This document is the build and test reference. If a marketing sentence conflicts with a requirement here, the identified requirement wins. The only way to retire an item from the 30 November 2026 source is a recorded decision, chiefly `DEC-IAM-001`.

الأولوية: P0 إلزام الإطلاق الأول، P1 الإصدار التالي، P2 ما بعده.  
Priority: P0 is mandatory for the first release, P1 is the next release, P2 comes after.

---

## 1. المقدمة / Introduction

نيكسورا نظام ويب تعليمي متعدد البوابات. هذه المواصفة تغطي السلوك الملحوظ والعقود والقيود. لا تفرض إطار واجهة أو إطار خادم. التوصية التقنية في القسم 8 موسومة كتوصية.  
NEXORA is a multi-portal educational web system. This specification covers observable behavior, contracts, and constraints. It does not mandate a frontend or backend framework. The technical recommendation in section 8 is labeled as a recommendation.

---

## 2. غرض النظام / System purpose

تقديم تعلم منظم في البرمجة والرياضيات والفيزياء، مع حساب مستقل لكل دور، وحق وصول منفصل عن الدفع، ومحتوى لا يصل إلى الطالب قبل اعتماده.  
Provide organized learning in programming, mathematics, and physics, with a separate account per role, access rights separated from payment, and content that does not reach a student before approval.

---

## 3. نطاق النظام / System scope

يشمل الوحدات MOD-PUB حتى MOD-ADM في وثيقة المنتج. يستثني OUT-01 حتى OUT-09.  
It includes modules MOD-PUB through MOD-ADM in the PRD. It excludes OUT-01 through OUT-09.

---

## 4. التعريفات / Definitions

| المصطلح | العربية | English |
|---|---|---|
| Account | سجل مستخدم بدور واحد وكلمة مرور مستقلة | A user row with one role and its own password |
| Portal | بوابة الدخول: طالب، ولي أمر، معلم، إدارة | A login portal: student, parent, teacher, staff |
| Session | جلسة خادمية مربوطة بـ user_id وrole_id | A server session bound to user_id and role_id |
| Entitlement | حق وصول من اشتراك أو منحة أو تجربة أو مجاني | Access right from subscription, grant, trial, or free |
| Enrollment | التحاق طالب بدورة | A student’s registration in a course |
| Subscription | عقد خطة دوري | A recurring plan contract |
| Payment | حركة مالية مؤكدة من المزود | A provider-confirmed money movement |
| Minor | علم منتج `minor=true` حسب DEC-AGE-DEF | A product flag `minor=true` under DEC-AGE-DEF |
| Published | الحالة الوحيدة الظاهرة للطالب | The only content state visible to a student |

---

## 5. نظرة عامة / System overview

```mermaid
flowchart LR
  publicSite[PublicSite] --> authModule[IdentityModule]
  authModule --> studentPortal[StudentPortal]
  authModule --> parentPortal[ParentPortal]
  authModule --> teacherPortal[TeacherPortal]
  authModule --> staffPortal[StaffPortal]
  studentPortal --> learnModule[LearningModule]
  learnModule --> entitlementGate[EntitlementGate]
  teacherPortal --> contentModule[ContentModule]
  staffPortal --> adminModule[AdminModule]
  parentPortal --> familyModule[FamilyModule]
  entitlementGate --> billingModule[BillingModule]
```

العربية: الموقع العام يسلم إلى الهوية. الهوية تصدر جلسة لبوابة واحدة. التعلم يمر عبر بوابة حق الوصول. الفوترة تُنتج Entitlement ولا تُنتج Enrollment تلقائياً إلا إذا نصت قاعدة الخطة على التحاق صريح.  
English: the public site hands off to identity. Identity issues a session for one portal. Learning passes through the entitlement gate. Billing creates an entitlement and does not create an enrollment unless a plan rule explicitly says so.

---

## 6. فئات المستخدمين / User classes

الفئات هي ROLE-VIS وROLE-STU وROLE-PAR وROLE-TEA وROLE-SUP وROLE-CNT وROLE-SUPP وROLE-FIN وROLE-ADM كما في سجل القرارات. لا فئة «مستخدم متعدد الأدوار».  
User classes are those nine codes in the decision register. There is no “multi-role user” class.

---

## 7. بيئة التشغيل / Operating environment

| ID | المتطلب | القياس |
|---|---|---|
| ENV-001 | متصفحات داعمة لـ CSS الحديث وES الحديث: آخر إصدارين مستقرين من Chrome وEdge وFirefox وSafari، بما فيها Safari على iPadOS. | مصفوفة اختبار P0 تمر |
| ENV-002 | عرض من 360 بكسل عرضاً حتى 1440 فأكثر. | لا فقدان إجراء أساسي |
| ENV-003 | بيئات Development وStaging وProduction منفصلة. بيانات الإنتاج لا تُنسخ إلى التطوير بلا إخفاء. | فحص إعداد |
| ENV-004 | الأسرار خارج المستودع وفي مدير أسرار. | لا أسرار في المستودع |

---

## 8. نظرة معمارية / Architecture overview

**توصية المصدر، ليست قراراً معتمداً:** تطبيق خلفي واحد مقسّم وحدات (Modular Monolith)، PostgreSQL بمفاتيح UUID، وواجهة ويب. التقنيات المذكورة في المصدر (Next.js، NestJS، Prisma أو Drizzle، Redis، Tailwind) خيارات مرشحة لا تُلزم هذه المواصفة.  
**Source recommendation, not an approved decision:** one modular-monolith backend, PostgreSQL with UUID keys, and a web client. Named technologies in the source (Next.js, NestJS, Prisma or Drizzle, Redis, Tailwind) are candidates and are not mandated here.

ما هو ملزم معمارياً بغض النظر عن الإطار:  
What is architecturally binding regardless of framework:

| ID | المتطلب |
|---|---|
| ARCH-001 | كل قاعدة عمل وصلاحية تُنفَّذ في الخادم. الواجهة لا تُعتبر حداً أمنياً. |
| ARCH-002 | الوحدات تتواصل بعقود داخلية واضحة: Identity، Family، Catalog، Content، Enrollment، Entitlement، Progress، Live، Classroom، Assessment، Assignment، Billing، Notification، AI، Reporting، Support، Audit. |
| ARCH-003 | منطقة زمنية التخزين UTC. |
| ARCH-004 | الحذف المنطقي حيث يلزم الأثر التاريخي: المستخدم، الدرجة، المحتوى المنشور، الفاتورة. |
| ARCH-005 | لا تخزين لرقم البطاقة أو رمز الأمان. |

---

## 9. المتطلبات الوظيفية / Functional requirements

الصيغة: «يجب» تعني التزاماً. شرط القبول قابل للملاحظة.  
Form: “must” is binding. The acceptance condition is observable.

### 9.1 الهوية والدخول / Identity and login

| ID | P | العربية | English | القبول |
|---|---|---|---|---|
| FR-AUTH-001 | P0 | يجب رفض التسجيل العام لأي دور، بما فيه الطالب وولي الأمر والأستاذ. | Public registration must be rejected for every role, including student, parent, and teacher. | الطلب يعيد 403 ولا ينشئ صفاً. The request returns 403 and creates no row. |
| FR-AUTH-002 | P0 | يجب أن ينشئ مدير النظام فقط حسابات الطالب وولي الأمر والأستاذ، وتكون فعالة فور إنشائها. | Only a system administrator may create student, parent, and teacher accounts, and they are active immediately. | دور غير ADM يعيد 403. A non-ADM role returns 403. |
| FR-AUTH-003 | P0 | يجب رفض إنشاء حساب معلم أو مشرف أو محتوى أو دعم أو مالي أو مدير نظام من أي نموذج عام. | The system must reject creating a teacher or any staff role from any public form. | الاستجابة 403 والسجل يسجل المحاولة بلا كلمة مرور. |
| FR-AUTH-004 | P0 | يجب أن يملك كل حساب `role_id` واحداً غير فارغ. | Every account must have exactly one non-null `role_id`. | قيد قاعدة البيانات يرفض صفاً ثانياً للدور. |
| FR-AUTH-005 | P0 | يجب أن يكون البريد فريداً داخل الدور: `(email, role_id)`. | Email must be unique within a role: `(email, role_id)`. | نفس البريد مع دور آخر ينجح. نفس البريد ونفس الدور يعيد 409. |
| FR-AUTH-006 | P0 | يجب تطبيق القيد نفسه على الهاتف إذا استُخدم كمعرف. | The same constraint must apply to phone when used as an identifier. | `(phone, role_id)` فريد. |
| FR-AUTH-007 | P0 | يجب ألا يُفعَّل الحساب قبل إتمام التحقق من البريد أو الهاتف وموافقة إصدار الشروط الساري. | The account must not activate before contact verification and consent to the current terms version. | استدعاء التعلم قبل التفعيل يعيد 403. |
| FR-AUTH-008 | P0 | يجب أن تبدأ شاشة الدخول باختيار صريح للبوابة: طالب، ولي أمر، معلم، إدارة. | Login must start with an explicit portal choice: student, parent, teacher, or staff. | إرسال بيانات بلا بوابة يعيد 400. |
| FR-AUTH-009 | P0 | يجب التحقق من كلمة المرور ضد حسابات أدوار تلك البوابة فقط. | The password must be checked only against accounts whose roles belong to that portal. | حساب ولي أمر بكلمة صحيحة على بوابة الطالب يعامل كفشل عام. |
| FR-AUTH-010 | P0 | يجب تحميل دور حساب الإدارة من السجل بعد نجاح كلمة المرور. يجب تجاهل أي دور يرسله العميل. | The staff role must be loaded from the account after a correct password. Any client-supplied role must be ignored. | طلب يدّعي ROLE-ADM لحساب دعم يصدر جلسة دعم أو يرفض، ولا يصدر جلسة مدير. |
| FR-AUTH-011 | P0 | يجب أن تكون رسالة فشل الدخول واحدة لكل الأسباب التالية: لا حساب، كلمة خاطئة، بوابة خاطئة. | The login failure message must be identical for unknown account, wrong password, and wrong portal. | مقارنة النصوص في الاختبارات الثلاثة متطابقة. زمن الاستجابة لا يُستخدم وحيداً كقناة، ويُقارب بقدر معقول. |
| FR-AUTH-012 | P0 | يجب قفل المحاولات 15 دقيقة بعد 5 إخفاقات خلال 15 دقيقة لنفس المعرف والبوابة. | Attempts must lock for 15 minutes after 5 failures within 15 minutes for the same identifier and portal. | المحاولة السادسة قبل انتهاء القفل تُرفض. القفل لا يؤكد وجود الحساب. |
| FR-AUTH-013 | P0 | إذا نجحت كلمة المرور وكان الحساب موقوفاً يجب عرض حالة الإيقاف والسبب الظاهر للمستخدم، وبعد التحقق فقط. | If the password is correct and the account is suspended, the system must show suspension only after that verification. | كلمة خاطئة لحساب موقوف تبقى رسالة FR-AUTH-011. |
| FR-AUTH-014 | P0 | يجب أن تتضمن الجلسة `user_id` و`role_id` المطابق لسجل المستخدم وقت الإصدار. | The session must include `user_id` and the `role_id` matching the user row at issue time. | اختلاف لاحق في الدور يبطل الجلسة. |
| FR-AUTH-015 | P0 | يجب أن يلغي تسجيل الخروج الجلسة في الخادم فوراً. | Logout must revoke the server session immediately. | إعادة استخدام الرمز بعد الخروج تعيد 401. |
| FR-AUTH-016 | P0 | يجب ربط استعادة كلمة المرور بالبوابة المختارة، وربط صالح 30 دقيقة ولمرة واحدة، وإبطال الجلسات الأخرى عند التغيير. | Password reset must be bound to the selected portal, valid for 30 minutes, single-use, and must revoke other sessions on change. | رابط بوابة الطالب لا يغير كلمة حساب الولي ولو تطابق البريد. |
| FR-AUTH-017 | P0 | يجب ألا تُصدر جلسة لحساب إداري قبل نجاح MFA. العامل المعتمد في P0 هو TOTP، مع 10 رموز استعادة تُستخدم مرة واحدة. | A staff session must not be issued before MFA succeeds. P0 factor is TOTP, plus 10 single-use recovery codes. | كلمة مرور صحيحة بلا MFA لا تستدعي API الإدارة. |
| FR-AUTH-018 | P0 | يجب أن تُنشأ حسابات المعلم والإدارة بدعوة من مدير نظام فقط. الدعوة تقفل الدور والبريد، وتنتهي بعد 72 ساعة، وتُستهلك مرة. | Teacher and staff accounts must be created only by a system-administrator invite. The invite locks role and email, expires after 72 hours, and is single-use. | دعوة منتهية أو مستهلكة تعيد 410. |
| FR-AUTH-019 | P0 | يجب ألا تعرض أي بوابة مبدّل أدوار أو قائمة «ادخل كـ». | No portal may show a role switcher or an “enter as” list. | فحص واجهة لكل البوابات. |
| FR-AUTH-020 | P0 | يجب أن يعيد أي طلب مصادق لبوابة لا تطابق `role_id` الحالة 403 ومن دون جسم مورد. | Any authenticated request for a portal that does not match `role_id` must return 403 with no resource body. | جلسة طالب إلى `/admin/users` تعيد 403 وجسماً بلا مستخدمين. |
| FR-AUTH-021 | P0 | بعد الدخول يجب استئناف الرابط العميق فقط إذا كان مساره ضمن بوابة الجلسة. غير ذلك يذهب إلى رئيسية تلك البوابة. | After login the deep link must resume only if its path is inside the session portal. Otherwise the user goes to that portal’s home. | رابط إدارة بعد دخول طالب يفتح رئيسية الطالب. |
| FR-AUTH-022 | P0 | يجب أن يتمكن المستخدم من عرض جلساته وإلغاء أي منها. | A user must be able to list their sessions and revoke any of them. | الإلغاء يبطل تلك الجلسة فقط. |
| FR-AUTH-023 | P0 | يجب رفض كلمة مرور أقصر من 10 محارف أو بلا حرف أو بلا رقم أو المطابقة للبريد. التخزين تجزئة بطيئة مملحة فقط. | Passwords shorter than 10 characters, missing a letter, missing a digit, or equal to the email must be rejected. Storage is a salted slow hash only. | كلمة المرور لا تظهر في السجلات أو API. |
| FR-AUTH-024 | P0 | يجب تمكين طلب حذف الحساب لصاحب الحساب أو لولي مرتبط إذا كان الطالب قاصراً. التنفيذ يحدد البيانات والاستثناءات ولا يمحو فاتورة واجبة الاحتفاظ. | The account holder, or a linked parent if the student is a minor, must be able to request deletion. Execution identifies data and exceptions and does not erase an invoice that must be retained. | الطلب يسجل حالة ولا يدّعي اختفاء الفاتورة. |
| FR-AUTH-025 | P0 | يجب أن يسجّل إيقاف الحساب السبب والمدة والمُنفّذ والإشعار. | Suspension must record reason, duration, actor, and notification. | حساب موقوف يفشل في FR-AUTH-013. |
| FR-AUTH-026 | P0 | يجب تسجيل الدخول والخروج والإخفاق وتغيير كلمة المرور والدعوة وتعيين الدور والإيقاف في التدقيق دون أسرار. | Login, logout, failure, password change, invite, role assignment, and suspension must be audited without secrets. | السجل يحوي الوقت والممثل والنتيجة. |
| FR-AUTH-027 | P0 | يجب أن تكون مدة الجلسة وفق DEC-SES-001. | Session lifetime must follow DEC-SES-001. | جلسة إدارة خاملة 31 دقيقة تعيد 401. |
| FR-AUTH-028 | P0 | يجب إعادة التحقق عند تغيير البريد أو الهاتف قبل اعتماد المعرف الجديد. | Changing email or phone must require verification before the new identifier is trusted. | المعرف القديم يبقى حتى ينجح التحقق. |
| FR-AUTH-029 | P0 | يجب حفظ تاريخ الميلاد. العمر المكتمل من 5 إلى 40 فقط. أقل من 18 يعني `minor=true`. أقل من 13 يعني أيضاً `under13=true`. | The date of birth must be stored. Completed age must be from 5 through 40. Under 18 sets `minor=true`. Under 13 also sets `under13=true`. | خارج 5–40 يعيد 422. أقل من 5 أو أكثر من 40 لا ينشئ حساب طالب. Outside 5–40 returns 422 and does not create a student account. |
| FR-AUTH-030 | P0 | يجب رفض الدفع الذاتي إذا كان `minor=true`. | Self-checkout must be rejected when `minor=true`. | مسار دفع الطالب يعيد 403 ويشير إلى حساب ولي الأمر. |
| FR-AUTH-031 | P0 | يجب ألا يتغير `role_id` بعد التفعيل. التصحيح يتم بإغلاق الحساب وإنشاء حساب جديد مدقق. | `role_id` must not change after activation. Correction is done by closing the account and creating a new audited account. | PATCH على الدور يعيد 409. |
| FR-AUTH-032 | P0 | عمر الطالب عند إنشائه من المدير من 5 إلى 40. ولي الأمر لا ينشئ حساب طالب. | A student created by the administrator must be aged 5 through 40. A parent must not create a student account. | خارج المدى 422. طلب ولي الأمر يعيد 403. Outside the range returns 422. A parent request returns 403. |

### 9.2 الأسرة / Family

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-FAM-001 | P0 | يجب أن يحتوي ملف الطالب على المرحلة واللغة والمنطقة الزمنية. الأهداف اختيارية. | The student profile must include stage, language, and time zone. Goals are optional. | ملف ناقص المرحلة غير مكتمل للتوصية. A profile missing stage is incomplete for recommendations. |
| FR-FAM-002 | P0 | يجب إنشاء الرابط بدعوة أو رمز يقبله الطرف الآخر. الطرفان حسابان بدورين PAR وSTU. | A link is created by an invite or code the other party accepts. The two accounts are PAR and STU. | ربط دورين متشابهين يعيد 422. Linking two accounts of the same role returns 422. |
| FR-FAM-003 | P0 | يجب حفظ مصدر العلاقة وإصدار نص الموافقة ووقتها وحالة الإلغاء. | The system must store the relationship source, consent text version, time, and revocation state. | السجل يبقى بعد الإلغاء. The record remains after revocation. |
| FR-FAM-004 | P0 | يجب رفض أي قراءة لبيانات ابن بلا رابط `active`. | Any read of a child’s data without an `active` link must be rejected. | 403 وجسم فارغ. 403 and an empty body. |
| FR-FAM-005 | P0 | يجب السماح بأكثر من ابن لحساب ولي وأكثر من ولي لحساب طالب. | A parent account may link more than one child, and a student account may link more than one parent. | ثلاثة روابط active تعمل معاً. Three active links work together. |
| FR-FAM-006 | P0 | يجب الإبقاء على إصدارات نصوص الموافقة. | Consent text versions must be retained. | الواجهة تعرض الإصدار الموافق عليه. The UI shows the accepted version. |
| FR-FAM-007 | P0 | يجب ألا يلغي الطالب القاصر الربط وحده. الإلغاء من الولي أو مدير النظام. | A minor student must not revoke a link alone. Revocation is by the parent or a system administrator. | طلب القاصر يعيد 403. The minor’s request returns 403. |
| FR-FAM-008 | P0 | إذا كان الطالب `minor=true` فيجب ألا تُفتح الرسائل المباشرة أو دردشة حصة غير المراقبة قبل وجود رابط active. | If `minor=true`, direct messages and unsupervised class chat must not open before an active link exists. | 403 مع سبب مفهوم. 403 with an understandable reason. |
| FR-FAM-009 | P0 | مدير النظام ينشئ حساب الطالب ويربطه بحساب ولي أمر موجود. الطرفان حسابان بدورين مختلفين. | The system administrator creates the student account and links it to an existing parent account. The two accounts have different roles. | ولي الأمر لا ينفذ هذا الإنشاء. الربط بين دورين متشابهين يعيد 422. A parent cannot perform this creation. Linking two accounts of the same role returns 422. |

### 9.3 المحتوى / Content

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-CMS-001 | P0 | يجب إدارة المواد والمراحل والمستويات والمهارات بهوية مستقرة. | Subjects, stages, levels, and skills must be managed with stable identities. | لا حذف مادي لمهارة مستخدمة. No physical delete of a skill in use. |
| FR-CMS-002 | P0 | يجب دعم مسار ودورة ووحدة ودرس بترتيب قابل للتغيير، وربط الدرس بعدة مهارات ومسارات. | Paths, courses, modules, and lessons must support reorder, and a lesson may link to several skills and paths. | لا تكرار لنفس الزوج. The same pair cannot be duplicated. |
| FR-CMS-003 | P0 | يجب أن يملك كل درس منشور أهدافاً ومحتوى ومعيار إكمال واحداً على الأقل. | Every published lesson must have objectives, content, and at least one completion criterion. | النشر يُرفض إن نقص أحدها. Publish is rejected if any are missing. |
| FR-CMS-004 | P0 | يجب دعم فيديو ونص وPDF وعرض ورابط في P0. النشاط والمشروع والملف أنواع موارد أيضاً. | P0 must support video, text, PDF, slides, and link resources. Activity, project, and file are resource types as well. | نوع غير معروف يُرفض. An unknown type is rejected. |
| FR-CMS-005 | P0 | يجب أن تكون للعربية والإنجليزية حالة ترجمة مستقلة: Missing أو Draft أو Reviewed. | Arabic and English must each have a translation state: Missing, Draft, or Reviewed. | النسخة الناقصة تُبيَّن ولا تُخفى اللغة الأخرى. A missing version is shown and the other language is not hidden. |
| FR-CMS-006 | P0 | يجب حصر الحالات في Draft وIn Review وChanges Requested وApproved وPublished وArchived. | States are limited to Draft, In Review, Changes Requested, Approved, Published, and Archived. | حالة أخرى تُرفض. Any other state is rejected. |
| FR-CMS-007 | P0 | يجب حفظ الإصدار والمراجع ووقت النشر عند كل انتقال إلى Published. | Every transition to Published must store version, reviewer, and time. | السجل يظهر الممثل. The log shows the actor. |
| FR-CMS-008 | P0 | يجب منع ظهور غير Published للطالب، ومنع النشر من غير Approved. | Anything not Published must be hidden from students, and publish from a non-Approved state must be blocked. | اختبار الحالتين. Both cases are tested. |
| FR-CMS-009 | P0 | المعلم يحرر مسودات تكليفه فقط. المشرف يقرر ضمن مواده. مدير المحتوى يحرر الوسائط والترجمة ولا ينشر. | A teacher edits only assigned drafts. A supervisor decides only inside assigned subjects. A content manager edits media and translation and does not publish. | كل خرق يعيد 403. Every breach returns 403. |

### 9.4 التعلم / Learning

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-LRN-001 | P0 | يجب إنشاء Enrollment فقط إذا كان الطالب أهلاً وكان المحتوى المجاني منشوراً أو Entitlement فعالاً. | Enrollment is created only when the student is eligible and the free content is published or an entitlement is active. | غير ذلك 403. Otherwise 403. |
| FR-LRN-002 | P0 | يجب حفظ موضع المشاهدة وآخر نشاط لكل زوج طالب-درس. | Watch position and last activity must be stored per student-lesson pair. | تُسترجع بعد إعادة الدخول. They return after sign-in again. |
| FR-LRN-003 | P0 | يجب عند التعارض اعتماد آخر حدث بختم خادمي، وإظهار وقت الحفظ. | On conflict the latest server-stamped event wins, and the save time is shown. | حدث أقدم لا يمسح أحدث. An older event does not erase a newer one. |
| FR-LRN-004 | P0 | يجب أن يكون معيار الإكمال قابلاً للضبط: نسبة مشاهدة أو نشاط أو درجة. | Completion must be configurable as a watch ratio, an activity, or a score. | المعيار ظاهر قبل البدء. The criterion is visible before start. |
| FR-LRN-005 | P0 | يجب ألا تُضبط حالة الإتقان من المشاهدة وحدها. | Mastery must not be set from a watch event alone. | مشاهدة 100% بلا نشاط لا تضع Mastered. A full watch without the activity does not set Mastered. |
| FR-LRN-006 | P1 | يجب أن تحمل التوصية سبباً مقروءاً ومصدر المهارة. | A recommendation must carry a readable reason and the skill source. | بلا سبب لا تُعرض. A recommendation without a reason is not shown. |
| FR-LRN-007 | P0 | يجب تمكين ملاحظة وإشارة مرجعية خاصة بالطالب. | A student must be able to keep a private note and bookmark on a lesson. | طالب آخر لا يراها. Another student does not see them. |
| FR-LRN-008 | P0 | يجب حفظ محاولات التعلم تاريخياً لا باستبدال صامت. | Learning attempts must be kept historically, not silently overwritten. | المعلم المكلف يسترجع السابقة. The assigned teacher can retrieve the previous attempt. |

### 9.5 الحصص / Live sessions

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-LIVE-001 | P1 | يجب ربط الجلسة بصف أو دورة. | A session must be linked to a class or a course. | بلا رابط 422. No link returns 422. |
| FR-LIVE-002 | P1 | يجب تحديد البداية والنهاية والمنطقة المعروضة والسعة. التسجيل الافتراضي off. | Start, end, displayed zone, and capacity are required. Recording defaults to off. | on يُرفض قبل DEC-LIVE-001. Turning recording on is rejected before DEC-LIVE-001. |
| FR-LIVE-003 | P1 | يجب إشعار المسجلين عند الإنشاء والتغيير والإلغاء. | Registrants must be notified on create, change, and cancel. | فشل الإشعار يُعاد ولا يلغي الجلسة بصمت. A failed notice retries and does not silently cancel the session. |
| FR-LIVE-004 | P1 | يجب التحقق من Enrollment وEntitlement قبل رمز دخول الطالب. | Enrollment and entitlement must be checked before a student join token is issued. | الفشل 403 بلا رمز. Failure is 403 with no room token. |
| FR-LIVE-005 | P1 | يجب تسجيل وقت الدخول والخروج. | Join and leave times must be recorded. | المدة تُشتق. Duration is derived, not typed, except via FR-LIVE-009. |
| FR-LIVE-006 | P1 | يجب إصدار رمز قصير العمر لغرفة خاصة. المزود غير محدد. | The integration must issue a short-lived token for a private room. The vendor is not named. | الرمز يبطل بانتهاء الأهلية. The token dies when eligibility ends. |
| FR-LIVE-007 | P1 | يجب أن تُغلق دردشة القاصر وألا تسمح برسالة خاصة خارج الجلسة. | Minor chat must be closable and must not allow a private message outside the session. | الافتراضي: دردشة الجلسة فقط إن فتحها المضيف. Default: session chat only if the host opens it. |
| FR-LIVE-008 | P1 | يجب إبقاء التسجيل الإعلامي متوقفاً حتى توجد موافقة واحتفاظ. | Media recording stays off until consent and retention exist. | طلب التسجيل يعيد 409. A recording request returns 409. |
| FR-LIVE-009 | P1 | يجب أن يتطلب تعديل الحضور سبباً نصياً وممثلاً. | An attendance correction requires a text reason and an actor. | بلا سبب 422. No reason returns 422. |

### 9.6 الصفوف / Classes

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-CLS-001 | P0 | يجب إنشاء الصف بمادة وفترة وسعة بواسطة مدير النظام. | A class is created with subject, period, and capacity by a system administrator. | دور آخر 403. Any other role returns 403. |
| FR-CLS-002 | P0 | يجب إسناد المعلم ببداية ونهاية. خارج الفترة لا يرى بيانات الطلاب. | A teacher assignment has a start and an end. Outside that window the teacher does not see student data. | بعد النهاية 403. After the end, 403. |
| FR-CLS-003 | P0 | يجب أن تقتصر قائمة الطلاب لدى المعلم على تكليفاته السارية. | A teacher’s student list is limited to current assignments. | طالب صف آخر غير موجود. A student from another class is absent from the response. |
| FR-CLS-004 | P0 | يجب حفظ تاريخ النقل أو الإيقاف لا حذف العضوية مادياً. | A transfer or suspension keeps history and does not physically delete membership. | الحالة السابقة ظاهرة. The previous state remains visible. |
| FR-CLS-005 | P1 | يجب أن تمر الإعلانات بقناة الصف لا برسالة خاصة. | Announcements go through the class channel, not a private message. | لا مستقبل حر. There is no free recipient field. |
| FR-CLS-006 | P0 | تعديل الحضور اليدوي يتطلب سبباً حتى خارج البث. | A manual attendance edit requires a reason even outside live streaming. | بلا سبب 422. No reason returns 422. |
| FR-CLS-007 | P0 | المعلم يضيف طالباً فقط إذا مُنح الإذن على ذلك الصف. | A teacher adds a student only when granted that permission on that class. Otherwise only a system administrator adds. | بلا منح 403. Without the grant, 403. |

### 9.7 التقييم / Assessment and assignments

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-AST-001 | P0 | يجب تصنيف السؤال بمادة ومهارة وصعوبة ولغة. | A question must be classified by subject, skill, difficulty, and language. | ناقص التصنيف لا يدخل اختباراً منشوراً. An unclassified question cannot enter a published assessment. |
| FR-AST-002 | P0 | P0 يدعم اختياراً متعدداً وصح/خطأ ومقالياً قصيراً ورقمياً. باقي الأنواع تُرفض إلا الملف كمرفق واجب. | P0 supports multiple choice, true/false, short essay, and numeric. Other types are rejected except a file as an assignment attachment. | نوع معطل لا يُحفظ في اختبار P0. A disabled type is not stored in a P0 assessment. |
| FR-AST-003 | P0 | يجب تحديد الزمن والمحاولات ودرجة النجاح وسياسة الإظهار قبل النشر. | Time, attempts, pass mark, and result policy must be set before the student can start. | القيم ظاهرة عند البدء. The values are visible at start. |
| FR-AST-004 | P1 | يجب تثبيت ترتيب الأسئلة العشوائي داخل المحاولة. | When shuffle is on, order stays fixed for the life of the attempt. | تحديث الصفحة لا يغيّر الترتيب. A refresh does not change the order. |
| FR-AST-005 | P0 | يجب الحفظ التلقائي خلال 30 ثانية عند وجود تغيير، مع حالة محفوظ أو جارٍ أو فشل. | Autosave must occur within 30 seconds of a change, with a saved, saving, or failed state. | قطع الشبكة بعد «محفوظ» يُبقي الإجابات. A drop after “Saved” keeps the answers. |
| FR-AST-006 | P0 | التصحيح الآلي للمغلق. المقالي يدوي. مسودة AI لا تُنشر وحدها. | Closed items can be auto-graded. Essays are manual. An AI draft is never published alone. | الطالب لا يرى مسودة AI. The student does not see an AI draft. |
| FR-AST-007 | P0 | يجب حفظ كل محاولة مع إصدار الاختبار والدرجة. | Every attempt stores the assessment version and the score. | إعادة النشر لا تغيّر محاولة قديمة. Republishing does not change an old attempt. |
| FR-AST-008 | P0 | يجب إظهار موعد الواجب وسياسة التأخير وإعادة التسليم قبل البدء. | Due date, lateness policy, and resubmission rules must be visible before start. | المتأخر يُوسم حسب السياسة. A late submission is labeled according to the policy. |
| FR-AST-009 | P1 | حد المرفق 25 ميغابايت وأنواع معلنة. | The default attachment limit is 25 MB and allowed types are declared. | نوع مرفوض لا يُخزَّن. A rejected type is not stored. |
| FR-AST-010 | P1 | يجب توفير تحليل السؤال والمهارة والصف ضمن النطاق. | Question, skill, and class analysis must be available inside scope. | الدعم والمالي لا يستقبلانه. Support and finance do not receive it. |

### 9.8 الاشتراك / Billing and entitlement

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-BIL-001 | P1 | في المرحلة الأولى سعر الكورس مبلغ واحد بالليرة السورية ويغطي الكورس المنشور كاملاً. | In phase 1 the course price is one amount in Syrian pounds and covers the entire published course. | سعر يغطي درساً واحداً فقط لا يُنشر. A price that covers only one lesson is not published. |
| FR-BIL-016 | P1 | أي مبلغ بعملة غير SYP يُحوَّل إلى الليرة بسعر مالي ساري: عدد الليرات لكل وحدة واحدة. العملية تحفظ السعر المطبق. | Any amount not in SYP converts into pounds at an active finance rate: pounds per one unit. The payment stores the applied rate. | لا رقم تحويل ثابت داخل الكود. تغيير السعر لاحقاً لا يبدل عملية محفوظة. There is no fixed conversion number in code. A later rate change does not alter a stored payment. |
| FR-BIL-017 | P1 | تأكيد الدفع ينشئ Entitlement لكل دروس ذلك الكورس والتحاقاً بذلك الكورس فقط. | Payment confirmation creates an entitlement to every lesson of that course and an enrollment in that course only. | كورس آخر يبقى مغلقاً. Another course stays locked. |
| FR-BIL-002 | P1 | يجب أن يسمح النموذج بمالك يغطي أكثر من طالب لاحقاً دون واجهة عائلية في P1. | The data model must allow one owner to cover more than one student later, without a family UI in P1. | الجدول موجود والواجهة مخفية. The table exists and the UI stays hidden. |
| FR-BIL-003 | P1 | يجب إنشاء Entitlement المدفوع فقط بعد تأكيد خادمي. في مسار التحويل هذا التأكيد هو اعتماد المالي لا عودة الصفحة. | A paid entitlement is created only after server confirmation. On the transfer path that confirmation is finance approval, not the page return. | إرسال المرجع بلا تأكيد لا يفتح المحتوى. Submitting the reference without confirmation does not open content. |
| FR-BIL-004 | P1 | يجب إظهار التجديد والإلغاء وتغيير الخطة كحالات. | Renewal, cancellation, and plan change must be explicit states. | كل حالة ظاهرة لصاحب الاشتراك. Each state is visible to the subscription owner. |
| FR-BIL-005 | P1 | فشل الدفع يُشعر المالك ولا يمنح وصولاً جديداً. | A failed payment notifies the owner and grants no new access. | لا Entitlement جديد. No new entitlement is created. |
| FR-BIL-006 | P1 | يجب إصدار فاتورة بلا بيانات بطاقة. | An invoice must be issued without card data. | لا PAN في المخطط. No PAN in the schema. |
| FR-BIL-007 | P1 | المالي يدير الكوبون والاسترداد. ولي الأمر يقدم طلباً فقط. | Finance manages coupons and refunds. A parent only submits a request. | دور آخر يُرفض. Any other role is rejected. |
| FR-BIL-008 | P0 | يجب أن يكون مصدر Entitlement أحد: free أو subscription أو trial أو admin_grant. | An entitlement source must be free, subscription, trial, or admin_grant. | المصدر إجباري. The source is required. |
| FR-BIL-009 | P1 | يجب التحقق من توقيع webhook ورفض المكرر. | The webhook signature must be verified and a duplicate idempotency key rejected. | إعادة التسليم لا تضاعف الحق. Redelivery does not double the entitlement. |
| FR-BIL-010 | P0 | يجب أن يمنح مدير النظام Entitlement بسبب وتاريخ انتهاء. | A system administrator may grant an entitlement with a reason and an expiry. | بلا سبب 422. No reason returns 422. |
| FR-BIL-011 | P0 | يجب رفض الدفع الذاتي للقاصر وفق FR-AUTH-030. | Self-checkout for a minor must be rejected under FR-AUTH-030. | 403. |
| FR-BIL-012 | P1 | المالي يضيف حساب قبض: الاسم، المنطقة SY أو EU، العملة، تعليمات التحويل، والحالة. | Finance adds a receiving account: name, region SY or EU, currency, transfer instructions, and status. | حساب بلا منطقة أو بلا عملة لا يُفعَّل. An account without a region or currency cannot be activated. |
| FR-BIL-013 | P1 | الدفع يعرض حساباً فعالاً حسب منطقة الدافع: EU ثم SY، وإن غاب حساب المنطقة يُستخدم أي حساب فعال مع تنبيه. | Checkout shows an active account by payer region: EU then SY. If that region has none, any active account is used and a notice is shown. | لا يُعرض رقم بطاقة. لا يُخزَّن رقم بطاقة. No card number is shown or stored. |
| FR-BIL-014 | P1 | العميل يرسل مرجع التحويل. Entitlement المدفوع يُنشأ فقط بعد تأكيد المالي. | The customer submits a transfer reference. A paid entitlement is created only after finance confirms it. | مجرد إرسال المرجع يبقي الحالة Submitted ولا يفتح الدرس. Submitting the reference leaves the state Submitted and does not open the lesson. |
| FR-BIL-015 | P1 | تأكيد التحويل نفسه مرتين لا ينشئ حقين. | Confirming the same transfer twice does not create two entitlements. | المفتاح هو مرجع التقرير. The report id is the idempotency key. |

### 9.9 التواصل / Communication

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-COM-001 | P0 | يجب تقديم مركز إشعارات لكل حساب. | Every account must have an in-app notification center. | إشعار حساب لا يظهر لآخر. One account’s notice is not shown to another. |
| FR-COM-002 | P1 | البريد قناة إضافية بموافقة. لا قناة أخرى بلا موافقة صريحة. | Email is an extra channel only with consent. No other channel is enabled without explicit consent. | قناة غير موافق عليها لا تُرسل. An unconsented channel is not sent. |
| FR-COM-003 | P0 | كل قالب إلزامي له نص عربي ونص إنجليزي. | Every required template has Arabic and English text. | قالب ناقص لغة يُرفض. A template missing a language is rejected. |
| FR-COM-004 | P0 | رسائل المعلم مقصورة على طلاب تكليف ساري وقناة الصف أو الواجب. | Teacher messages are limited to students in a current assignment and to the class or assignment channel. | خارج النطاق 403. Outside scope returns 403. |
| FR-COM-005 | P0 | لا رسائل خاصة مفتوحة بين الطلاب، ولا للقاصر خارج FR-FAM-008. | There is no open private messaging between students, and none for a minor outside FR-FAM-008. | لا محادثة حرة. The UI does not create a free conversation. |
| FR-COM-006 | P1 | التذكرة لها تصنيف وحالة ورقم ومسند. الحالات: Open وPending وWaiting وResolved وClosed. | A ticket has a category, state, number, and assignee. States are Open, Pending, Waiting, Resolved, and Closed. | انتقال غير معروف يُرفض. An unknown transition is rejected. |
| FR-COM-007 | P0 | يجب تسجيل الإرسال والفشل وإعادة المحاولة. | Send, failure, and retry must be logged. | فشل البريد لا يحذف الإشعار الداخلي. An email failure does not delete the in-app notice. |

### 9.10 الذكاء الاصطناعي / AI

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-AI-001 | P2 | يجب ربط المحادثة بدرس أو مهارة عند فتحها من المشغل. | A conversation opened from the player must be tied to a lesson or a skill. | الشاشة الحرة ما زالت بصلاحية الطالب وحده. A free-screen request still uses only that student’s permission. |
| FR-AI-002 | P2 | في تقييم مفتوح يبدأ المساعد بتلميح لا بالحل، إلا بعد نشر المعلم للحل. | Inside an open assessment the assistant starts with a hint, not the solution, unless the teacher has published the solution. | أول رد بلا حل نهائي. The first reply does not contain the final solution. |
| FR-AI-003 | P2 | يجب إسناد الشرح إلى مقاطع محتوى معتمد تُعرض كمراجع. | An explanation must cite approved content passages shown as references. | بلا مقطع لا يُعرض كحقيقة مؤكدة. Without a passage it is not shown as a confirmed fact. |
| FR-AI-004 | P2 | يجب إظهار عدم اليقين ومنع اختراع مصدر أو درجة. | Uncertainty must be shown, and invented sources or grades are forbidden. | لا درجة رسمية من المساعد. The assistant does not return an official grade. |
| FR-AI-005 | P2 | `under13` يوقف المساعد حتى تُغلق القرارات. `minor` يبقى السياق داخل الدرس. | `under13` keeps the assistant off until the decisions close. `minor` keeps context inside the lesson. | الحالة الموقوفة تعيد 403. A stopped state returns 403. |
| FR-AI-006 | P2 | يجب توفير إبلاغ بالأسباب: غير صحيح، غير مناسب، لم يساعدني. | A report must offer: incorrect, inappropriate, or not helpful. | البلاغ يدخل طابور المراجعة. The report enters the review queue. |
| FR-AI-007 | P2 | مؤشرات المعلم مجمعة، ومحادثة الطالب لا تُعرض بلا تفويض مدقق. | Teacher indicators are aggregated. A student’s conversation is not shown without an audited authorization. | بلا تفويض 403. No authorization returns 403. |
| FR-AI-008 | P2 | يجب تقليل الحمولة وتسجيل التكلفة بلا أسرار. | The payload must be minimized and the cost logged without secrets. | السجل معرفات لا كلمات مرور. The log has identifiers, not passwords. |
| FR-AI-009 | P2 | يجب ألا يغيّر المساعد درجة أو رسوباً أو عقوبة. | The assistant must not change a grade, a fail state, or a sanction. | لا نقطة كتابة لديه. It has no write endpoint for that. |
| FR-AI-010 | P2 | التعطيل يتبع DEC-AI-001. | Disablement follows DEC-AI-001. | بعد التعطيل FR-AI-001 يعيد 403. After disablement FR-AI-001 returns 403. |

### 9.11 الإدارة / Administration

| ID | P | العربية | English | القبول / Acceptance |
|---|---|---|---|---|
| FR-ADM-001 | P0 | مدير النظام يدير الدعوات والحالات ولا يبدل الدور بعد التفعيل. | The system administrator manages invites and status and does not switch a role after activation. | FR-AUTH-031. |
| FR-ADM-002 | P0 | إدارة المواد والمسارات والدورات تتبع مصفوفة الصلاحيات. | Subjects, paths, and courses are managed according to the permission matrix. | مدير المحتوى لا يفتح الإيراد. A content manager does not open revenue. |
| FR-ADM-003 | P0 | يجب إدارة ملف المعلم وتخصصه وتكليفه بتواريخ. | A teacher profile, specialty, and dated assignment must be manageable. | تكليف بلا نهاية يبقى سارياً حتى يُغلق. An assignment without an end stays current until closed. |
| FR-ADM-004 | P1 | طابور المراجعة يقتصر على مواد المشرف. | The review queue contains only the supervisor’s subjects. | مادة غير مكلف بها غير موجودة. An unassigned subject is absent. |
| FR-ADM-005 | P1 | المالي يدير الخطط. مدير النظام يمنح ENT-GRANT فقط. | Finance manages plans. The system administrator only issues ENT-GRANT. | المالي لا يفتح التدقيق الأمني الكامل. Finance does not open the full security audit. |
| FR-ADM-006 | P0 | قوالب اللغتين يديرها مدير النظام. | Bilingual templates are managed by the system administrator. | FR-COM-003. |
| FR-ADM-007 | P0 | التدقيق يشمل الهوية والربط والنشر والدرجة والمال والتصدير وAI المراجَع والإعدادات. | Audit covers identity, links, publish, grades, money, export, reviewed AI, and settings. | لكل عملية حدث. Each of these actions has an event. |
| FR-ADM-008 | P1 | التصدير يُسجل بالممثل والنطاق والوقت. | An export records actor, scope, and time. | تصدير بلا سجل يفشل. An export without a log fails the test. |
| FR-ADM-009 | P1 | صحة التكامل تُعرض بلا أسرار: آخر نجاح وآخر فشل والتأخير. | Integration health shows last success, last failure, and delay, without secrets. | لا مفاتيح على الشاشة. No keys on the screen. |
| FR-ADM-010 | P1 | الدعم يقتصر على حقول التذكرة ووسيلة الاتصال والحالة. | Support is limited to ticket fields, contact method, and status. | طلب درجة من API الدعم 403. A grade request on the support API returns 403. |

---

## 10. المتطلبات غير الوظيفية / Non-functional requirements

| ID | المصدر | المتطلب القابل للقياس |
|---|---|---|
| NFR-PERF-001 | NFR-01 | الصفحة العامة الرئيسية تصل إلى LCP أقل من 2.5 ثانية على شبكة 4G مخبرية لمحتوى P0. رقم Core Web Vitals النهائي يُراجع بعد القياس الأول ولا يُترَك بلا عتبة أولية. |
| NFR-PERF-002 | NFR-01 | API القراءة الأساسية للحساب المصادق: الوسيط أقل من 300 مللي ثانية داخل مركز البيانات باستثناء رفع الملفات والبث. |
| NFR-PERF-003 | NFR-14 | مسار الدرس والطالب قابل للاستخدام من عرض 360 بكسل. |
| NFR-REL-001 | NFR-02 | التوافر الشهري المستهدف 99.5% خارج نوافذ الصيانة المعلنة قبل 48 ساعة. |
| NFR-REL-002 | NFR-09 | الحفظ التلقائي يعيد المحاولة مرتين قبل إظهار الفشل. |
| NFR-REL-003 | NFR-12 | RPO المستهدف 24 ساعة وRTO المستهدف 8 ساعات للنسخة الأولى، ويُختبران مرة قبل Pilot. المصدر طلب اعتماد الرقم لا تركه فارغاً؛ هذا خط أساس قابل للتغيير في DEC لاحق. |
| NFR-SEC-001 | NFR-04 | راجع القسم 13. |
| NFR-PRIV-001 | NFR-05 | راجع القسم 14. |
| NFR-A11Y-001 | NFR-06 | WCAG 2.2 AA على مسارات P0. التفصيل في وثيقة الوصولية. |
| NFR-L10N-001 | NFR-07 | العربية RTL والإنجليزية LTR مع تنسيق تاريخ ورقم وعملة حسب اللغة. |
| NFR-MAINT-001 | NFR-10 | كل متطلب FR في هذه الوثيقة يملك اختبار قبول في وثيقة المصفوفة أو يُعلَّم صراحة كمؤجل. |
| NFR-OBS-001 | NFR-11 | سجلات منظمة تحوي معرف طلباً بلا كلمات مرور أو رموز جلسات. |
| NFR-COST-001 | NFR-15 | كل استدعاء AI وكل دقيقة فيديو قابلة للإسناد إلى حساب متعلم في تقرير تكلفة داخلي. |

---

## 11. واجهات خارجية / External interfaces

| ID | الواجهة | الاتجاه | العقد |
|---|---|---|---|
| UI-001 | ويب RTL/LTR | مستخدم | وثائق الشاشات ونظام التصميم |
| API-001 | JSON على HTTPS | عميل إلى خادم | أخطاء بالمعرف لا بالنص فقط: `AUTH_INVALID`، `AUTH_LOCKED`، `AUTH_SUSPENDED`، `AUTH_MFA_REQUIRED`، `FORBIDDEN`، `ENTITLEMENT_REQUIRED`، `VALIDATION`، `CONFLICT`، `GONE` |
| API-002 | جلسة | خادم | رمز يُنقل في قناة آمنة. لا يُوضع الدور الذي يختاره المستخدم في جسم يُوثق به |
| API-003 | webhook دفع | مزود إلى خادم | توقيع، طابع وقت، مفتاح عدم تكرار. المزود غير مسمى |
| API-004 | فيديو | خادم إلى مزود | رابط موقّع قصير العمر. المزود غير مسمى |
| API-005 | بث مباشر | خادم إلى مزود | رمز غرفة قصير العمر. المزود غير مسمى |
| API-006 | بريد تحقق | خادم إلى مزود | قالب ثنائي اللغة. المزود غير مسمى |
| API-007 | نموذج AI | خادم إلى مزود | حمولة مقللة. المزود غير مسمى |

`AUTH_INVALID` يُستخدم لفشل FR-AUTH-011 حتى لا يميّز العميل السبب. `AUTH_SUSPENDED` يُستخدم فقط بعد كلمة مرور صحيحة. `AUTH_LOCKED` يُستخدم عند القفل.  
`AUTH_INVALID` is used for FR-AUTH-011 so the client cannot tell the cause apart. `AUTH_SUSPENDED` is used only after a correct password. `AUTH_LOCKED` is used for lockout.

---

## 12. التكاملات / Integrations

لا يوجد مزود معتمد. كل تكامل يُستبدل خلف العقد في القسم 11. فشل التكامل يُظهر حالة للمستخدم ولا يفتح وصولاً. الأسرار لا تدخل السجلات.  
No vendor is approved. Every integration is replaceable behind the section 11 contracts. Integration failure shows a state to the user and does not open access. Secrets do not enter logs.

---

## 13. الأمان / Security

| ID | المتطلب |
|---|---|
| NFR-SEC-001 | HTTPS إلزامي في Staging وProduction. |
| NFR-SEC-002 | كلمات المرور تجزئة بطيئة مملحة. MFA للإدارة حسب FR-AUTH-017. |
| NFR-SEC-003 | فحص الصلاحية والنطاق في كل أمر قراءة أو كتابة. اختبارات وصول أفقي إلزامية: طالب أ يقرأ تقدم طالب ب، ولي يقرأ ابناً غير مرتبط، معلم يقرأ صفاً غير مكلف، دعم يقرأ درجة، مالي يقرأ محادثة AI. كلها 403. |
| NFR-SEC-004 | تحديد المعدل على الدخول والتحقق والاستعادة وفق FR-AUTH-012 وما يكافئه على الرموز. |
| NFR-SEC-005 | رفع الملفات يفحص النوع والحجم. الرفض الافتراضي للامتدادات التنفيذية. فحص البرمجيات الضارة مطلوب قبل أن يصبح المرفق متاحاً للتنزيل في Production. |
| NFR-SEC-006 | محرر الأكواد خارج P0. عند بنائه لا وصول له إلى شبكة عامة أو ملفات الخادم، مع حد CPU وذاكرة ووقت. |
| NFR-SEC-007 | الاعتماد على OWASP ASVS وTop 10 كإطار مراجعة، مع اختبار اختراق قبل الإطلاق. هذا هدف عملية لا شهادة امتثال. |
| NFR-SEC-008 | رسالة الخطأ العامة لا تكشف وجود حساب في بوابة أخرى. |
| NFR-SEC-009 | رموز الدعوة والتحقق والاستعادة عشوائية بطول لا يقل عن 128 بت من مولد آمن، وتُخزَّن مجزأة. |

---

## 14. الخصوصية / Privacy

| ID | المتطلب |
|---|---|
| NFR-PRIV-001 | جمع الحد الأدنى: لا حقول هواية أو عنوان سكني في P0. تاريخ الميلاد أو شريحة العمر مطلوبة لحماية القاصر فقط. |
| NFR-PRIV-002 | موافقة الشروط إصدارها محفوظ. موافقة التسويق منفصلة وغير مفترضة. |
| NFR-PRIV-003 | إعداد القاصر أشد: لا دفع ذاتي، لا رسائل خاصة، لا AI دون 13 حتى تُغلق القرارات، ومشاركة الولي فقط عبر رابط active. |
| NFR-PRIV-004 | طلب الوصول والتصحيح والحذف متاح. الفواتير تبقى إذا وجب الاحتفاظ، ويُعلَّم ذلك في الاستجابة. |
| NFR-PRIV-005 | لا تدريب نموذج عام على بيانات الطالب قبل أساس قانوني معتمد. الافتراضي عدم الإرسال لهذا الغرض. |
| NFR-PRIV-006 | لا ادعاء امتثال لقانون سوري أو لـ GDPR. السوق سوريا مع مستخدمين في أوروبا، والنص القانوني يبقى مسودة حتى مراجعة مختصة. |
| NFR-PRIV-007 | تسجيل الحصص متوقف افتراضياً. |

---

## 15. الأداء / Performance

NFR-PERF-001 حتى NFR-PERF-003. مشغل الفيديو يُقاس عند اختيار المزود ولا تُخترع عتبة بتّRate هنا. الاختبار المتزامن الأدنى قبل Pilot: 200 جلسة قراءة متزامنة على الكتالوج مع نسبة خطأ أقل من 1%.  
NFR-PERF-001 through NFR-PERF-003. The video player is measured when a vendor is chosen; no bitrate is invented here. Minimum concurrency test before pilot: 200 concurrent catalog reads with an error rate under 1%.

---

## 16. التوافر والاعتمادية / Availability and reliability

NFR-REL-001 حتى NFR-REL-003. الصيانة المعلنة تظهر في SCR-PUB-015 المكافئ لصفحة الحالة أو لافتة، ولا تُحتسب ضمن 99.5% إذا أُعلنت قبل 48 ساعة. النسخ الاحتياطي مشفّر. اختبار الاستعادة ينجح مرة قبل Pilot.  
NFR-REL-001 through NFR-REL-003. Announced maintenance is shown on a status surface and is excluded from 99.5% when announced 48 hours ahead. Backups are encrypted. One restore test must succeed before the pilot.

---

## 17. الوصولية / Accessibility

NFR-A11Y-001. التفاصيل والقوائم في وثيقة الوصولية. كل نموذج دخول يربط الخطأ بالحقل، ولكل أيقونة زر اسم، ولون الحالة ليس الوسيلة الوحيدة.  
NFR-A11Y-001. Detail is in the accessibility document. Every login form ties the error to the field, every icon button has a name, and status color is not the only signal.

---

## 18. التوطين / Localization

| ID | المتطلب |
|---|---|
| NFR-L10N-001 | كل سلسلة ظاهرة من مفاتيح. لا نص عربي أو إنجليزي مدفون في مكوّن إلا اسم العلامة NEXORA / نيكسورا. |
| NFR-L10N-002 | تبديل اللغة يبقي المستخدم في نفس المسار ونفس المورد. |
| NFR-L10N-003 | الأرقام في الواجهة الإنجليزية 0-9. في العربية تُقبل الأرقام العربية المشرقية للعرض إذا اختارها المستخدم، والإدخال يقبل الشكلين. |
| NFR-L10N-004 | التاريخ يُعرض بصيغة اللغة والمنطقة، ويُخزَّن UTC. |
| NFR-L10N-005 | المبلغ المستحق يُعرض بالليرة السورية `SYP`. العملة الأخرى تظهر فقط كأصل قبل التحويل مع السعر الذي أدخله المالي. المواصفة لا تثبت رقم التحويل. |
| NFR-L10N-006 | النص المختلط يحترم اتجاه كل مقطع عبر عزل Unicode عند الحاجة. |

---

## 19. معالجة الأخطاء / Error handling

| الحالة | HTTP | الرمز | ما يراه المستخدم |
|---|---|---|---|
| بيانات ناقصة | 400 | VALIDATION | الحقل وسبب الإصلاح |
| دخول فاشل عام | 401 | AUTH_INVALID | رسالة واحدة |
| قفل | 429 | AUTH_LOCKED | الانتظار دون تأكيد وجود الحساب |
| موقوف بعد كلمة صحيحة | 403 | AUTH_SUSPENDED | السبب الظاهر |
| MFA مطلوب | 401 | AUTH_MFA_REQUIRED | شاشة العامل |
| دور أو نطاق خاطئ | 403 | FORBIDDEN | لا بيانات |
| لا وصول للمحتوى | 403 | ENTITLEMENT_REQUIRED | ماذا ينقص: اشتراك أو تسجيل أو منحة |
| تعارض تفرد | 409 | CONFLICT | البريد مستخدم داخل هذا الدور |
| دعوة منتهية | 410 | GONE | طلب دعوة جديدة |
| غير موجود داخل النطاق | 404 | NOT_FOUND | لا فرق بين غير الموجود وخارج النطاق حتى لا يُعدَّد |
| فشل تكامل | 503 | DEPENDENCY | إعادة المحاولة لاحقاً |

---

## 20. متطلبات البيانات / Data requirements

الكيانات الملزمة تشمل أيضاً `receiving_accounts` و`payment_reports` حسب DATA-009 وDATA-010. باقي الكيانات: users مع role_id، user_profiles، student_profiles، parent_student_links، teacher_profiles، roles، permissions، role_permissions، invitations، sessions، subjects، learning_stages، skills، learning_paths، learning_path_courses، courses، course_translations، course_modules، lessons، lesson_resources، lesson_skills، content_reviews، classes، class_members، teacher_assignments، enrollments، lesson_progress، learning_events، live_sessions، session_attendance، question_banks، questions، question_options، assessments، assessment_items، assessment_attempts، answers، assignments، submissions، grading_rubrics، feedback، subscription_plans، plan_entitlements، subscriptions، entitlements، payment_transactions، invoices، coupons، notifications، message_threads، messages، support_tickets، ai_conversations، ai_messages، certificates، achievements، audit_logs، consents، localization_strings، feature_flags.  
These entities are binding, including the additions DATA-001 through DATA-008.

قيود: UUID، created_at وupdated_at، لا بطاقة، Enrollment لا يُشتق تلقائياً من Payment، Entitlement له source وexpiry.  
Constraints: UUID, created_at and updated_at, no card data, enrollment is not implied by payment, entitlement has source and expiry.

---

## 21. التدقيق / Audit and logging

FR-AUTH-026 وFR-ADM-007. السجل يحوي: الوقت UTC، الممثل، الدور، الإجراء، معرف المورد، النتيجة، معرف الطلب. لا يحوي كلمة مرور ولا رمز جلسة ولا PAN ولا نص MFA ولا تعليمات حساب القبض الكاملة في سجل الدعم. الاحتفاظ بالسجل الأمني لا يُقصَّر عن 12 شهراً في خط الأساس، ويُراجع قانونياً لأن الإطلاق في سوريا وفيه مستخدمون في أوروبا.  
FR-AUTH-026 and FR-ADM-007. The log contains UTC time, actor, role, action, resource id, result, and request id. It does not contain a password, session token, PAN, or MFA secret. Security-log retention is not shorter than 12 months in the baseline and is reviewed with DEC-MKT-001.

---

## 22. النسخ والاستعادة / Backup and recovery

NFR-REL-003. النسخ مشفرة. اختبار الاستعادة قبل Pilot يعيد قاعدة البيانات إلى نقطة داخل RPO ويوثق المدة الفعلية مقابل RTO. ملفات الوسائط تتبع سياسة المزود عند اختياره ولا تُترك بلا مالك.  
NFR-REL-003. Backups are encrypted. The pre-pilot restore test returns the database to a point inside the RPO and records the actual duration against the RTO. Media files follow the chosen vendor’s policy and are not left without an owner.

---

## 23. متطلبات الاختبار / Testing requirements

| النوع | ماذا يثبت |
|---|---|
| وحدة | BR-019، تفرد البريد، انتقال حالات المحتوى، عدم إتقان من الفيديو وحده |
| تكامل | 403 الأفقي، webhook مكرر، استعادة مربوطة بالبوابة |
| API | جدول الأخطاء في القسم 19 |
| نهاية إلى نهاية | JRN-AUTH-001 حتى JRN-AUTH-003 وJRN-STU-002 وJRN-PAR-001 |
| أمن | NFR-SEC-003 واختبار اختراق قبل الإطلاق |
| وصولية | مسارات P0 وفق WCAG 2.2 AA |
| أداء | NFR-PERF-002 و200 قراءة متزامنة |
| توطين | RTL وLTR على الدخول والمشغل والنماذج |
| AI | عند التفعيل: لا حل مبكر، إبلاغ، توقف دون 13 |
| استعادة | NFR-REL-003 |

---

## 24. معايير القبول النظامية / System acceptance criteria

يُقبل P0 عندما تنجح اختبارات FR ذات الأولوية P0 في وثيقة المصفوفة، وتنجح حالات 403 الخمسة في NFR-SEC-003، وينجح الدخول من البوابات الأربع، ويفشل تبديل البوابة بالجلسة نفسها، وتكتمل معايير MVP في وثيقة المنتج.  
P0 is accepted when the P0 FR tests in the matrix pass, the five 403 cases in NFR-SEC-003 pass, all four portals log in, a session cannot switch portals, and the PRD MVP criteria are met.

---

## 25. مصفوفة تتبع مختصرة / Compact traceability

التفصيل في وثيقة القبول. كل FR في القسم 9 يرتبط بميزة FEAT في وثيقة المنتج وبصلاحية PERM في سجل القرارات.  
Detail is in the acceptance document. Every FR in section 9 maps to a FEAT in the PRD and a PERM in the decision register.

| مجموعة FR | الميزة | الصلاحيات |
|---|---|---|
| FR-AUTH-* | FEAT-AUTH-01، FEAT-AUTH-02 | PERM-AUTH-* |
| FR-FAM-* | FEAT-FAM-01 | PERM-FAM-* |
| FR-CMS-* | FEAT-CAT-01 | PERM-CMS-* |
| FR-LRN-* | FEAT-LRN-01 | PERM-LRN-* |
| FR-LIVE-* | FEAT-LIVE-01 | PERM-LIVE-* |
| FR-CLS-* | FEAT-TEA المضمن في الرحلات | PERM-CLS-* |
| FR-AST-* | FEAT-AST-01 | PERM-AST-* |
| FR-BIL-* | FEAT-BIL-01 | PERM-BIL-* |
| FR-COM-* | FEAT-COM-01 | PERM-COM-* |
| FR-AI-* | FEAT-AI-01 | PERM-AI-* |
| FR-ADM-* | FEAT-ADM-01 | PERM-AUD-001، PERM-FLG-001، PERM-INT-001 |

المتطلب المصدر FR-IAM-04 وUC-006 لا يظهران كالتزام بناء. ظهورهما في اختبار كسلوك مطلوب يُعد فشلاً في الالتزام بـ DEC-IAM-001.  
Source items FR-IAM-04 and UC-006 are not build obligations. A test that requires that behavior fails DEC-IAM-001.
