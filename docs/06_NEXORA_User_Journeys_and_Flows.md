# NEXORA — رحلات المستخدم والتدفقات
# NEXORA — User Journeys and Flows

المعرف: DOC-JRN. الإصدار 1.0.  
ID: DOC-JRN. Version 1.0.

كل رحلة تذكر المسار الأساسي والبديل والخطأ والفراغ والتحميل والنجاح والمنع. الدخول حسب الدور هو الرحلة المرجعية لباقي الرحلات.  
Each journey states the main path, alternatives, errors, empty, loading, success, and denial. Role-based login is the reference journey for the others.

---

## 1. JRN-AUTH-001 دخول حسب البوابة / Portal login

الدور: أي حساب. الشاشات: SCR-AUTH-001 ثم رئيسية الدور. المتطلبات: FR-AUTH-008 … 015 و017 و019 … 021.  
Role: any account. Screens: SCR-AUTH-001 then the role home. Requirements: FR-AUTH-008 through 015, 017, 019 through 021.

```mermaid
flowchart TD
  openLogin[OpenLogin] --> pickPortal[PickPortal]
  pickPortal --> enterCreds[EnterIdentifierAndPassword]
  enterCreds --> checkPortal[ServerChecksThatPortalOnly]
  checkPortal -->|invalid| genericMsg[ShowAUTH_INVALID]
  checkPortal -->|locked| lockedMsg[ShowAUTH_LOCKED]
  checkPortal -->|suspendedAfterPassword| suspendedMsg[ShowSuspended]
  checkPortal -->|staffPasswordOk| mfa[SCR-AUTH-007 MFA]
  checkPortal -->|studentOrParentOk| issueSession[IssueSingleRoleSession]
  mfa -->|ok| issueSession
  mfa -->|fail| mfaError[MFAErrorStayOnFactor]
  issueSession --> samePortal{DeepLinkInThisPortal}
  samePortal -->|yes| resume[ResumeDeepLink]
  samePortal -->|no| roleHome[RoleHome]
```

الأساسي: المستخدم يختار «طالب» أو «ولي أمر» أو «معلم» أو «إدارة»، يدخل البريد أو الهاتف وكلمة المرور، فيُفتح حساب ذلك الدور فقط.  
Main: the user chooses Student, Parent, Teacher, or Staff, enters email or phone and password, and only that role’s account opens.

بديل: له حسابان بنفس البريد. دخول بوابة الطالب يفتح حساب الطالب حتى لو كلمة ولي الأمر مختلفة. لا يُعرض الحساب الآخر.  
Alternative: two accounts share an email. Student-portal login opens the student account even if the parent password differs. The other account is not shown.

تحميل: الزر يتحول إلى «جارٍ التحقق» ويمنع الإرسال المزدوج.  
Loading: the button becomes “Checking” and blocks a double submit.

نجاح: توجيه إلى SCR-STU-001 أو SCR-PAR-001 أو SCR-TEA-001 أو SCR-ADM-001 حسب الدور المخزّن لا حسب اختيار فرعي.  
Success: route to SCR-STU-001, SCR-PAR-001, SCR-TEA-001, or SCR-ADM-001 according to the stored role, not a sub-choice.

فراغ: لا ينطبق على النموذج. إذا لم يكن للحساب المفعّل محتوى بعد، الفراغ يظهر في رئيسية الدور لا في الدخول.  
Empty: not on the form. If an activated account has no content yet, the empty state is on the role home, not on login.

خطأ: AUTH_INVALID رسالة واحدة: «تعذر الدخول. تحقق من البوابة أو البيانات.» / “Could not sign in. Check the portal or the details.”  
Error: one AUTH_INVALID message.

منع: جلسة طالب تطلب `/staff` فتصل إلى SCR-AUTH-012 بعنوان «هذه البوابة ليست لحسابك» دون قائمة مستخدمين أو أسماء أدوار داخلية.  
Denial: a student session requesting `/staff` reaches SCR-AUTH-012, “This portal is not for your account,” with no user list and no internal role names.

---

## 2. JRN-AUTH-002 فشل الدخول / Login failure

| الحالة | السلوك | الشاشة |
|---|---|---|
| كلمة خاطئة | AUTH_INVALID | SCR-AUTH-001 |
| بوابة خاطئة وكلمة حساب آخر | AUTH_INVALID نفسها | SCR-AUTH-001 |
| 5 إخفاقات | AUTH_LOCKED حتى انتهاء 15 دقيقة | SCR-AUTH-001 |
| كلمة صحيحة وحساب موقوف | سبب الإيقاف | SCR-AUTH-009 |
| حساب غير مفعّل | توجيه للتحقق بلا جلسة تعلم | SCR-AUTH-004 |
| جلسة منتهية أثناء العمل | حفظ المسار وإعادة SCR-AUTH-011 | SCR-AUTH-011 |
| MFA خاطئ | تبقى شاشة العامل وتزيد عداد الإخفاق | SCR-AUTH-007 |

العربية: لا تقول الواجهة «هذا البريد مسجّل كولي أمر». الإنجليزية المكافئة ممنوعة أيضاً: لا “this email is registered as a parent”.  
The interface does not say “this email is registered as a parent” in either language.

---

## 3. JRN-AUTH-003 دعوة ثم MFA / Invite then MFA

الممثل: مدير نظام ينشئ الدعوة، ثم معلم أو موظف يقبلها. الشاشات: SCR-ADM-003 ثم البريد ثم SCR-AUTH-010 ثم SCR-AUTH-008 ثم SCR-AUTH-001.  
Actors: a system administrator creates the invite; a teacher or staff member accepts it. Screens: SCR-ADM-003, email, SCR-AUTH-010, SCR-AUTH-008, then SCR-AUTH-001.

الأساسي: الدعوة تقفل البريد والدور. المدعو يضع كلمة مرور مطابقة لـ FR-AUTH-023. حساب الإدارة يُجبر على تسجيل TOTP قبل أي صفحة Staff. حساب المعلم لا يُجبر على MFA في P0.  
Main: the invite locks email and role. The invitee sets a password that matches FR-AUTH-023. A staff account must enroll TOTP before any staff page. A teacher is not forced into MFA in P0.

بديل: الدعوة منتهية أو مستهلكة. SCR-AUTH-010 تعرض GONE وتطلب دعوة جديدة من الإدارة. لا يوجد زر «اختر دوراً آخر».  
Alternative: the invite is expired or consumed. SCR-AUTH-010 shows GONE and asks for a new invite. There is no “choose another role” button.

خطأ: كلمة ضعيفة تبقى على النموذج مع نص الإصلاح.  
Error: a weak password stays on the form with the repair text.

منع: مستخدم عام يفتح `/register/teacher` فيحصل على SCR-PUB-015 أو 403 بلا نموذج إنشاء.  
Denial: a public user opening `/register/teacher` gets SCR-PUB-015 or 403 with no creation form.

نجاح: حساب بدور الدعوة فقط، وجلسة بعد MFA إذا كان الدور إدارياً.  
Success: an account with only the invited role, and a session after MFA when the role is staff.

---

## 4. JRN-VIS-001 زائر جديد / New visitor

الممثل: PER-VIS. من SCR-PUB-001 إلى كتالوج أو خطة أو تسجيل.  
Actor: PER-VIS. From SCR-PUB-001 to the catalog, a plan, or registration.

الأساسي: يفهم المواد الثلاث ونموذج الاشتراك ويدخل تسجيل طالب أو ولي أمر.  
Main: they understand the three subjects and the subscription model and enter student or parent registration.

بديل: يفتح درساً مجانياً منشوراً فيقرأ وصفه. التشغيل الكامل يتم بعد حساب طالب إذا كان المورد يتطلب دخولاً.  
Alternative: they open a published free lesson and read the description. Full playback happens after a student account when the resource requires sign-in.

فراغ: كتالوج بلا دورات منشورة يعرض «المحتوى يُنشر تباعاً» لا صندوقاً مكسوراً.  
Empty: a catalog with no published courses shows “Content is published over time,” not a broken box.

خطأ: فشل تحميل الكتالوج يعرض إعادة المحاولة.  
Error: a catalog load failure offers a retry.

منع: زر «انضم كمعلم» غير موجود.  
Denial: there is no “join as a teacher” button.

---

## 5. JRN-STU-001 حساب طالب جديد / New student account

الشاشات: SCR-AUTH-002 ثم SCR-AUTH-004 ثم SCR-STU-020 لإكمال المرحلة واللغة والمنطقة ثم SCR-STU-001.  
Screens: SCR-AUTH-002, SCR-AUTH-004, SCR-STU-020 for stage, language, and timezone, then SCR-STU-001.

الأساسي: الاسم، تاريخ الميلاد، الموافقة، التحقق. العمر المكتمل يجب أن يكون من 13 إلى 40 في التسجيل العام. من 18 إلى 40 حساب بالغ. من 13 إلى 17 قاصر يدفع عنه ولي الأمر.  
Main: name, date of birth, consent, verification. Completed age on public registration must be from 13 through 40. Ages 18 through 40 are adult accounts. Ages 13 through 17 are minors and a parent pays.

بديل: من 5 إلى 12 لا يُكمل هذا النموذج. الرسالة توجّه إلى حساب ولي الأمر لإنشاء حساب الطفل. دون 13 يوقف AI. أكثر من 40 أو أقل من 5 يُرفض.  
Alternative: ages 5 through 12 do not complete this form. The message points to the parent account to create the child account. Under 13 stops AI. Over 40 or under 5 is rejected.

خطأ: بريد مستخدم داخل دور الطالب يعيد CONFLICT. البريد نفسه على دور ولي الأمر لا يمنع التسجيل ويُذكر أن الحسابين منفصلان.  
Error: an email already used inside the student role returns CONFLICT. The same email on a parent role does not block registration and the UI says the accounts are separate.

نجاح: حساب مفعّل بلا جلسة بوابة أخرى.  
Success: an activated account with no other portal session.

---

## 6. JRN-STU-002 طالب عائد / Returning student

من SCR-AUTH-001 بوابة الطالب إلى SCR-STU-001 ثم SCR-STU-005. النظام يفتح آخر درس غير مكتمل. الجهاز الثاني يرى الموضع نفسه بعد التحميل.  
From SCR-AUTH-001 student portal to SCR-STU-001 then SCR-STU-005. The system opens the last incomplete lesson. A second device sees the same position after loading.

تعارض: حدث أقدم يصل متأخراً فلا يرجِع شريط المشاهدة. تظهر حالة «تم الحفظ» بوقت الخادم.  
Conflict: an older event arriving late does not rewind the player. “Saved” shows the server time.

فراغ: لا التحاق بعد. البطاقة تشرح الفرق بين تصفح الكتالوج والتسجيل في الدورة.  
Empty: no enrollment yet. The card explains the difference between browsing the catalog and enrolling.

خطأ: انقطاع أثناء الحفظ يعرض إعادة المحاولة ويبقي آخر محفوظ.  
Error: a drop during save offers retry and keeps the last saved point.

منع: دورة بلا Entitlement تظهر مقفلة مع السبب ENTITLEMENT_REQUIRED لا مشغلاً أسود.  
Denial: a course without entitlement shows a lock and ENTITLEMENT_REQUIRED, not a black player.

---

## 7. JRN-PAR-001 ربط ابن / Link a child

حسابان. من 5 إلى 12 ينشئ الولي حساب الطالب من SCR-PAR-017: تاريخ ميلاد ضمن 5–12، كلمة مرور مستقلة، ورابط active فوراً. من 13 إلى 17 يمكن الربط بدعوة أو رمز كما سبق.  
Two accounts. For ages 5 through 12 the parent creates the student account on SCR-PAR-017: a date of birth inside 5–12, an independent password, and an active link immediately. Ages 13 through 17 can still link by invite or code.

بديل: الولي يملك أكثر من ابن فيكرر الربط. كل ابن بطاقة في SCR-PAR-001.  
Alternative: the parent has more than one child and repeats the link. Each child is a card on SCR-PAR-001.

خطأ: الرمز لحساب معلم أو منتهٍ. الرسالة: «تعذر إتمام الربط» بلا كشف نوع الحساب الآخر إن كان ذلك يعدد الحسابات. الرمز المنتهي يُذكر صراحة لأنه لا يؤكد بريداً جديداً.  
Error: the code belongs to a teacher account or is expired. The message is “Could not complete the link” without revealing another account type when that would enumerate accounts. An expired code is stated plainly because it does not reveal a new email.

فراغ: لا أبناء. الصفحة تشرح إنشاء حساب طالب منفصل أولاً.  
Empty: no children. The page explains creating a separate student account first.

منع: فتح تقدم ابن بلا رابط active يصل إلى SCR-AUTH-012. القاصر لا يفك الربط.  
Denial: opening a child’s progress without an active link reaches SCR-AUTH-012. A minor cannot unlink.

نجاح: الرابط active ويظهر في تقرير P1. في P0 يكفي وجود الرابط لفتح قنوات القاصر الحساسة.  
Success: the link is active and appears in the P1 report. In P0 the link is enough to open sensitive minor channels.

---

## 8. JRN-BIL-001 اشتراك / Subscribe

P1. الممثل الدافع: ولي أمر، أو طالب بالغ. الشاشات: SCR-PAR-009 أو SCR-STU-019 ثم SCR-PAR-010 أو SCR-STU-024 ثم SCR-PAR-011.  
P1. The payer is a parent, or an adult student. Screens: SCR-PAR-009 or SCR-STU-019, then SCR-PAR-010 or SCR-STU-024, then SCR-PAR-011.

الأساسي: اختيار الكورس الكامل، ثم حساب قبض حسب منطقة الدافع. المبلغ الظاهر بالليرة. إن كان للكورس سعر بعملة أخرى يُعرض أصل السعر وسعر التحويل والناتج بالليرة. إن كان الدافع في أوروبا يُفضَّل حساب أوروبي. إن كان في سوريا يُفضَّل حساب سوري. العميل يحوّل المبلغ بالليرة ويرسل المرجع. الحالة تبقى Submitted حتى يؤكد المالي، وعندها يُفتح الكورس كاملاً ويُسجَّل الطالب فيه فقط.  
Main: choose the full course, then a receiving account based on the payer region. The amount shown is in pounds. If the course has a price in another currency, the original price, the rate, and the pound result are shown. A payer in Europe prefers a European account. A payer in Syria prefers a Syrian account. The customer transfers the amount in pounds and submits the reference. The state stays Submitted until finance confirms, and then the whole course opens and the student is enrolled in that course only.

بديل: منحة إدارية من SCR-ADM-024 بلا دفعة. تجربة إن عرّفتها الخطة. كوبون 100% فقط إذا كان نوعه منحة أو تجربة. إن لم يوجد حساب في منطقة الدافع يُعرض أي حساب فعال مع تنبيه.  
Alternative: an administrative grant from SCR-ADM-024 with no payment. A trial if the plan defines one. A 100% coupon only when its type is grant or trial. If no account exists in the payer’s region, any active account is shown with a notice.

خطأ: رفض المالي لا ينشئ Entitlement. تأكيد التقرير نفسه مرتين لا يضاعف الحق.  
Error: a finance rejection creates no entitlement. Confirming the same report twice does not double the right.

فراغ: لا خطط منشورة. الرسالة تشغيلية لا شكل مكسور.  
Empty: no published plans. The message is operational, not a broken layout.

منع: طالب `minor=true` لا يرى زر دفع فاعلاً. يرى شرح الدخول إلى حساب ولي الأمر.  
Denial: a `minor=true` student does not get an active pay button. They see an explanation to use the parent account.

نجاح: حالة الاشتراك Effective بعد تأكيد المالي، والدرس المدفوع يفتح بعد هذا التأكيد لا بعد إرسال المرجع.  
Success: the subscription becomes Effective after finance confirmation, and the paid lesson opens after that confirmation, not after the reference is submitted.

---

## 9. JRN-LRN-001 الالتحاق بدورة / Enroll in a course

من SCR-STU-022 أو SCR-PUB-005 بعد الدخول. النظام يتحقق من النشر والأهلية والحق ثم ينشئ Enrollment. الاشتراك وحده لا يلحق الطالب بكل الدورات.  
From SCR-STU-022 or SCR-PUB-005 after login. The system checks publication, eligibility, and entitlement, then creates an enrollment. A subscription alone does not enroll the student in every course.

فراغ: لا دورات مطابقة للفلتر.  
Empty: no courses match the filter.

منع: غير منشور 404 داخل النطاق. بلا حق 403 ENTITLEMENT_REQUIRED.  
Denial: unpublished is a scoped 404. No entitlement is 403 ENTITLEMENT_REQUIRED.

---

## 10. JRN-LRN-002 درس مسجل / Recorded lesson

SCR-STU-005. التحميل: هيكل المشغل ثم الفيديو. الفراغ لا ينطبق على درس منشور. الخطأ: فشل الرابط الموقّع يعرض إعادة المحاولة. النجاح: حفظ الموضع وتقدم المعيار عند اكتمال النشاط المطلوب.  
SCR-STU-005. Loading: player chrome, then video. Empty does not apply to a published lesson. Error: a failed signed URL offers retry. Success: position saved, and the criterion advances when the required activity is done.

بديل: معيار الإكمال نشاط لا نسبة مشاهدة. شريط الفيديو يصل إلى النهاية وتبقى الحالة «غير مكتمل» حتى يُنهى النشاط.  
Alternative: completion is an activity, not a watch percentage. The video can finish while the state stays “Not complete” until the activity is done.

منع: انتهاء Entitlement أثناء الجلسة يوقف الطلب التالي للموارد.  
Denial: an entitlement expiring during the session stops the next resource request.

---

## 11. JRN-LIVE-001 حضور حصة / Attend a live class

P1. تذكير، SCR-STU-006، SCR-STU-007، فحص الأهلية، رمز غرفة، تسجيل حضور، مغادرة.  
P1. Reminder, SCR-STU-006, SCR-STU-007, eligibility check, room token, attendance, leave.

بديل: الحصة أُلغيت. البطاقة تتحول إلى ملغاة مع الإشعار.  
Alternative: the class was cancelled. The card becomes cancelled and the notification exists.

خطأ: المزود غير متاح. 503 DEPENDENCY ولا يُسجَّل حضوراً كاملاً.  
Error: the vendor is unavailable. 503 DEPENDENCY and full attendance is not recorded.

فراغ: لا حصص قادمة.  
Empty: no upcoming sessions.

منع: طالب بلا تسجيل أو بلا حق لا يحصل على رمز. قاصر بلا رابط ولي لا تفتح له دردشة غير مراقبة.  
Denial: a student without enrollment or entitlement gets no token. A minor without a parent link does not get unsupervised chat.

---

## 12. JRN-AST-001 واجب / Assignment

المعلم في SCR-TEA-008 يحدد التعليمات والموعد وسياسة التأخير والمستلمين داخل صفه. الطالب في SCR-STU-009 يسلم. المعلم في SCR-TEA-009 يصحح وينشر.  
The teacher on SCR-TEA-008 sets instructions, due date, lateness policy, and recipients inside the class. The student submits on SCR-STU-009. The teacher grades and publishes on SCR-TEA-009.

تحميل: رفع المرفق يظهر النسبة. فراغ الطالب: لا واجبات. فراغ المعلم: لا تسليمات بعد، وهذا ليس خطأ.  
Loading: the upload shows progress. Student empty: no assignments. Teacher empty: no submissions yet, and that is not an error.

خطأ: نوع ملف ممنوع أو حجم فوق 25 ميغابايت يُرفض قبل الإرسال النهائي. فشل الرفع لا يعلّم الواجب مسلَّماً.  
Error: a forbidden file type or a size over 25 MB is rejected before final submit. An upload failure does not mark the assignment submitted.

نجاح: إيصال بالوقت UTC معروضاً بمنطقة المستخدم.  
Success: a receipt at UTC time shown in the user’s zone.

منع: معلم يصحح طالباً خارج التكليف 403. درجة منشورة لا تُمسح؛ التصحيح حدث جديد.  
Denial: a teacher grading a student outside the assignment gets 403. A published grade is not erased; a correction is a new event.

---

## 13. JRN-GRD-001 مراجعة الدرجات / Review grades

الطالب SCR-STU-013 يرى درجاته المنشورة وسياسة الإظهار. المخفي يبقى مخفياً مع نص «النتيجة غير منشورة». الولي SCR-PAR-006 للأبناء المرتبطين في P1. المعلم SCR-TEA-014 لصفه.  
The student on SCR-STU-013 sees published grades and the release policy. Hidden stays hidden with “Result not published.” The parent uses SCR-PAR-006 for linked children in P1. The teacher uses SCR-TEA-014 for the class.

فراغ: لا درجات بعد. خطأ: فشل التحميل مع إعادة المحاولة. منع: ولي بلا رابط، ودعم، ومالي.  
Empty: no grades yet. Error: load failure with retry. Denial: a parent without a link, support, and finance.

---

## 14. JRN-TEA-001 إدارة دورة / Manage a course

مسودة في SCR-TEA-003، فحص اكتمال، إرسال مراجعة، المشرف في SCR-ADM-009 يعتمد أو يطلب تعديلاً، ثم نشر من Approved.  
Draft on SCR-TEA-003, completeness check, submit for review, supervisor on SCR-ADM-009 approves or requests changes, then publish from Approved.

بديل: Changes Requested تعيد الدورة للمعلم مع الملاحظات.  
Alternative: Changes Requested returns the course to the teacher with notes.

فراغ: لا وحدات بعد، والبناء يعرض خطوة إضافة وحدة.  
Empty: no modules yet, and the builder shows an add-module step.

خطأ: نشر ناقص يُرفض ويعدد النواقص.  
Error: an incomplete publish is rejected and lists the gaps.

منع: المعلم لا يرى زر نشر نهائي. مدير المحتوى لا يرى زر اعتماد أكاديمي.  
Denial: the teacher does not see a final publish button. The content manager does not see an academic approval button.

---

## 15. JRN-TEA-002 تنفيذ حصة / Conduct a live lesson

P1. SCR-TEA-012 لإنشاء الجلسة على صف مكلف، ثم SCR-TEA-013 للمضيف: حضور، إغلاق دردشة، إنهاء. الإلغاء يخطر المسجلين. تعديل الحضور بسبب في SCR-TEA-007.  
P1. SCR-TEA-012 creates the session on an assigned class, then SCR-TEA-013 is the host: attendance, close chat, end. Cancellation notifies registrants. Attendance correction with a reason is on SCR-TEA-007.

منع: صف غير مكلف لا يظهر في قائمة إنشاء الحصة.  
Denial: an unassigned class does not appear in the create-session list.

---

## 16. JRN-ADM-001 إدارة المنصة / Administer the platform

مدير النظام من SCR-AUTH-001 بوابة الإدارة، MFA، ثم SCR-ADM-001. يدعو معلماً، يوقف حساباً، يمنح Entitlement، ويراجع SCR-ADM-019.  
The system administrator uses SCR-AUTH-001 staff portal, MFA, then SCR-ADM-001. They invite a teacher, suspend an account, grant an entitlement, and review SCR-ADM-019.

بديل حسب الدور الداخلي المحمّل من السجل: المالي يُوجَّه إلى SCR-ADM-013، الدعم إلى SCR-ADM-018، المشرف إلى SCR-ADM-009، مدير المحتوى إلى SCR-ADM-008. لا يختارون ذلك من الدخول.  
Alternative by the internal role loaded from the record: finance lands toward SCR-ADM-013, support toward SCR-ADM-018, a supervisor toward SCR-ADM-009, content toward SCR-ADM-008. They do not choose this at login.

فراغ: لا تذاكر، لا دعوات، لا أحداث. كل قائمة لها فراغها.  
Empty: no tickets, no invites, no events. Each list has its own empty state.

منع: محاولة تغيير role_id بعد التفعيل تُرفض مع شرح إغلاق الحساب ودعوة جديدة.  
Denial: an attempt to change role_id after activation is refused with an explanation to close the account and send a new invite.

---

## 17. JRN-AI-001 المساعد / AI assistant

P2 للتفعيل. التصميم ملزم حتى لا يُبنى بلا حدود. من SCR-STU-005 يفتح SCR-STU-018 في لوحة جانبية. السؤال عن مفهوم يحصل على شرح مع مرجع. السؤال داخل تقييم مفتوح يحصل على تلميح أولاً.  
P2 for activation. The design is binding so it is not built without limits. From SCR-STU-005 the student opens SCR-STU-018 in a side panel. A concept question gets an explanation with a reference. A question inside an open assessment gets a hint first.

خطأ: النموذج غير متاح. الرسالة «المساعد غير متاح الآن» ولا درجة مخترعة.  
Error: the model is unavailable. The message is “The assistant is unavailable now,” and no invented grade.

فراغ: لا رسائل بعد. نص يقترح سؤالاً عن هدف الدرس.  
Empty: no messages yet. The copy suggests a question about the lesson objective.

منع: `under13` أو تعطيل إداري يعيد لوحة شرح لا محادثة. الإبلاغ متاح على كل رد ظاهر. المعلم يرى مسودة في أدواته لا في شاشة الطالب.  
Denial: `under13` or an administrative disable returns an explanation panel, not a chat. Reporting is available on every visible reply. The teacher sees drafts in teacher tools, not on the student screen.

نجاح: الرد منسوب كمساعدة لا كدرجة، ويمكن الإبلاغ عنه.  
Success: the reply is labeled as help, not as a grade, and it can be reported.
