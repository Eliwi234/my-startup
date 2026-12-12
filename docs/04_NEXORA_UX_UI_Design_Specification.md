# NEXORA — مواصفة تجربة الاستخدام والواجهة
# NEXORA — UX/UI Design Specification

المعرف: DOC-UX. الإصدار 1.0.  
ID: DOC-UX. Version 1.0.

هذه الوثيقة تصف ترتيب الشاشات المهمة وسلوكها. الجرد الكامل في DOC-SCR. الرموز البصرية في نظام التصميم. الاتجاه: تعلم ذكي حديث، هادئ، غير طفولي وغير مؤسسي مبالغ فيه.  
This document describes the layout and behavior of the important screens. The full inventory is DOC-SCR. Visual tokens live in the design system. Direction: modern intelligent learning, calm, neither childish nor stiff.

---

## 1. هيكل مشترك / Shared chrome

### الرأس / Header

من اليمين في RTL ومن اليسار في LTR: العلامة المختصرة، اسم البوابة نصاً («طالب»، «ولي أمر»، «معلم»، «إدارة»)، ثم فراغ، ثم اللغة، ثم الجرس، ثم قائمة الحساب. قائمة الحساب فيها الاسم والدور الثابت وإعدادات وتسجيل خروج. لا بند «تبديل الدور».  
From the start edge: the compact mark, the portal name (“Student”, “Parent”, “Teacher”, “Staff”), then space, language, bell, and account menu. The account menu shows the name, the fixed role, settings, and logout. There is no “switch role” item.

ارتفاع الرأس 64 بكسل على سطح المكتب و56 على الهاتف.  
Header height is 64 px on desktop and 56 px on a phone.

### الشريط / Sidebar

عناصر الشجرة الخاصة بالبوابة فقط، بأيقونة ونص. العنصر الحالي بلون Electric Blue على سطح فاتح مع مؤشر 3 بكسل على حافة البداية. المجموعة تُطوى إن زاد العدد.  
Only that portal’s tree, with icon and label. The current item uses Electric Blue on a light surface and a 3 px indicator on the start edge. Groups collapse when the list grows.

### المحتوى / Main

عرض القراءة الأقصى 1120 بكسل للنص و1280 للوحات. الهامش الداخلي 24 على سطح المكتب و16 على الهاتف. عنوان الصفحة H1 واحد.  
Maximum reading width is 1120 px for text and 1280 px for dashboards. Page padding is 24 on desktop and 16 on a phone. One H1 per page.

---

## 2. SCR-AUTH-001 الدخول حسب الدور / Role login

هذه أهم شاشة في المنتج.  
This is the most important screen in the product.

التخطيط على سطح المكتب عمودان. العمود البصري 46% يعرض العلامة الكبيرة، الشعار النصي، وجملة واحدة: «كل دور له حساب مستقل». العمود النموذجي 54% على سطح أبيض مرتفع.  
Desktop is two columns. The visual column is 46% and shows the large mark, the tagline, and one sentence: “Each role has its own account.” The form column is 54% on a raised white surface.

على الهاتف يختفي العمود البصري إلى شريط علامة 72 بكسل ثم النموذج.  
On a phone the visual column collapses to a 72 px brand bar, then the form.

ترتيب النموذج من الأعلى:

1. عنوان H1: «الدخول» / “Sign in”.
2. نص: «اختر البوابة أولاً. كلمة المرور تُتحقق داخل تلك البوابة فقط.»
3. مجموعة اختيار مفردة من أربع بطاقات بعرض كامل على الهاتف وشبكة 2×2 على سطح المكتب: طالب، ولي أمر، معلم، إدارة. كل بطاقة فيها أيقونة واسم ووصف من سطر: «تعلّم»، «متابعة الأبناء»، «التدريس المكلف»، «تشغيل المنصة».
4. بعد الاختيار تظهر الحقول: المعرف، كلمة المرور، إظهار كلمة المرور.
5. زر أساسي بعرض النموذج: «دخول إلى بوابة الطالب» ويتبدل اسم البوابة مع الاختيار. قبل الاختيار الزر معطل.
6. رابط «نسيت كلمة المرور لهذه البوابة».
7. سطر إنشاء حساب يظهر فقط لبطاقتي الطالب وولي الأمر: «حساب جديد لهذه البوابة». المعلم والإدارة يعرضان: «حسابات المعلمين والإدارة تُنشأ بدعوة».

The form order is the H1, the portal explanation, four single-select cards, identifier, password, a primary button whose label names the selected portal, a portal-scoped reset link, and a create-account line only for student and parent.

لوحة المفاتيح: الأسهم تنقل بين البطاقات، والمسافة تحدد، وEnter يرسل بعد اكتمال الحقول. البطاقة المحددة لها حلقة تركيز 2 بكسل.  
Keyboard: arrows move among cards, Space selects, Enter submits when the fields are complete. The selected card has a 2 px focus ring.

حالات المكوّن:

| الحالة | السلوك |
|---|---|
| Default | لا بطاقة محددة والزر معطل |
| Hover | سطح البطاقة يرتفع ظلاً خفيفاً |
| Focus | حلقة Electric Blue |
| Selected | حد Electric Blue وخلفية `#EFF6FF` |
| Disabled | لا ينطبق على البطاقات |
| Loading | الزر يعمل مؤشراً والحقول للقراءة |
| Error | الملخص فوق الزر مرتبط بـ `role=alert` والحقول تبقى |
| Success | مغادرة فورية بلا رسالة نجاح زائدة |

لا تُستخدم بطاقة الإدارة لاختيار «مدير نظام» أو «دعم». بعد النجاح يقرر السجل الوجهة: الدعم يرى قائمة تذاكر لا مؤشرات الإيراد.  
The staff card is not a menu of system administrator versus support. After success the record decides the landing page: support sees tickets, not revenue.

---

## 3. SCR-AUTH-002 و003 التسجيل / Registration

نموذج عمود واحد بعرض 480 بكسل في وسط السطح. أعلى النموذج شارة البوابة المختارة غير قابلة للتغيير إلا بالرجوع إلى SCR-AUTH-001. هذا يمنع إرسال دور خفي.  
A single column, 480 px wide, centered. A portal badge at the top cannot be changed except by returning to SCR-AUTH-001. That prevents a hidden role field.

تسجيل الطالب يضيف تاريخ الميلاد مع شرح: «نستخدمه لتحديد حماية الحساب لا للتسويق». العمر المقبول في هذا النموذج من 13 إلى 40. من 13 إلى 17 يظهر تنبيه معلومات: الدفع والربط من حساب ولي أمر. من 5 إلى 12 لا يُكمل النموذج، ويظهر مسار إنشاء الحساب من ولي الأمر. أكثر من 40 يُرفض.  
Student registration adds date of birth with the explanation: “We use this to set account protection, not for marketing.” This form accepts ages 13 through 40. Ages 13 through 17 show an information notice: payment and linking happen from a parent account. Ages 5 through 12 do not finish this form; they are sent to parent creation. Over 40 is rejected.

حقل كلمة المرور يعرض معيار 10 محارف وحرف ورقم أثناء الكتابة بنص لا باللون وحده.  
The password field shows the 10-character, letter, and digit rule while typing, in text, not by color alone.

---

## 4. SCR-AUTH-007 و008 و010 و012 / MFA, invite, denial

MFA شاشة ضيقة بنفس العمود 480. لا قائمة جانبية لأنها بلا جلسة كاملة. عنوانها «تأكيد إضافي» لا «اختر صلاحياتك».  
MFA is a narrow 480 px screen. There is no sidebar because there is no full session yet. The title is “Additional confirmation,” not “Choose your permissions.”

قبول الدعوة يعرض الدور في شارة للقراءة فقط بجوار البريد المقفل. الزر: «إنشاء حساب المعلم» أو «إنشاء حساب الإدارة» حسب الدعوة.  
Invite acceptance shows the role in a read-only badge beside the locked email. The button reads “Create teacher account” or “Create staff account” according to the invite.

SCR-AUTH-012 في وسط الصفحة: أيقونة قفل، H1 «لا يمكن عرض هذه الصفحة»، نص «حسابك لا يملك هذه البوابة»، زر «العودة إلى بوابتي». لا زر «جرّب كمدير».  
SCR-AUTH-012 is centered: a lock icon, H1 “This page cannot be shown,” text “Your account does not have this portal,” and a button “Back to my portal.” There is no “try as administrator” button.

---

## 5. SCR-STU-001 اليوم / Student today

شبكة من 12 عموداً. الصف الأول: بطاقة «تابع» بعرض 8 وفيها اسم الدرس وزر «أكمل»، وبطاقة تقدم بعرض 4. الصف الثاني: واجبات قريبة بعرض 7 وإشعارات بعرض 5.  
A 12-column grid. Row one: a “Continue” card spanning 8 with the lesson name and a “Resume” button, and a progress card spanning 4. Row two: upcoming work spanning 7 and notifications spanning 5.

الهاتف: البطاقة الأولى ثم التقدم ثم الواجبات ثم الإشعارات.  
Phone: continue, then progress, then assignments, then notifications.

فراغ أول استخدام: بطاقة واحدة بعرض كامل «لم تلتحق بدورة بعد» وزر استكشاف. لا رسوم احتفالية مبالغ فيها.  
First-use empty: one full-width card, “You have not enrolled in a course yet,” and an explore button. No exaggerated celebration art.

إذا `minor=true` شريط معلومات ثابت صغير: «حساب ولي الأمر منفصل عن هذا الحساب».  
If `minor=true`, a small persistent information strip: “The parent account is separate from this account.”

---

## 6. SCR-STU-005 المشغل / Player

سطح المكتب: عمود الفيديو 8، وعمود الدرس 4 فيه الأهداف والموارد والنشاط والملاحظات. شريط حفظ تحت الفيديو: «تم الحفظ 14:32» أو «تعذر الحفظ — إعادة».  
Desktop: video column 8, lesson column 4 with objectives, resources, activity, and notes. A save bar under the video: “Saved 14:32” or “Could not save — retry.”

الهاتف: الفيديو بعرض الشاشة ثم الألسنة: المحتوى، النشاط، الملاحظات.  
Phone: full-width video, then tabs: content, activity, notes.

زر المساعد يفتح لوحة فوق العمود لا نافذة تغطي الفيديو بالكامل على سطح المكتب. على الهاتف لوحة بارتفاع 80% قابلة للإغلاق. إذا كان النشاط تقييماً مفتوحاً فاللوحة تبدأ بنص «سأعطيك تلميحاً لا الحل».  
The assistant button opens a panel over the side column, not a window that covers the video on desktop. On a phone the panel is 80% tall and dismissible. If the activity is an open assessment, the panel starts with “I will give a hint, not the solution.”

انتهاء الحق: يستبدل الفيديو بلوحة قفل وسبب ENTITLEMENT_REQUIRED.  
When entitlement ends, the video is replaced by a lock panel and ENTITLEMENT_REQUIRED.

---

## 7. SCR-STU-009 وSCR-TEA-009 الواجب والتصحيح / Submit and grade

تسليم الطالب: العنوان، الموعد، سياسة التأخير بنص قبل منطقة الرفع، منطقة إسقاط، حالة كل ملف، زر إرسال واحد. بعد النجاح إيصال لا يختفي عند إعادة الفتح.  
Student submit: title, due date, lateness policy in text before the drop zone, per-file status, one submit button. After success the receipt remains when the page is reopened.

تصحيح المعلم: الإجابة يساراً أو في البداية، ومعيار التقييم في العمود الآخر، ثم تعليق، ثم «حفظ مسودة» و«نشر النتيجة». لا زر «اعتماد اقتراح AI» إلا في P2 وبجانب جملة «لن يُرى حتى أنشر».  
Teacher grading: the answer on the start side, the rubric on the other column, then a comment, then “Save draft” and “Publish result.” There is no “accept AI suggestion” button until P2, and then it sits beside “It is not visible until I publish.”

---

## 8. SCR-PAR-001 و002 الأسرة / Family

SCR-PAR-001 شبكة بطاقات. كل بطاقة: اسم الابن، المرحلة، آخر نشاط ذي معنى، حالة الربط. زر «ربط ابن» يفتح SCR-PAR-002.  
SCR-PAR-001 is a card grid. Each card shows the child’s name, stage, last meaningful activity, and link status. “Link a child” opens SCR-PAR-002.

SCR-PAR-002 خطوتان لا معالج طويل. الخطوة 1: اختيار دعوة بالبريد أو إدخال رمز. الخطوة 2: مراجعة الاسم الظاهر بعد التحقق ثم تأكيد. إن فشل التحقق تبقى الخطوة 1 برسالة محايدة.  
SCR-PAR-002 is two steps, not a long wizard. Step 1: email invite or code. Step 2: review the name returned after verification, then confirm. If verification fails, step 1 remains with a neutral message.

لا تعرض الشاشة قائمة بكل طلاب المنصة.  
The screen does not show a directory of every student on the platform.

---

## 9. SCR-TEA-001 و003 المعلم / Teacher home and builder

الملخص ثلاث بطاقات أرقام (تسليمات بانتظار التصحيح، حصص الأسبوع، مسودات) ثم قائمة. الأرقام بلا تدرج لوني زخرفي.  
The overview has three number cards (submissions waiting, sessions this week, drafts) then a list. Numbers do not use decorative gradients.

البنّاء: شجرة على حافة البداية بعرض 320، والمحرر في الباقي. شريط الحالة يعرض Draft أو In Review ولا يعرض زر Publish للمعلم. زر «إرسال للمراجعة» يفحص النواقص في مربع حوار لا في صفحة خطأ.  
The builder: a tree on the start edge at 320 px, the editor in the rest. The status bar shows Draft or In Review and does not show Publish for the teacher. “Submit for review” lists gaps in a dialog, not on an error page.

---

## 10. SCR-ADM-001 و003 و007 الإدارة / Admin home, invite, matrix

المؤشرات تعتمد على الدور المحمّل. قالب الصفحة واحد حتى لا تبدو كل لوحة منتجاً آخر: عنوان، ثلاث مؤشرات كحد أقصى في الصف، ثم العمل المطلوب اليوم.  
Indicators depend on the loaded role. The page template stays the same so each console is not a different product: a title, at most three indicators in a row, then today’s work.

SCR-ADM-003 نموذج دعوة: بريد، دور من قائمة يغلقها مدير النظام (معلم، مشرف، محتوى، دعم، مالي، مدير نظام)، تاريخ انتهاء ظاهر 72 ساعة، زر إرسال. بعد الإرسال تُعرض حالة الدعوة لا كلمة مرور مؤقتة.  
SCR-ADM-003 is an invite form: email, a role list closed by the system administrator (teacher, supervisor, content, support, finance, system administrator), a visible 72-hour expiry, and send. After send, the screen shows invite status, not a temporary password.

SCR-ADM-007 جدول قراءة للصلاحيات PERM. الخلايا نعم/لا نصية لا لون فقط. لا عمود إجراء «انتحال». أعلى الصفحة تنبيه: «الدور يُثبت عند الدعوة ولا يُبدَّل من هذه الشاشة».  
SCR-ADM-007 is a read-only table of PERM rows. Cells say yes or no in text, not only color. There is no “impersonate” column. A notice at the top: “The role is fixed on the invite and is not switched from this screen.”

---

## 11. SCR-PAR-010 الدفع / Checkout

عمود الملخص: اسم الكورس، المبلغ المستحق بالليرة، وأصل العملة وسعر التحويل إن لم يكن السعر مُدخلاً بالليرة، وما يفتحه الدفع وهو الكورس كاملاً لا كورس آخر. عمود التعليمات: اسم الحساب، منطقته سوريا أو أوروبا، وتفاصيل التحويل. بعد إرسال المرجع تبقى الحالة Submitted بعنوان «بانتظار تأكيد الاستلام». لا احتفال أخضر قبل فتح الكورس.  
A summary column: the course name, the amount due in pounds, the source currency and rate when the price was not entered in pounds, and what the payment opens, which is the full course and not another course. An instructions column: the account name, its region Syria or Europe, and the transfer details. After the reference is submitted the state stays Submitted: “Waiting for receipt confirmation.” There is no green celebration before the course opens.

---

## 12. SCR-STU-018 المساعد / Assistant panel

رأس اللوحة: «مساعد نيكسورا» وزر إغلاق ورابط إبلاغ. الجسم فقاعات. فقاعة المساعد فيها المراجع كروابط لمواضع في المحتوى المعتمد. لا فقاعة بدرجة رقمية. أسفل اللوحة حقل سؤال. إذا كان المساعد مطفأً تُستبدل الفقاعات بفقرة السبب.  
Panel header: “NEXORA assistant,” close, and report. The body is bubbles. An assistant bubble contains references as links into approved content. There is no numeric grade bubble. A question field sits at the bottom. If the assistant is off, bubbles are replaced by a paragraph that states why.

---

## 13. حالات تفاعلية عامة / Shared interaction states

تُطبق على الأزرار والحقول والبطاقات القابلة للاختيار في كل البوابات.  
Applied to buttons, fields, and selectable cards in every portal.

| الحالة | القاعدة |
|---|---|
| Default | سطح وخلفية من الرموز |
| Hover | لا تغيّر التخطيط؛ ظل أو لون حد فقط على الأجهزة ذات المؤشر |
| Focus | حلقة 2 بكسل Electric Blue وإزاحة 2 بكسل، ظاهرة على الفاتح والداكن |
| Active | انخفاض بصري خفيف 1 بكسل |
| Selected | حد أو مؤشر بداية، مع نص أو `aria-selected` |
| Disabled | تباين نص معطل، وبلا تفاعل |
| Loading | مؤشر على الزر أو هيكل، والاسم لا يختفي عن قارئات الشاشة |
| Success | لون Success مع نص |
| Error | لون Error مع نص و`aria-invalid` |

الحركة لا تتجاوز 200 مللي ثانية للانتقالات الوظيفية. إذا طلب النظام تقليل الحركة تُلغى الإزاحات وتبقى تغيرات اللون الفورية.  
Motion does not exceed 200 ms for functional transitions. If the system requests reduced motion, offsets are removed and color changes stay instant.

---

## 14. ما لا يُرسم / What is not drawn

لا شاشة تبديل دور. لا لوحة سوق للمعلم. لا حقل دور داخل نماذج التسجيل العام. لا رسم تدرج على كل بطاقة. لا قبعة تخرج داخل الشعار.  
No role-switch screen. No teacher marketplace. No role field on public registration. No gradient on every card. No graduation cap inside the logo.
