# NEXORA — معمارية المعلومات وخريطة الموقع
# NEXORA — Information Architecture and Sitemap

المعرف: DOC-IA. الإصدار 1.0.  
ID: DOC-IA. Version 1.0.

لا توجد قائمة واحدة لكل الأدوار. كل بوابة شجرة مستقلة. نظام العلامة والمكونات واحد. الجلسة لا تعبر من شجرة إلى أخرى.  
There is not one navigation tree for every role. Each portal is its own tree. The brand and components are shared. A session does not cross from one tree to another.

---

## 1. مبدأ التنقل / Navigation principle

العربية: الزائر يرى الموقع العام. بعد الدخول تختفي شجرة الزائر وتظهر شجرة الدور فقط. رابط من شجرة أخرى يعرض SCR-AUTH-012 ولا يكشف محتوى تلك الشجرة.  
English: a visitor sees the public site. After login the visitor tree is replaced by that role’s tree only. A link from another tree shows SCR-AUTH-012 and does not reveal that tree’s content.

| البوابة | الجذر | من يدخل |
|---|---|---|
| Public | `/` | زائر، وروابط الدخول والتسجيل |
| Student | `/student` | ROLE-STU |
| Parent | `/parent` | ROLE-PAR |
| Teacher | `/teacher` | ROLE-TEA |
| Staff | `/staff` | ROLE-SUP, ROLE-CNT, ROLE-SUPP, ROLE-FIN, ROLE-ADM |

المسار ثابت بين اللغتين. اللغة بادئة أو تفضيل مخزّن، والمورد نفسه يبقى. مثال: `/student/courses/CRS-1` بالعربية والإنجليزية.  
The path is stable across languages. Language is a prefix or a stored preference, and the resource stays the same. Example: `/student/courses/CRS-1` in Arabic and English.

---

## 2. خريطة الموقع العام / Public sitemap

```mermaid
flowchart TD
  home[SCR-PUB-001 Home]
  home --> about[SCR-PUB-002 About]
  home --> programs[SCR-PUB-003 Programs]
  home --> catalog[SCR-PUB-004 Catalog]
  catalog --> course[SCR-PUB-005 Course]
  home --> plans[SCR-PUB-006 Plans]
  home --> team[SCR-PUB-007 Team]
  home --> contact[SCR-PUB-008 Contact]
  home --> faq[SCR-PUB-009 FAQ]
  home --> resources[SCR-PUB-013 Resources]
  home --> help[SCR-PUB-014 Help]
  home --> privacy[SCR-PUB-010 Privacy]
  home --> terms[SCR-PUB-011 Terms]
  home --> safety[SCR-PUB-012 ChildSafety]
  home --> login[SCR-AUTH-001 Login]
  login --> regStu[SCR-AUTH-002 StudentRegister]
  login --> regPar[SCR-AUTH-003 ParentRegister]
  home --> verifyCert[SCR-PUB-016 VerifyCertificate]
  missing[SCR-PUB-015 NotFound]
```

العربية: رأس الموقع يحمل العلامة، والبرامج، والدورات، والخطط، وعن المنصة، والمساعدة، واللغة، ودخول. لا يحمل رأس الموقع روابط لوحات المعلم أو الإدارة.  
English: the public header carries the mark, programs, courses, plans, about, help, language, and sign in. It does not carry teacher or staff dashboard links.

تذييل: الخصوصية، الشروط، حماية الطفل، الاتصال، اللغة.  
Footer: privacy, terms, child safety, contact, language.

---

## 3. خريطة الطالب / Student sitemap

```mermaid
flowchart TD
  overview[SCR-STU-001 Overview]
  overview --> courses[SCR-STU-002 MyCourses]
  courses --> courseHome[SCR-STU-003 CourseHome]
  courseHome --> player[SCR-STU-005 Player]
  overview --> paths[SCR-STU-004 Paths]
  overview --> explore[SCR-STU-022 Explore]
  explore --> coursePublic[SCR-PUB-005 Course]
  overview --> liveList[SCR-STU-006 LiveList]
  liveList --> lobby[SCR-STU-007 LiveLobby]
  overview --> tasks[SCR-STU-008 Assignments]
  tasks --> submit[SCR-STU-009 Submit]
  overview --> tests[SCR-STU-010 Assessments]
  tests --> attempt[SCR-STU-011 Attempt]
  attempt --> result[SCR-STU-012 Result]
  overview --> grades[SCR-STU-013 Grades]
  overview --> progress[SCR-STU-014 Progress]
  overview --> certs[SCR-STU-015 Certificates]
  overview --> calendar[SCR-STU-016 Calendar]
  overview --> notes[SCR-STU-017 Notifications]
  overview --> ai[SCR-STU-018 AI]
  overview --> sub[SCR-STU-019 Subscription]
  sub --> checkout[SCR-STU-024 Checkout]
  overview --> settings[SCR-STU-020 Settings]
  overview --> placement[SCR-STU-021 Placement]
  overview --> projects[SCR-STU-023 Projects]
```

تنقل سطح المكتب: شريط جانبي. الهاتف: شريط سفلي لأربعة بنود (اليوم، تعلّمي، التقويم، المزيد) وباقي البنود داخل المزيد.  
Desktop navigation: a sidebar. Phone: a bottom bar with four items (today, my learning, calendar, more), and the rest inside more.

P0 في الشريط: اليوم، دوراتي، الدرس، الواجبات، الاختبارات، الدرجات، التقدم، الإشعارات، الإعدادات. الحصص والاشتراك والـ AI والمشاريع تظهر في الشجرة ومعطلة أو مخفية حسب مرحلة الإطلاق مع صفحة شرح لا مع خطأ صامت.  
P0 in the bar: today, my courses, the lesson, assignments, assessments, grades, progress, notifications, settings. Live classes, subscription, AI, and projects stay in the tree and are disabled or explained according to the release, not hidden as a silent error.

---

## 4. خريطة ولي الأمر / Parent sitemap

```mermaid
flowchart TD
  kids[SCR-PAR-001 Children]
  kids --> linkChild[SCR-PAR-002 LinkChild]
  kids --> createChild[SCR-PAR-017 CreateChild]
  kids --> child[SCR-PAR-003 ChildOverview]
  child --> prog[SCR-PAR-004 Progress]
  child --> att[SCR-PAR-005 Attendance]
  child --> grades[SCR-PAR-006 Grades]
  child --> work[SCR-PAR-007 Assignments]
  child --> activity[SCR-PAR-008 Activity]
  kids --> sub[SCR-PAR-009 Subscription]
  sub --> pay[SCR-PAR-010 Checkout]
  pay --> result[SCR-PAR-011 PaymentResult]
  sub --> invoices[SCR-PAR-016 Invoices]
  kids --> notes[SCR-PAR-012 Notifications]
  kids --> mail[SCR-PAR-013 Messages]
  kids --> consent[SCR-PAR-014 Consents]
  kids --> settings[SCR-PAR-015 Settings]
```

العربية: لا يوجد في هذه الشجرة مشغل درس ولا تصحيح. الولي يراقب ولا يتعلم من هذا الحساب. التعلم يتم بحساب الطالب.  
English: this tree has no lesson player and no grading. The parent supervises and does not study from this account. Learning happens on the student account.

---

## 5. خريطة المعلم / Teacher sitemap

```mermaid
flowchart TD
  homeT[SCR-TEA-001 Overview]
  homeT --> courseList[SCR-TEA-002 Courses]
  courseList --> builder[SCR-TEA-003 Builder]
  builder --> lesson[SCR-TEA-004 LessonEditor]
  homeT --> classes[SCR-TEA-005 Classes]
  classes --> roster[SCR-TEA-006 Roster]
  roster --> attend[SCR-TEA-007 Attendance]
  homeT --> work[SCR-TEA-008 Assignments]
  work --> grade[SCR-TEA-009 Grading]
  homeT --> tests[SCR-TEA-010 Assessments]
  homeT --> bank[SCR-TEA-011 QuestionBank]
  homeT --> live[SCR-TEA-012 LiveSessions]
  live --> host[SCR-TEA-013 LiveHost]
  homeT --> book[SCR-TEA-014 Gradebook]
  homeT --> learner[SCR-TEA-015 StudentProgress]
  homeT --> reports[SCR-TEA-016 Reports]
  homeT --> posts[SCR-TEA-017 Announcements]
  homeT --> settings[SCR-TEA-018 Settings]
```

العربية: لا يوجد «متجري» ولا تسعير ولا سحب أرباح. المعلم لا يرى شاشة خطط.  
English: there is no “my store”, pricing, or payout. The teacher does not see a plans screen.

---

## 6. خريطة الإدارة / Staff sitemap

الشجرة واحدة والمسارات تُفتح حسب الدور. المسار المغلق يعرض SCR-AUTH-012.  
One tree, and routes open according to role. A closed route shows SCR-AUTH-012.

```mermaid
flowchart TD
  dash[SCR-ADM-001 Overview]
  dash --> users[SCR-ADM-002 Users]
  users --> provision[SCR-ADM-003 Provision]
  dash --> students[SCR-ADM-004 Students]
  dash --> parents[SCR-ADM-005 Parents]
  dash --> teachers[SCR-ADM-006 Teachers]
  dash --> matrix[SCR-ADM-007 AccessMatrix]
  dash --> courses[SCR-ADM-008 Courses]
  dash --> review[SCR-ADM-009 ReviewQueue]
  dash --> academic[SCR-ADM-010 AcademicStructure]
  dash --> live[SCR-ADM-011 LiveAdmin]
  dash --> subs[SCR-ADM-012 Subscriptions]
  dash --> payments[SCR-ADM-013 Payments]
  dash --> coupons[SCR-ADM-014 Coupons]
  dash --> plans[SCR-ADM-015 Plans]
  dash --> reports[SCR-ADM-016 Reports]
  dash --> templates[SCR-ADM-017 Templates]
  dash --> support[SCR-ADM-018 Support]
  dash --> audit[SCR-ADM-019 Audit]
  dash --> settings[SCR-ADM-020 Settings]
  dash --> flags[SCR-ADM-021 Flags]
  dash --> health[SCR-ADM-022 Integrations]
  dash --> aiReview[SCR-ADM-023 AIReview]
  dash --> grants[SCR-ADM-024 Grants]
  dash --> accounts[SCR-ADM-025 ReceivingAccounts]
```

| المسار | SUP | CNT | SUPP | FIN | ADM |
|---|---|---|---|---|---|
| المؤشرات العامة | نطاق المادة | لا | حجم التذاكر فقط | الإيراد فقط | نعم |
| المستخدمون والدعوات | لا | لا | لا | لا | نعم |
| الطلاب والأولياء | قراءة نطاق المادة | لا | حقول التذكرة | لا | نعم |
| المعلمون والتكليف | قراءة | لا | لا | لا | نعم |
| مصفوفة الصلاحيات | قراءة | قراءة | قراءة | قراءة | قراءة؛ التعديل عبر الدعوة فقط |
| الدورات والمراجعة | نعم ضمن المادة | تحرير وسائط | لا | لا | نعم |
| الهيكل الأكاديمي | قراءة | قراءة | لا | لا | كتابة |
| الحصص | قراءة المادة | لا | لا | لا | نعم |
| الاشتراكات والمدفوعات والكوبونات والخطط وحسابات القبض | لا | لا | حالة بلا تفاصيل حساب | نعم | قراءة |
| المنح الإدارية | لا | لا | لا | لا | نعم |
| التقارير | جودة | لا | الدعم | المال | نعم |
| قوالب الإشعار والإعدادات والأعلام والتكامل والتدقيق | لا | لا | لا | لا | نعم |
| مراجعة AI | بسبب موثق | لا | لا | لا | نعم |
| تذاكر الدعم | لا | لا | نعم | لا | قراءة |

---

## 7. علاقات بين الوحدات / Cross-module relationships

| من | إلى | الشرط |
|---|---|---|
| كتالوج عام | تسجيل طالب | زر «ابدأ» يفتح SCR-AUTH-002 لا حساب معلم |
| تفاصيل دورة | مشغل | بعد دخول طالب وEntitlement أو محتوى مجاني وEnrollment |
| واجب معلم | تسليم طالب | نفس الصف والواجب |
| درجة | ولي أمر | رابط active |
| خطة | دفع | PAR أو STU بالغ |
| دفع مؤكد | Entitlement | تأكيد المالي على الخادم، لا مجرد إرسال المرجع |
| Entitlement | Enrollment | التحاق صريح من الطالب، لا التحاق صامت بكل الدورات |
| بلاغ AI | طابور ADM/SUP | PERM-AI-004 |
| دعوة ADM | SCR-AUTH-010 | دور مقفول |

---

## 8. البحث والتنقل العكسي / Search and wayfinding

كل بوابة مصادقة فيها بحث عن موارد تلك البوابة فقط. بحث الطالب لا يعيد سجلات طلاب آخرين. بحث الدعم لا يعيد درجات.  
Every authenticated portal searches only that portal’s resources. Student search does not return other students. Support search does not return grades.

مسار التتبع (breadcrumb) يظهر على الصفحات الأعمق من المستوى الثاني. في RTL يبدأ من اليمين.  
A breadcrumb appears on pages deeper than level two. In RTL it starts from the right.

---

## 9. ما ليس في الخريطة / Not in the map

لا مسار `/switch-role`. لا مسار تسجيل `/register/teacher`. لا لوحة درجات داخل بوابة الدعم. لا محفظة أرباح للمعلم.  
There is no `/switch-role` path. There is no `/register/teacher` path. There is no gradebook inside support. There is no teacher payout wallet.
