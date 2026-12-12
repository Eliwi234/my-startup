# NEXORA — معايير القبول ومصفوفة الاختبار
# NEXORA — Acceptance Criteria and Test Matrix

المعرف: DOC-QA. الإصدار 1.0.  
ID: DOC-QA. Version 1.0.

السلسلة: هدف → ميزة → متطلب → رحلة → شاشة → مكوّن → اختبار.  
Chain: objective → feature → requirement → journey → screen → component → test.

نجاح P0 يعني نجاح كل صف P0 أدناه، زائد معايير MVP في DOC-PRD، زائد حالات NFR-SEC-003.  
P0 success means every P0 row below passes, plus the MVP criteria in DOC-PRD, plus the NFR-SEC-003 cases.

---

## 1. قبول الوحدات / Module acceptance

### الهوية / Identity

| النوع | المعيار |
|---|---|
| وظيفي | البوابات الأربع تصدر جلسة بدور واحد. التسجيل العام لا ينشئ معلماً أو إدارة. MFA قبل جلسة الإدارة. |
| واجهة | SCR-AUTH-001 تعرض أربع بطاقات بلا قائمة أدوار إدارية فرعية وبلا مبدّل. |
| استجابة | النموذج كامل على 360 بلا قص زر الدخول. |
| وصولية | TC-A11Y-001 و002. |
| توطين | رسالة AUTH_INVALID بالعربية والإنجليزية نصاً واحداً لكل الأسباب الثلاثة. |
| أمن | جسم 403 فارغ من الموارد. كلمة المرور غير موجودة في السجل. |

### الأسرة / Family

وظيفي: لا قراءة ابن بلا رابط active. واجهة: لا دليل بكل الطلاب. استجابة: بطاقات على 360. وصولية: خطأ الربط في alert. توطين: شرح الحساب المنفصل باللغتين. أمن: ربط دورين متشابهين 422.

### التعلم / Learning

وظيفي: الموضع يعود على جهاز آخر. الفيديو لا يصنع إتقاناً. واجهة: حالة الحفظ نصية. استجابة: ألسنة المشغل على الهاتف. وصولية: TC-A11Y-003. توطين: الوقت بمنطقة المستخدم. أمن: طالب لا يقرأ موضع طالب آخر.

### التقييم / Assessment

وظيفي: آخر حفظ يبقى بعد الانقطاع. الدرجة المنشورة لا تُمسح. واجهة: سياسة التأخير قبل الرفع. استجابة: الرفع بلا تمرير أفقي. وصولية: المؤقت لا يزعج كل ثانية. توطين: الأرقام تُطبّع. أمن: معلم خارج التكليف 403.

### الحصص / Live — P1

وظيفي: بلا رمز بلا أهلية، والتسجيل off. واجهة: الإلغاء ظاهر. استجابة: الردهة عمود على الهاتف. وصولية: زر الانضمام باسم. توطين: المنطقة الزمنية ظاهرة. أمن: دردشة القاصر بلا رابط ولي مغلقة.

### الفوترة / Billing — P1

وظيفي: إرسال المرجع لا يمنح Entitlement. التأكيد يفتح الكورس كاملاً فقط. واجهة: Submitted ليست نجاحاً، والمبلغ بالليرة. استجابة: الملخص فوق الحالة على الهاتف. وصولية: السعر نص لا صورة. توطين: `SYP` مع سعر التحويل إن وُجدت عملة أصل. أمن: لا PAN. القاصر 403.

### الذكاء الاصطناعي / AI — P2

وظيفي: أول رد في اختبار مفتوح تلميح. واجهة: إبلاغ على كل رد. استجابة: لوحة لا تغطي الفيديو بالكامل على سطح المكتب. وصولية: الحقل له تسمية. توطين: الرد بلغة الواجهة مع عزل المصطلح الإنجليزي. أمن: under13 متوقف، ولا كتابة درجة.

### الإدارة / Admin

وظيفي: الدعوة تقفل الدور. تغيير الدور بعد التفعيل 409. واجهة: المصفوفة نعم/لا نصية. استجابة: بطاقات تحت 768. وصولية: TC-A11Y-006. توطين: القوالب تُرفض إن نقصت لغة. أمن: الدعم بلا درجات، والمالي بلا محادثات AI.

---

## 2. مصفوفة التتبع / Trace matrix

| اختبار | الهدف | الميزة | المتطلب | الرحلة | الشاشة | المكوّن |
|---|---|---|---|---|---|---|
| TC-AUTH-001 | OBJ-08 | FEAT-AUTH-02 | FR-AUTH-003 | JRN-AUTH-003 | لا نموذج عام | button |
| TC-AUTH-002 | OBJ-08 | FEAT-AUTH-02 | FR-AUTH-005 | JRN-STU-001 | SCR-AUTH-002 | text-field |
| TC-AUTH-003 | OBJ-08 | FEAT-AUTH-02 | FR-AUTH-005 | JRN-STU-001 | SCR-AUTH-002 | alert |
| TC-AUTH-004 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-009 | JRN-AUTH-002 | SCR-AUTH-001 | portal-card |
| TC-AUTH-005 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-011 | JRN-AUTH-002 | SCR-AUTH-001 | alert |
| TC-AUTH-006 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-010 | JRN-AUTH-003 | SCR-AUTH-001 | — |
| TC-AUTH-007 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-012 | JRN-AUTH-002 | SCR-AUTH-001 | alert |
| TC-AUTH-008 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-013 | JRN-AUTH-002 | SCR-AUTH-009 | alert |
| TC-AUTH-009 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-017 | JRN-AUTH-003 | SCR-AUTH-007 | text-field |
| TC-AUTH-010 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-020 | JRN-AUTH-001 | SCR-AUTH-012 | — |
| TC-AUTH-011 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-019 | JRN-AUTH-001 | كل البوابات | sidebar |
| TC-AUTH-012 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-016 | JRN-AUTH-002 | SCR-AUTH-006 | password-field |
| TC-AUTH-013 | OBJ-08 | FEAT-AUTH-02 | FR-AUTH-018 | JRN-AUTH-003 | SCR-AUTH-010 | badge |
| TC-AUTH-014 | OBJ-08 | FEAT-AUTH-02 | FR-AUTH-031 | JRN-ADM-001 | SCR-ADM-003 | alert |
| TC-AUTH-015 | OBJ-08 | FEAT-BIL-01 | FR-AUTH-030 | JRN-BIL-001 | SCR-STU-024 | alert |
| TC-AGE-001 | OBJ-01 | FEAT-AUTH-02 | FR-AUTH-029 | JRN-STU-001 | SCR-AUTH-002 | text-field |
| TC-AGE-002 | OBJ-06 | FEAT-FAM-01 | FR-FAM-009 | JRN-PAR-001 | SCR-PAR-017 | text-field |
| TC-PAY-001 | OBJ-07 | FEAT-BIL-01 | FR-BIL-014 | JRN-BIL-001 | SCR-PAR-010 | alert |
| TC-PAY-002 | OBJ-07 | FEAT-BIL-01 | FR-BIL-013 | JRN-BIL-001 | SCR-ADM-025 | text-field |
| TC-CUR-001 | OBJ-07 | FEAT-BIL-01 | FR-BIL-016 | JRN-BIL-001 | SCR-PAR-010 | entitlement-summary |
| TC-PLAN-001 | OBJ-07 | FEAT-BIL-01 | FR-BIL-017 | JRN-BIL-001 | SCR-STU-003 | alert |
| TC-AUTH-016 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-007 | JRN-STU-001 | SCR-AUTH-004 | text-field |
| TC-AUTH-017 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-021 | JRN-AUTH-001 | SCR-AUTH-001 | — |
| TC-AUTH-018 | OBJ-08 | FEAT-AUTH-01 | FR-AUTH-027 | JRN-AUTH-002 | SCR-AUTH-011 | — |
| TC-FAM-001 | OBJ-06 | FEAT-FAM-01 | FR-FAM-004 | JRN-PAR-001 | SCR-PAR-003 | — |
| TC-FAM-002 | OBJ-06 | FEAT-FAM-01 | FR-FAM-002 | JRN-PAR-001 | SCR-PAR-002 | text-field |
| TC-FAM-003 | OBJ-06 | FEAT-FAM-01 | FR-FAM-007 | JRN-PAR-001 | SCR-PAR-001 | button |
| TC-FAM-004 | OBJ-06 | FEAT-FAM-01 | FR-FAM-008 | JRN-LIVE-001 | SCR-STU-007 | alert |
| TC-CMS-001 | OBJ-03 | FEAT-CAT-01 | FR-CMS-008 | JRN-TEA-001 | SCR-PUB-005 | badge |
| TC-CMS-002 | OBJ-03 | FEAT-CAT-01 | FR-CMS-009 | JRN-TEA-001 | SCR-TEA-003 | button |
| TC-LRN-001 | OBJ-01 | FEAT-LRN-01 | FR-LRN-002 | JRN-STU-002 | SCR-STU-005 | player-chrome |
| TC-LRN-002 | OBJ-04 | FEAT-LRN-01 | FR-LRN-005 | JRN-LRN-002 | SCR-STU-014 | progress |
| TC-LRN-003 | OBJ-03 | FEAT-LRN-01 | FR-LRN-001 | JRN-LRN-001 | SCR-STU-022 | alert |
| TC-AST-001 | OBJ-03 | FEAT-AST-01 | FR-AST-005 | JRN-AST-001 | SCR-STU-011 | alert |
| TC-AST-002 | OBJ-05 | FEAT-AST-01 | FR-AST-006 | JRN-AST-001 | SCR-TEA-009 | button |
| TC-AST-003 | OBJ-05 | FEAT-AST-01 | BR-007 | JRN-GRD-001 | SCR-STU-013 | table |
| TC-LIVE-001 | OBJ-05 | FEAT-LIVE-01 | FR-LIVE-004 | JRN-LIVE-001 | SCR-STU-007 | button |
| TC-LIVE-002 | OBJ-08 | FEAT-LIVE-01 | FR-LIVE-008 | JRN-TEA-002 | SCR-TEA-012 | alert |
| TC-BIL-001 | OBJ-07 | FEAT-BIL-01 | FR-BIL-003 | JRN-BIL-001 | SCR-PAR-011 | alert |
| TC-BIL-002 | OBJ-07 | FEAT-BIL-01 | FR-BIL-009 | JRN-BIL-001 | SCR-PAR-011 | entitlement-summary |
| TC-BIL-003 | OBJ-07 | FEAT-BIL-01 | FR-BIL-008 | JRN-BIL-001 | SCR-ADM-024 | text-field |
| TC-AI-001 | OBJ-04 | FEAT-AI-01 | FR-AI-002 | JRN-AI-001 | SCR-STU-018 | assistant-panel |
| TC-AI-002 | OBJ-08 | FEAT-AI-01 | FR-AI-005 | JRN-AI-001 | SCR-STU-018 | empty-state |
| TC-AI-003 | OBJ-08 | FEAT-AI-01 | FR-AI-009 | JRN-AI-001 | SCR-TEA-009 | — |
| TC-ADM-001 | OBJ-08 | FEAT-ADM-01 | FR-ADM-010 | JRN-ADM-001 | SCR-ADM-018 | — |
| TC-ADM-002 | OBJ-08 | FEAT-ADM-01 | FR-AUTH-026 | JRN-ADM-001 | SCR-ADM-019 | table |
| TC-SEC-001 | OBJ-08 | FEAT-AUTH-01 | NFR-SEC-003 | JRN-AUTH-001 | API | — |
| TC-L10N-001 | OBJ-01 | FEAT-AUTH-01 | NFR-L10N-002 | JRN-AUTH-001 | SCR-AUTH-001 | — |
| TC-A11Y-001 | OBJ-01 | FEAT-AUTH-01 | NFR-A11Y-001 | JRN-AUTH-001 | SCR-AUTH-001 | portal-card |

### ماذا يثبت كل اختبار حرج / What each critical test proves

| اختبار | خطوات القبول المختصرة |
|---|---|
| TC-AUTH-001 | POST تسجيل عام بدور TEA يعيد 403 ولا يُنشئ users. |
| TC-AUTH-003 | نفس البريد على STU وPAR ينجح بكلمتين مختلفتين. |
| TC-AUTH-004 | كلمة ولي الأمر على بوابة الطالب تعيد AUTH_INVALID المطابقة لحساب غير موجود. |
| TC-AUTH-006 | جسم يطلب role=ADM لحساب SUP لا يصدر جلسة ADM. |
| TC-AUTH-009 | جلسة إدارة بلا TOTP لا تستدعي API المستخدمين. |
| TC-AUTH-010 | GET `/staff/users` بجلسة طالب يعيد 403 وجسماً بلا مصفوفة مستخدمين. |
| TC-AUTH-011 | DOM البوابات لا يحتوي عنصراً باسم تبديل الدور. |
| TC-AUTH-012 | رابط استعادة بوابة الطالب لا يغير كلمة PAR لنفس البريد. |
| TC-AUTH-015 | checkout بجلسة minor يعيد 403. |
| TC-AGE-001 | تاريخ ميلاد يعطي 4 سنوات أو 41 سنة يعيد 422 ولا ينشئ طالباً. عمر 13–40 يمر من التسجيل العام. |
| TC-AGE-002 | ولي الأمر ينشئ طالباً عمره 8 سنوات بحساب منفصل ورابط active. التسجيل العام لعمر 8 يعيد 403. |
| TC-PAY-001 | إرسال مرجع التحويل يبقي Submitted ولا يفتح الدرس. تأكيد المالي ينشئ Entitlement واحداً. |
| TC-PAY-002 | حساب منطقة EU يُعرض لدافع EU، وحساب SY لدافع SY. |
| TC-CUR-001 | سعر بعملة غير الليرة يُظهر الناتج بالليرة ويثبت سعر التحويل على العملية. تغيير السعر بعدها لا يبدل تلك العملية. |
| TC-PLAN-001 | تأكيد دفع كورس يفتح كل دروسه ويلحق الطالب به، ولا يفتح كورساً ثانياً. |
| TC-FAM-001 | GET تقدم ابن بلا رابط يعيد 403. |
| TC-CMS-001 | درس Draft غير موجود في كتالوج الطالب. |
| TC-LRN-002 | مشاهدة كاملة بلا نشاط لا تضع Mastered. |
| TC-BIL-001 | عودة نجاح المتصفح بلا webhook تبقى Pending. |
| TC-SEC-001 | الحالات الخمس في NFR-SEC-003 كلها 403. |

باقي متطلبات FR في DOC-SRS التي لا صف مستقلاً لها تُغطى بصف المجموعة في القسم 1 حتى يُكتب اختبارها التفصيلي أثناء البناء. لا يُعد ذلك حذفاً. المتطلبات التالية لها صف صريح لأنها مسار الإطلاق أو الأمن: كل FR-AUTH، FR-FAM-002 و004 و007 و008، FR-CMS-008 و009، FR-LRN-001 و002 و005، FR-AST-005 و006، BR-007، FR-BIL-003 و008 و009، FR-AUTH-030.  
Other FR items in DOC-SRS that do not have a separate row are covered by the module row in section 1 until a detailed test is written during the build. That is not a deletion. The requirements with an explicit row are the launch and security path: every FR-AUTH, FR-FAM-002, 004, 007, and 008, FR-CMS-008 and 009, FR-LRN-001, 002, and 005, FR-AST-005 and 006, BR-007, FR-BIL-003, 008, and 009, and FR-AUTH-030.

---

## 3. اليتامى / Orphans

فُحصت المعرفات مقابل DOC-SCR وDOC-IA وDOC-JRN.  
IDs were checked against DOC-SCR, DOC-IA, and DOC-JRN.

| البند | النتيجة |
|---|---|
| FR-IAM-04 وUC-006 | ليسا يتيمين؛ هما Superseded عن قصد |
| شاشة تبديل دور | غير موجودة عن قصد |
| SCR-PUB-001 … SCR-ADM-024 | لكل منها مدخل في الجرد |
| FEAT-AUTH-01 | مغطاة بـ JRN-AUTH-001 وSCR-AUTH-001 |
| FR-LIVE وFR-AI ذات P1/P2 | لها شاشات حتى لا تُبتكر لاحقاً بلا عقد. تفعيلها مؤجل لا تصميمها |
| ملاحظة الدرس | مكوّن داخل SCR-STU-005 لا شاشة مستقلة |
| مدونة المصدر | لم تُنشأ شاشة لأن المصدر ذكرها في قائمة الصفحات ولم يضع لها متطلب FR. أُجّلت كـ OUT ضمن التوسع التسويقي حتى لا تُخترع متطلبات. سُجّلت هنا حتى لا تُعد محذوفة بصمت |

لا متطلب P0 بلا شاشة أو بلا اختبار مجموعة.  
No P0 requirement lacks a screen or a module-level test.

---

## 4. تعريف الإنجاز للاختبار / Test definition of done

الحالة تقبل إذا طابق السلوك المعرف، بالعربية والإنجليزية، على 360 و1024، بلوحة المفاتيح، ومع رفض الخادم للحالة السلبية. لقطة شاشة وحدها لا تكفي.  
A case passes when the behavior matches the ID in Arabic and English, at 360 and 1024, by keyboard, and with the server rejecting the negative case. A screenshot alone is not enough.
