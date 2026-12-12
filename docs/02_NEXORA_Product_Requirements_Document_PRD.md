# NEXORA — وثيقة متطلبات المنتج
# NEXORA — Product Requirements Document

المعرف: DOC-PRD. الإصدار 1.0. التاريخ 6 ديسمبر 2026.  
ID: DOC-PRD. Version 1.0. Date 6 December 2026.

الحالة: مواصفة جاهزة للمراجعة. القرارات المفتوحة في [13_NEXORA_Open_Decisions_and_Risk_Register.md](13_NEXORA_Open_Decisions_and_Risk_Register.md). المتطلبات القابلة للاختبار في [03_NEXORA_Software_Requirements_Specification_SRS.md](03_NEXORA_Software_Requirements_Specification_SRS.md).  
Status: specification ready for review. Open decisions live in the decision register. Testable requirements live in the SRS.

الاسم المعتمد: **نيكسورا / NEXORA**. الشعار: **فكّر، تعلّم، ابتكر.** / **Think. Learn. Create.**  
Approved name: **NEXORA / نيكسورا**. Tagline: **Think. Learn. Create.** / **فكّر، تعلّم، ابتكر.**

---

## 1. الملخص التنفيذي / Executive summary

نيكسورا منصة تعليمية مركزية ثنائية اللغة. تقدّم البرمجة والرياضيات والفيزياء عبر دروس مسجلة وحصص مباشرة وواجبات وتقييمات، مع متابعة ولي الأمر ومساعدة ذكاء اصطناعي منضبطة ولوحة إدارة. المعلمون موظفون تابعون للمنصة، والمحتوى ملكها، والإيراد الأساسي من الاشتراكات.  
NEXORA is a centralized bilingual learning platform. It teaches programming, mathematics, and physics through recorded lessons, live classes, assignments, and assessments, with parent supervision, bounded AI assistance, and an administration console. Teachers are platform staff, content is platform-owned, and subscriptions are the primary revenue.

القرار الذي يغيّر الهوية والصلاحيات: كل دور حساب مستقل. الدخول يبدأ باختيار البوابة، والخادم يتحقق من كلمة المرور ضد ذلك الدور فقط، ولا يوجد تبديل دور داخل الجلسة. هذا يلغي `FR-IAM-04` و`UC-006` بموجب `DEC-IAM-001`.  
The decision that changes identity and access: each role is a separate account. Login starts by choosing a portal, the server checks the password only against that role, and there is no in-session role switch. This supersedes `FR-IAM-04` and `UC-006` under `DEC-IAM-001`.

النسخة الأولى تطبيق ويب متجاوب. المعمارية المقترحة في المصدر (Modular Monolith) توصية وليست عقداً معتمداً. لا تُختار مزودات الدفع أو الفيديو أو البث في هذه الوثيقة.  
The first release is a responsive web application. The source architecture proposal (modular monolith) is a recommendation, not an approved contract. Payment, video, and live vendors are not selected in this document.

---

## 2. رؤية المنتج / Product vision

تمكين كل متعلم من مسار تعليمي منظم وقابل للقياس، يجمع محتوى المنصة وتفاعل المعلم ومتابعة الأسرة ومساعدة ذكاء اصطناعي لا تتعدى صلاحية المستخدم ولا تتخذ قراراً تربوياً نهائياً.  
Enable every learner to follow an organized, measurable path that combines platform content, teacher interaction, family supervision, and AI assistance that stays inside the user’s permission and never makes a final educational decision.

مبادئ المصدر التي تبقى سارية: التعلم قبل عدد المشاهدات، مصدر بيانات واحد وصلاحيات خادمية، RTL/LTR، إطلاق متدرج، المعلم صاحب القرار التربوي، تقليل البيانات، وإمكانية إضافة مواد لاحقاً.  
Source principles that remain: mastery over view counts, one data source with server-side permissions, RTL/LTR, a staged release, the teacher as the educational decision maker, data minimization, and the ability to add subjects later.

---

## 3. أهداف العمل / Business objectives

| ID | العربية | English | المؤشر / Metric | الأفق |
|---|---|---|---|---|
| OBJ-01 | تفعيل التعلم | Activate learning | نسبة الحسابات التي تبدأ أول درس خلال 7 أيام من التفعيل | بعد Pilot |
| OBJ-02 | الاستمرارية | Retention | الاحتفاظ بعد 30 و90 يوماً على مستوى cohort | بعد 90 يوماً من الإطلاق |
| OBJ-03 | الإكمال | Completion | نسبة إكمال الوحدات والدورات حسب معيار الإكمال المعلن | مستمر |
| OBJ-04 | الإتقان | Mastery | فرق التقييم القبلي والبعدي على المهارة | حيث يوجد اختبار تحديد |
| OBJ-05 | جودة التدريس | Teaching quality | زمن أول تغذية راجعة ونسبة الواجبات المصححة خلال المهلة المحددة | P1 |
| OBJ-06 | رضا الأسرة | Family satisfaction | نتيجة استبيان ولي الأمر عن وضوح التقرير | P1 |
| OBJ-07 | الاستدامة | Commercial sustainability | التحويل من تجربة أو زيارة خطة إلى اشتراك، ونسبة التجديد، ونسبة الإلغاء | P1 |
| OBJ-08 | الموثوقية | Reliability | توافر شهري 99.5% خارج الصيانة المعلنة، كما في NFR-02 | من الإطلاق |

أرقام التحويل والاحتفاظ التجارية لا تُخترع هنا. تُثبت بعد القياس لأن المصدر لم يحددها.  
Commercial conversion and retention targets are not invented here. They are set after measurement because the source did not define them.

---

## 4. المستخدمون والشخصيات / Users and personas

كل شخصية لها حساب واحد بدور واحد، ما عدا الزائر. الشخص الحقيقي قد يملك أكثر من حساب.  
Each persona has one account and one role, except the visitor. A real person may own more than one account.

| ID | العربية | English | الهدف | القيد |
|---|---|---|---|---|
| PER-VIS | زائر | Visitor | فهم العرض والخطط والدورات | لا بيانات تعلم |
| PER-STU-M | طالب قاصر | Minor student | الدرس والواجب والتقدم | `minor=true` حتى حسم السن؛ دفعه عبر ولي مرتبط؛ تواصل مقيّد |
| PER-STU-A | طالب بالغ | Adult student | التعلم والاشتراك الذاتي | `minor=false`؛ يدفع عن نفسه |
| PER-PAR | ولي أمر | Parent | متابعة الأبناء والاشتراك | أبناء بروابط active فقط |
| PER-TEA | معلم المنصة | Platform teacher | التدريس والتصحيح والحصص | تكليفاته فقط؛ ليس بائعاً مستقلاً |
| PER-SUP | مشرف أكاديمي | Academic supervisor | جودة المحتوى والنتائج | المواد المكلف بها |
| PER-CNT | مدير محتوى | Content manager | الوسائط والترجمة | بلا نشر بلا اعتماد وبلا مالية |
| PER-SUPP | موظف دعم | Support agent | التذاكر | الحد الأدنى من الحقول |
| PER-FIN | مسؤول مالي | Finance officer | الخطط والمدفوعات والاسترداد | بلا درجات ولا محادثات AI |
| PER-ADM | مدير نظام | System administrator | المستخدمون والإعدادات والتدقيق | كل إجراء حساس مدقق؛ MFA |

شخصية مركّبة موثّقة لا كدور مدمج: «ولي أمر يدرس البرمجة» يملك حساب `ROLE-PAR` وحساب `ROLE-STU` بالبريد نفسه إن رغب، وكلمة مرور مستقلة، ودخول من البوابة المطابقة.  
A documented composite, not a merged role: “a parent who studies programming” holds a `ROLE-PAR` account and a `ROLE-STU` account, optionally with the same email, an independent password, and entry through the matching portal.

---

## 5. المشكلات والاحتياجات / Problems and needs

| ID | المشكلة | الاحتياج | من يشعر بها |
|---|---|---|---|
| NEED-01 | المحتوى التعليمي مبعثر بين فيديو بلا مسار وأدوات بلا متابعة | مسار واحد بمعيار إكمال وإتقان | الطالب وولي الأمر |
| NEED-02 | الأسرة لا ترى ماذا حدث هذا الأسبوع | تقرير تقدم وحضور وواجبات لابن مرتبط | ولي الأمر |
| NEED-03 | المعلم الخارجي في الأسواق المفتوحة يضعف ضبط الجودة | معلمون تابعون ومحتوى معتمد قبل النشر | المنصة والمشرف |
| NEED-04 | أداة ذكاء تعطي الجواب النهائي | تلميح وشرح مستند إلى محتوى معتمد | الطالب والمعلم |
| NEED-05 | حساب واحد بعدة أدوار يسرّب بيانات بين السياقات | حساب مستقل لكل دور وفحص خادمي | كل الأدوار |
| NEED-06 | الواجهات تُترجم للعربية بعد تصميم إنجليزي | عربي أصيل وRTL من البناء الأول | الطالب العربي وولي الأمر |
| NEED-07 | القاصر في منتج مفتوح المراسلة | قنوات تعليمية مراقبة وربط ولي أمر | الأسرة والمنصة |

---

## 6. عرض القيمة / Value proposition

للطالب: مسار واضح في البرمجة والرياضيات والفيزياء، يتابع تقدمه، ويحصل على تلميح لا على حل جاهز.  
For the student: a clear path in programming, mathematics, and physics, with visible progress and hints rather than finished answers.

لولي الأمر: رؤية محدودة بأبنائه المرتبطين، واشتراك مفهوم، وقناة مع موظف مخول لا مع غرباء.  
For the parent: a view limited to linked children, an understandable subscription, and a channel to authorized staff rather than strangers.

للمعلم: أدوات صف وتصحيح وحصة ضمن التكليف، مع مساعد مسودات لا ينشر شيئاً وحده.  
For the teacher: class, grading, and live tools inside the assignment, plus a draft copilot that publishes nothing by itself.

للمنصة: كتالوج معتمد، حقوق وصول منفصلة عن الدفع، وتدقيق على الصلاحيات والمال والمحتوى.  
For the platform: an approved catalog, access rights separated from payment, and audit on permissions, money, and content.

---

## 7. نموذج العمل / Business model

الإيراد في المرحلة الأولى هو دفع الكورس الكامل بالليرة السورية. الوصول إلى المحتوى المدفوع يتطلب Entitlement فعالاً لذلك الكورس. دفع كورس لا يفتح كورساً آخر. التسجيل Enrollment للكورس المدفوع يُنشأ عند تأكيد المالي، ويبقى مستقلاً عن سجل الدفعة. الاشتراك الشهري أو السنوي لكل المنصة مؤجل إلى المراجعة بعد المرحلة الأولى.  
Phase 1 revenue is payment for the full course in Syrian pounds. Paid content requires an active entitlement for that course. Paying for one course does not open another. Enrollment in the paid course is created when finance confirms, and it stays a separate record from the payment. A monthly or annual subscription for the whole platform waits for the review after phase 1.

مصادر حق الوصول:  
Sources of an entitlement:

| المصدر | العربية | English | يطلق وصولاً مدفوعاً؟ |
|---|---|---|---|
| ENT-FREE | محتوى مجاني منشور | Published free content | لا يحتاج اشتراكاً |
| ENT-SUB | دفع كورس كامل مؤكد | Confirmed full-course payment | نعم للكورس نفسه فقط بعد تأكيد المالي |
| ENT-TRIAL | تجربة محددة المدة | Time-boxed trial | حسب تعريف الخطة |
| ENT-COUPON | كوبون يغيّر السعر أو المدة | Coupon changing price or duration | لا يكفي وحده بلا تأكيد دفع أو منحة |
| ENT-GRANT | منحة إدارية بسبب مدون | Administrative grant with a reason | نعم، بلا دفعة |
| ENT-EXPIRED | منتهٍ أو ملغى | Expired or cancelled | لا |

المنصة لا تخزّن بيانات البطاقة. العميل يحوّل مبلغ الكورس بالليرة إلى حساب قبض، وقد يكون صاحبه في أوروبا. أي سعر بعملة أخرى يُحوَّل إلى الليرة بسعر يدخله المالي. لا يُفتح الكورس إلا بعد تأكيد المالي، فيُفتح الكورس كاملاً. الضرائب والاسترداد ما زالتا بحاجة إلى مراجعة قانونية، لا إلى ادعاء امتثال. تغيير نموذج البيع بعد المرحلة الأولى يُناقش معاً ولا يُبنى الآن.  
The platform does not store card data. The customer transfers the course amount in pounds to a receiving account, whose holder may be in Europe. Any price in another currency converts into pounds at a rate finance enters. The course opens only after finance confirms, and then the whole course opens. Tax and refunds still need a legal review, not a compliance claim. A change to the sales model after phase 1 is discussed together and is not built now.

---

## 8. نطاق المنتج / Product scope

داخل النطاق: الموقع العام، الهوية والدخول حسب الدور، الكتالوج الأكاديمي، مشغل الدروس، الحصص المباشرة، الصفوف، الواجبات والاختبارات، بوابات الطالب وولي الأمر والمعلم والإدارة، الاشتراك وحق الوصول، الإشعارات والدعم، التقارير، مساعد AI، والعربية والإنجليزية.  
In scope: the public site, role-based identity, the academic catalog, the lesson player, live classes, classes, assignments and assessments, the four portals, subscription and entitlement, notifications and support, reports, the AI assistant, and Arabic and English.

ترتيب الإطلاق يبقى ترتيب المصدر مع تعديل الهوية:  
Release order stays the source order, with the identity change applied:

| الأولوية | المحتوى | ملاحظة |
|---|---|---|
| P0 | حسابات بدور واحد، بوابات الدخول الأربع، موقع عام، مواد ودورات، بوابات الطالب والمعلم والإدارة، دروس مسجلة، تقدم، واجبات واختبارات أساسية، تقارير أساسية، لغتان، خصوصية وأمان، وربط ولي الأمر الأدنى إذا كان الطالب قاصراً | الربط الأدنى شرط حماية لا لوحة ولي الأمر الكاملة |
| P1 | لوحة ولي الأمر، الاشتراكات والدفع، الحصص المباشرة، إشعارات متقدمة، مراجعة المحتوى الكاملة، تقارير أوسع | — |
| P2 | AI Tutor المتقدم، توصيات تكيفية، محرر كود معزول، رياضيات تفاعلية، محاكاة فيزياء، شهادات داخلية | الاعتماد الحكومي يبقى خارج النطاق |

حماية القاصر ليست تحسين P2. قيود التسجيل والتواصل والـ AI للقاصر تبدأ مع أول حساب قاصر حتى لو تأخرت لوحة الولي الكاملة.  
Child protection is not a P2 enhancement. Registration, communication, and AI limits for a minor start with the first minor account even if the full parent dashboard waits.

---

## 9. خارج النطاق / Out of scope

| ID | خارج النطاق | السبب |
|---|---|---|
| OUT-01 | سوق مفتوح لمعلمين مستقلين | المصدر: المعلمون تابعون |
| OUT-02 | تطبيقات جوال أصلية | المصدر: ويب متجاوب أولاً |
| OUT-03 | شهادات اعتماد حكومي | المصدر: خارج MVP؛ الشهادة الداخلية P2 |
| OUT-04 | شبكة اجتماعية عامة أو رسائل خاصة مفتوحة للقاصرين | حماية |
| OUT-05 | تشغيل أكواد بلا عزل | أمان؛ أداة البرمجة المعزولة P2 |
| OUT-06 | تبديل الدور داخل الجلسة | DEC-IAM-001 |
| OUT-07 | اختيار الدور الإداري من شاشة الدخول | يمنع التصعيد |
| OUT-08 | تخزين رقم البطاقة | FR-BIL-06 |
| OUT-09 | قرار رسوب أو عقوبة يتخذه AI وحده | FR-AI-09 وBR-011 |

---

## 10. وحدات المنتج / Product modules

| ID | الوحدة | ماذا تملك | لا تملك |
|---|---|---|---|
| MOD-PUB | الموقع العام | التعريف والكتالوج والخطط والتسجيل | بيانات التعلم |
| MOD-AUTH | الهوية والدخول | الحساب بدور واحد، الجلسة، MFA الإدارة، الدعوة | تبديل الدور |
| MOD-FAM | الأسرة | الربط والموافقة بين حسابين | رؤية أبناء غير مرتبطين |
| MOD-CAT | الكتالوج | مادة، مرحلة، مهارة، مسار، دورة، وحدة، درس | النشر بلا اعتماد |
| MOD-LRN | التعلم | التسجيل، التقدم، الإكمال | اعتبار الفيديو إتقاناً |
| MOD-LIVE | الحصص | الجدولة، الأهلية، الحضور | التسجيل الصوتي بلا سياسة |
| MOD-CLS | الصفوف | الصف والتكليف والعضوية | رؤية معلم خارج تكليفه |
| MOD-AST | التقييم | بنك الأسئلة، الاختبار، الواجب، المشروع | تعديل درجة بلا حدث |
| MOD-BIL | الاشتراك والوصول | خطة، دفعة، فاتورة، كوبون، Entitlement | مساواة الدفع بالتسجيل |
| MOD-COM | التواصل | إشعارات، قوالب، تذاكر، رسائل نطاق | رسائل خاصة مفتوحة |
| MOD-AI | المساعد | شرح، تلميح، توصية، مسودة معلم | الحل النهائي حيث التلميح أنسب، والدرجة المخترعة |
| MOD-ADM | الإدارة | المستخدمون، الإعدادات، التدقيق، المنح | عمل بلا سجل |

---

## 11. الرحلات / User journeys

التفصيل والحالات الاستثنائية في وثيقة الرحلات. هنا فهرس الاعتماد.  
Detail and exceptions are in the journeys document. This is the approval index.

| ID | الرحلة | الدور | الأولوية |
|---|---|---|---|
| JRN-AUTH-001 | دخول حسب البوابة وفتح الجلسة المطابقة | كل الحسابات | P0 |
| JRN-AUTH-002 | بوابة خاطئة أو حساب موقوف أو قفل محاولات | كل الحسابات | P0 |
| JRN-AUTH-003 | دعوة معلم أو موظف ثم MFA | TEA والإدارة | P0 |
| JRN-VIS-001 | زائر يفهم العرض ويفتح تسجيلاً | زائر | P0 |
| JRN-STU-001 | إنشاء حساب طالب والتحقق | STU | P0 |
| JRN-STU-002 | طالب عائد يكمل درساً | STU | P0 |
| JRN-PAR-001 | ولي أمر ينشئ حسابه ويربط ابناً | PAR + STU | P0 للربط الأدنى، P1 للوحة |
| JRN-BIL-001 | اشتراك حتى Entitlement | PAR أو STU بالغ | P1 |
| JRN-LRN-001 | التحاق بدورة | STU | P0 |
| JRN-LRN-002 | مشاهدة درس مسجل | STU | P0 |
| JRN-LIVE-001 | حضور حصة | STU + TEA | P1 |
| JRN-AST-001 | واجب من الإنشاء حتى النشر | TEA + STU | P0 أساسي |
| JRN-GRD-001 | مراجعة الدرجات | STU، PAR في P1، TEA | P0 / P1 |
| JRN-TEA-001 | بناء دورة وإرسالها للمراجعة | TEA + SUP | P0 مسودة، P1 اعتماد كامل |
| JRN-TEA-002 | إدارة حصة مباشرة | TEA | P1 |
| JRN-ADM-001 | إنشاء حساب موظف وتدقيق الصلاحية | ADM | P0 |
| JRN-AI-001 | سؤال المساعد والإبلاغ | STU | P2 للتوسع، حد أدنى للسلامة يُصمم مع أول تفعيل |

---

## 12. أولوية الميزات / Feature priority

| الميزة | P0 | P1 | P2 |
|---|---|---|---|
| دخول البوابات الأربع وحساب بدور واحد | نعم | — | — |
| MFA للإدارة ودعوة المعلم والموظف | نعم | — | — |
| موقع عام وكتالوج منشور | نعم | — | — |
| مشغل درس وتقدم | نعم | — | — |
| واجب واختبار أساسيان | نعم | بنك أسئلة كامل وتحليل | — |
| لوحة معلم وصفوفه | نعم | — | — |
| لوحة إدارة المستخدمين والمحتوى | نعم | ماليات وتذاكر متقدمة | Feature flags التشغيلية |
| ربط قاصر بولي | نعم كشرط تفعيل القدرات الحساسة | لوحة المتابعة الكاملة | انتقال سن الرشد |
| اشتراك ودفع ومنح إداري | منح إداري داخلي للتجربة | نعم للعموم | اشتراك عائلي |
| حصص مباشرة | — | نعم بلا تسجيل حتى تُعتمد السياسة | تسجيل حسب السياسة |
| AI Tutor وتوصيات وأدوات مواد | — | — | نعم مع حوكمة |

---

## 13. تعريف MVP / MVP definition

MVP هو P0 القابل للتجربة الداخلية ثم Pilot. يُعد مكتملاً عندما:

- يستطيع الزائر قراءة العرض العام بالعربية والإنجليزية.
- يستطيع الطالب وولي الأمر إنشاء حسابين مستقلين والتحقق منهما.
- لا يستطيع أحد إنشاء حساب معلم أو إدارة من التسجيل العام.
- الدخول من بوابة لا يفتح بوابة أخرى.
- موظف الإدارة لا يحصل على جلسة قبل MFA.
- الطالب يرى دورة منشورة مسموحاً بها، يكمل درساً، ويعود إلى موضع المشاهدة من جهاز آخر.
- المعلم يرى طلاب تكليفه فقط، وينشئ واجباً، ويصحح نتيجة كحدث.
- المحتوى غير المعتمد لا يظهر للطالب.
- القاصر لا يشتري بنفسه ولا يفتح رسائل خاصة خارج القناة المراقبة.
- الصلاحيات مرفوضة من الخادم بـ 403.
- الواجهات الأساسية تحقق WCAG 2.2 AA على مسارات P0، وRTL/LTR بلا قص.

MVP is complete when those conditions hold. Payment, live classes, the full parent dashboard, and advanced AI are P1 or P2 as listed above. An administrative entitlement grant may be used in the pilot so learning can be tested before the payment provider is chosen.

---

## 14. الإصدارات اللاحقة / Future releases

| الإصدار | يضيف | لا يعيد فتح |
|---|---|---|
| R1 = P0 | الأساس في القسم 13 | سوق المعلمين، تبديل الأدوار |
| R2 = P1 | ولي الأمر، الفوترة، الحصص، الإشعارات، المراجعة، تقارير أوسع | اختيار مزود داخل الواجهة |
| R3 = P2 | AI المتقدم، أدوات المواد المعزولة، الشهادة الداخلية | الاعتماد الحكومي |
| لاحق | مواد جديدة، اشتراك عائلي، تطبيق جوال، MFA للمعلم | تغيير اسم العلامة |

---

## 15. مؤشرات النجاح / Success metrics

تعريفات المصدر الملزمة:  
Binding source definitions:

- المستخدم النشط: حدث تعلم ذو معنى، وليس تسجيل الدخول وحده.
- إكمال الدرس: استيفاء معيار الإكمال المعرّف لذلك الدرس.
- إكمال الدورة: استيفاء كل المتطلبات المعلنة.
- الإتقان: أدلة متعددة على المهارة، لا اختبار واحد فقط.
- الاحتفاظ: cohort وفترة محددة.
- الإيراد: فصل إجمالي المدفوعات عن الصافي والاستردادات والضرائب.

| ID | المقياس | تعريف القياس | هدف رقمي |
|---|---|---|---|
| MET-01 | زمن أول درس | من تفعيل الحساب إلى أول حدث إكمال نشاط | خلال 7 أيام، بلا نسبة مستهدفة بعد |
| MET-02 | استعادة التقدم | جهاز ثانٍ يعرض آخر موضع خلال جلسة صحيحة | 100% لحالات P0 المقبولة |
| MET-03 | رفض الوصول الخاطئ | طلب بلا Entitlement أو بدور خاطئ | 0 أجسام بيانات ناجحة في اختبارات الصلاحيات |
| MET-04 | سلامة النشر | محتوى غير Approved ظاهر لطالب | 0 |
| MET-05 | التوافر | دقائق التشغيل الشهرية خارج الصيانة المعلنة | 99.5% |
| MET-06 | سلامة AI | رد بلا زر إبلاغ أو يكشف بيانات حساب آخر | 0 عند التفعيل |

---

## 16. قواعد العمل / Business rules

| ID | القاعدة |
|---|---|
| BR-001 | المحتوى المدفوع يحتاج Entitlement فعالاً. المجاني المنشور مستثنى. |
| BR-002 | Enrollment مستقل عن Subscription وعن Entitlement. |
| BR-003 | المعلم لا ينشر محتوى نهائياً قبل الاعتماد. |
| BR-004 | لكل محتوى منشور إصدار ومراجع وتاريخ. |
| BR-005 | ولي الأمر يرى الأبناء المرتبطين بعلاقة موثقة فقط. |
| BR-006 | انتقال صلاحية الأسرة عند البلوغ مؤجل إلى DEC-FAM-AGE. لا نقل تلقائي صامت. |
| BR-007 | الدرجة التاريخية لا تُمسح. التصحيح حدث جديد. |
| BR-008 | قواعد التأخير والمحاولات ظاهرة قبل بدء النشاط. |
| BR-009 | التخزين UTC والعرض بمنطقة المستخدم. |
| BR-010 | مشاهدة الفيديو ليست إثبات إتقان. |
| BR-011 | AI لا يتجاوز صلاحية المستخدم ولا يصدر قراراً عالي الأثر وحده. |
| BR-012 | بيانات الطالب لا تُستخدم لتدريب نموذج عام بلا أساس قانوني وموافقة. السوق سوريا مع مستخدمين في أوروبا، وهذا الأساس غير مدعى بعد. |
| BR-013 | تسجيل الحصة يحتاج سياسة وموافقة واحتفاظاً. الافتراضي عدم التسجيل. |
| BR-014 | الاشتراك لا يُفعَّل بعودة المتصفح. يلزم تأكيد خادمي. |
| BR-015 | Webhooks موقّعة ومعالجة بمنع التكرار. |
| BR-016 | الاسترداد والضرائب والإلغاء تتبع قانون السوق والمزود. |
| BR-017 | الحذف يوازن حق المستخدم مع الاحتفاظ القانوني بالفواتير. |
| BR-018 | حساب القاصر إعدادات خصوصية أشد افتراضياً. |
| BR-019 | الحساب دور واحد. لا جلسة متعددة الأدوار. أُضيفت بسبب DEC-IAM-001. |
| BR-020 | الاستعادة وتسجيل الدخول مربوطان بالبوابة المختارة حتى لا تُستبدل كلمة مرور حساب الدور الآخر. |

---

## 17. التبعيات / Dependencies

| ID | التبعية | النوع | يحجب |
|---|---|---|---|
| DEP-01 | مراجعة قانونية لسوريا مع مستخدمين في أوروبا وأطفال من سن 5 | قرار | الإطلاق القانوني، لا هيكل الحساب |
| DEP-02 | إدخال المالي لسعر تحويل كل عملة مقبولة إلى الليرة | تشغيلي | نشر سعر بعملة أجنبية. سعر مكتوب أصلاً بالليرة لا يُحجب |
| DEP-03 | مزود فيديو بروابط موقعة | خارجي غير مختار | الدرس المسجل في الإنتاج |
| DEP-04 | مزود بث | خارجي غير مختار | الحصص الحية |
| DEP-05 | بريد أو SMS للتحقق | خارجي غير مختار | تفعيل الحساب |
| DEP-06 | خدمة MFA / TOTP | مكوّن | جلسة الإدارة |
| DEP-07 | تخزين ملفات متوافق مع S3 | توصية مصدر | الواجبات والوسائط |
| DEP-08 | نموذج AI ومصادر معتمدة | P2 | المساعد |
| DEP-09 | محتوى معتمد لكل مادة | تشغيلي | Pilot |
| DEP-10 | مراجعة أمنية قبل الإطلاق | عملية | الإطلاق |

---

## 18. المخاطر / Risks

السجل الكامل في وثيقة القرارات، RSK-01 إلى RSK-18. السوق والسن حُسما: سوريا مع مستخدمين في أوروبا، ومن 5 إلى 40. أعلى ما بقي: مراجعة قانونية عبر الحدود، تسريب الصلاحيات، ومساعد يعطي الجواب.  
The full register is in the decisions document, RSK-01 through RSK-18. Market and age are settled: Syria with users in Europe, and ages 5 through 40. What remains highest is a cross-border legal review, permission leaks, and an assistant that gives the answer.

---

## 19. الافتراضات / Assumptions

| ID | الافتراض | إن ثبت خطؤه |
|---|---|---|
| ASM-01 | أول عميل هو الويب المتجاوب لا تطبيق متجر | يُفتح مشروع جوال خارج هذه المواصفة |
| ASM-02 | السن المؤكد 5–40. دون 18 قاصر منتج. دون 13 لا يستخدم AI في الإنتاج حتى DEC-AI-RET ولا يدفع بنفسه | لو تغيّر حد البلوغ تُراجع الشرائح |
| ASM-03 | البريد فريد داخل الدور لا عبر كل الأدوار | يُكسر نموذج الحسابين |
| ASM-04 | Pilot يمكنه العمل بمنحة إدارية قبل الدفع | يتأخر اختبار التعلم |
| ASM-05 | اعتماد المشرف يكفي للنشر | يُضاف معتمد ثانٍ إذا تغيّر DEC-CMS-002 |
| ASM-06 | الخطّان متاحان للتضمين في الويب. الترخيص يُراجع من ملفات الخط عند البناء ولا يُفترض أنه تصريح قانوني مكتمل | يُستبدل الخط وفق قسم الهوية |

---

## 20. القرارات المفتوحة / Open decisions

لا تُغلق هنا، وتُناقش بعد المرحلة الأولى لا أثناء بنائها: DEC-LIVE-001، DEC-CNT-001، DEC-CER-001، DEC-VND-001 للفيديو والبث، DEC-AI-RET، DEC-MFA-TEA، DEC-FAM-AGE، والاشتراك الشهري أو العائلي. المغلقة للمرحلة الأولى: DEC-MKT-001 وDEC-AGE-001 وDEC-PAY-001 وDEC-CUR-001 وDEC-PLAN-001 وDEC-PHASE-001.  
They stay open and are discussed after phase 1, not during its build: DEC-LIVE-001, DEC-CNT-001, DEC-CER-001, DEC-VND-001 for video and live streaming, DEC-AI-RET, DEC-MFA-TEA, DEC-FAM-AGE, and a monthly or family subscription. Closed for phase 1: DEC-MKT-001, DEC-AGE-001, DEC-PAY-001, DEC-CUR-001, DEC-PLAN-001, and DEC-PHASE-001.

---

## 21. كتالوج الميزات / Feature catalog

كل ميزة تشير إلى متطلبات SRS. القبول هنا منتجي، والاختبار التفصيلي في وثيقة القبول.  
Each feature points at SRS requirements. Acceptance here is product-level; detailed tests are in the acceptance document.

### FEAT-AUTH-01 الدخول حسب البوابة / Portal login

| الحقل | العربية | English |
|---|---|---|
| الهدف | منع اختلاط الأدوار وإثبات هوية الحساب | Keep roles apart and prove the account |
| القيمة | المستخدم يصل إلى عمله فقط | The user reaches only their own work |
| الدور | كل الحسابات | All accounts |
| الوصف | اختيار بوابة ثم معرف وكلمة مرور. التحقق ضد دور تلك البوابة. الإدارة تكمل MFA. | Choose a portal, then identifier and password. Verification uses that portal’s roles. Staff complete MFA. |
| الشروط | الحساب مفعّل. الدعوة مستهلكة للمعلم والإدارة. | Account activated. Invite consumed for teachers and staff. |
| التدفق | SCR-AUTH-001 ثم جلسة ثم الصفحة الرئيسية للدور | SCR-AUTH-001, then a session, then the role home |
| البدائل | بيانات خاطئة؛ بوابة خاطئة؛ إيقاف؛ قفل؛ MFA ناقص؛ جلسة منتهية | Wrong credentials; wrong portal; suspension; lockout; incomplete MFA; expired session |
| النتيجة | جلسة بدور واحد أو رفض بلا تسريب | A single-role session or a rejection without leakage |
| الأولوية | P0 | P0 |
| الاعتماد | DEC-IAM-001، FR-AUTH-004 … 021 | Same |
| القبول | لا جلسة إذا اختلف الدور عن البوابة. 403 لرابط بوابة أخرى. MFA قبل جلسة الإدارة. | No session when the role does not match the portal. 403 for another portal’s URL. MFA before a staff session. |

المتطلبات: FR-AUTH-001 … FR-AUTH-030. الرحلة: JRN-AUTH-001، JRN-AUTH-002، JRN-AUTH-003.  
Requirements: FR-AUTH-001 through FR-AUTH-030. Journeys: JRN-AUTH-001, JRN-AUTH-002, JRN-AUTH-003.

### FEAT-AUTH-02 التسجيل والدعوة / Registration and invite

التسجيل العام مغلق. مدير النظام ينشئ حساب الطالب وولي الأمر والأستاذ، والدور يُقفل عند الإنشاء. حسابات الإدارة الأخرى تبقى بدعوة. الحساب الذي ينشئه المدير فعال ويمكنه الدخول من بوابته.  
Public registration is closed. The system administrator creates the student, parent, and teacher accounts, and the role is locked at creation. Other staff accounts stay invite-only. An account the administrator creates is active and can sign in through its portal.

الشروط: موافقة على الإصدار الحالي من الشروط، والتحقق من الوسيلة. البديل: بريد مكرر داخل الدور نفسه، رمز منتهٍ، دعوة مستهلكة.  
Preconditions: consent to the current terms version and contact verification. Alternatives: duplicate email inside the same role, expired code, consumed invite.

النتيجة: حساب غير قادر على التعلم الحساس أو الإدارة قبل التفعيل. الأولوية P0. الاعتماد FR-AUTH-001 وFR-AUTH-007 وFR-AUTH-018.  
Result: an account that cannot use sensitive learning or admin capability before activation. Priority P0. Depends on FR-AUTH-001, FR-AUTH-007, and FR-AUTH-018.

القبول: طلب تسجيل بدور معلم من الواجهة العامة يُرفض. الدعوة لا تُنشئ دوراً غير الدور المكتوب فيها.  
Acceptance: a public registration request for a teacher role is rejected. An invite cannot create a role other than the role written on it.

### FEAT-FAM-01 الربط الأسري / Family link

الهدف حماية القاصر وقصر رؤية الولي. القيمة تقرير صادق عن ابن مرتبط. الدوران حسابان: PAR وSTU.  
The objective is minor protection and a parent view limited to linked children. The value is an honest report about a linked child. The two roles are two accounts: PAR and STU.

التدفق: دعوة أو رمز، موافقة الطرفين، حفظ مصدر العلاقة وإصدار الموافقة والوقت. الإلغاء ممكن. القاصر لا يلغي الربط وحده.  
Flow: invite or code, consent from both sides, store the relationship source, consent version, and time. Revocation is possible. A minor does not revoke a link alone.

البديل: رمز منتهٍ، حساب ليس طالباً، حساب ليس ولياً، محاولة قراءة ابن بلا رابط. النتيجة API يرفض القراءة. الأولوية: الربط الأدنى P0 للقاصر، اللوحة P1.  
Alternatives: expired code, a non-student account, a non-parent account, a read of a child without a link. Result: the API refuses the read. Priority: minimum link is P0 for minors; the dashboard is P1.

القبول: FR-FAM-004 يفشل الاختبار إذا أعاد بيانات ابن بلا علاقة `active`.  
Acceptance: FR-FAM-004 fails the test if it returns a child’s data without an `active` relationship.

### FEAT-CAT-01 الكتالوج ودورة الحياة / Catalog and lifecycle

الهيكل: Subject → Stage/Level → Skill → Learning Path → Course → Module → Lesson → Activity. الدرس يرتبط بأكثر من مهارة وأكثر من مسار.  
Structure: Subject → Stage/Level → Skill → Learning Path → Course → Module → Lesson → Activity. A lesson can belong to more than one skill and more than one path.

حالات المحتوى: Draft، In Review، Changes Requested، Approved، Published، Archived. الطالب يرى Published فقط. النشر من Approved فقط.  
Content states: Draft, In Review, Changes Requested, Approved, Published, Archived. Students see Published only. Publish is allowed only from Approved.

الأولوية P0 للكتالوج والدروس. الاعتماد FR-CMS-001 … 008 وDEC-CMS-001.  
Priority P0 for catalog and lessons. Depends on FR-CMS-001 through 008 and DEC-CMS-001.

القبول: لا يظهر درس بلا معيار إكمال وأهداف في حالة Published. النسخة العربية والإنجليزية لكل منهما حالة ترجمة.  
Acceptance: a Published lesson without completion criteria and objectives cannot exist. Arabic and English each have a translation state.

### FEAT-LRN-01 التعلم والتقدم / Learning and progress

الطالب يلتحق حسب الأهلية وحق الوصول. النظام يحفظ آخر موضع ويعيد عرضه على جهاز آخر، ويعالج التعارض بآخر حدث صالح مع إظهار وقت الحفظ. الفيديو وحده لا يكمل الدرس إذا كان المعيار يتطلب نشاطاً.  
The student enrolls according to eligibility and entitlement. The system stores the last position and restores it on another device, resolving conflicts with the latest valid event and showing save time. Video alone does not complete a lesson when the criterion requires an activity.

الأولوية P0. الاعتماد BR-001 وBR-010 وFR-LRN-001 … 008.  
Priority P0. Depends on BR-001, BR-010, and FR-LRN-001 through 008.

القبول: جهاز ثانٍ لحساب الطالب نفسه يرى الموضع. حساب آخر لا يراه. محتوى بلا Entitlement يعيد 403.  
Acceptance: a second device on the same student account sees the position. Another account does not. Content without an entitlement returns 403.

### FEAT-AST-01 الواجبات والاختبارات / Assignments and assessments

أنواع الأسئلة في المصدر: اختيار متعدد، صح/خطأ، مقالي، رقمي، مطابقة، ترتيب، ملف، معادلة، وكود. P0 يثبت الاختيار المتعدد وصح/خطأ والمقالي القصير والرقمي. باقي الأنواع تتبع في P1 حتى لا يُدّعى اكتمال محرر معادلات أو كود معزول في MVP.  
Source question types: multiple choice, true/false, essay, numeric, matching, ordering, file, equation, and code. P0 locks multiple choice, true/false, short essay, and numeric. The other types follow in P1 so the MVP does not pretend to include an equation editor or a sandboxed code runner.

الاختبار له وقت ومحاولات ودرجة نجاح وسياسة إظهار النتيجة. الحفظ التلقائي يظهر حالته. انقطاع الشبكة لا يضيع آخر حفظ ناجح. التصحيح الآلي للمغلق، واليدوي للمقالي، ومسودة AI لا تُنشر وحدها.  
An assessment has time, attempts, a pass mark, and a result-release policy. Autosave shows its state. A network drop does not lose the last successful save. Closed items can be auto-graded; essays are manual; an AI draft is never published alone.

القبول: قواعد المحاولات والتأخير ظاهرة قبل البدء. كل محاولة تحتفظ بإصدار الاختبار.  
Acceptance: attempt and lateness rules are visible before start. Every attempt keeps the assessment version.

### FEAT-LIVE-01 الحصص المباشرة / Live classes

P1. الجلسة مرتبطة بصف أو دورة، بوقت UTC ظاهر بمنطقة المستخدم، ومدة وسعة. الدخول يتحقق من التسجيل وحق الوصول. الحضور يسجل دخولاً وخروجاً. التعديل بسبب إلزامي. الدردشة للقاصر داخل الجلسة مراقبة ويمكن إغلاقها. التسجيل الإعلامي متوقف حتى DEC-LIVE-001.  
P1. A session is tied to a class or course, with UTC time shown in the user’s zone, plus duration and capacity. Join checks enrollment and entitlement. Attendance records join and leave. A correction requires a reason. Minor chat inside the session is supervised and can be disabled. Media recording stays off until DEC-LIVE-001.

مزود البث غير مختار. الواجهة تعتمد عقداً محايداً: غرفة خاصة، مضيف، وطرد عند انتهاء الأهلية.  
The streaming vendor is not selected. The interface depends on a neutral contract: a private room, a host, and removal when eligibility ends.

### FEAT-BIL-01 الاشتراك وحق الوصول / Subscription and entitlement

في المرحلة الأولى لكل كورس سعر واحد يغطي الكورس كاملاً، ويُحفظ المبلغ المستحق بالليرة السورية. إن أُدخل السعر بعملة أخرى يُحوَّل إلى الليرة بسعر المالي الساري، ويُحفظ السعر المطبق مع العملية. العميل يحوّل إلى حساب قبض، ومنها حسابات أشخاص في أوروبا، ثم يرسل المرجع. التأكيد المالي يفتح كل دروس ذلك الكورس وينشئ التحاق الطالب به فقط.  
In phase 1 each course has one price covering the full course, and the amount due is stored in Syrian pounds. If the price is entered in another currency, it converts into pounds at finance’s active rate, and the applied rate is stored with the payment. The customer transfers to a receiving account, including accounts of people in Europe, then submits the reference. Finance confirmation opens every lesson of that course and enrolls the student in that course only.

الكوبون يغيّر المبلغ ولا يصنع وصولاً إذا لم يُؤكد التحويل، إلا إذا كان الكوبون منحة 100% للكورس نفسه. لا بيع لدرس منفرد في هذه المرحلة.  
A coupon changes the amount and does not create access if the transfer is not confirmed, unless the coupon is a 100% grant for that same course. A single lesson is not sold in this phase.

الأولوية: دفع الكورس ضمن المرحلة الأولى بعد تأكيد المالي. منحة الإدارة متاحة للتجربة. القاصر لا يدفع بنفسه. تغيير هذا النموذج يُؤجل إلى المراجعة المشتركة بعد المرحلة الأولى.  
Priority: course payment is part of phase 1 after finance confirmation. An administrative grant is available for the pilot. A minor does not pay. Changing this model waits for the joint review after phase 1.

### FEAT-COM-01 الإشعارات والدعم والرسائل / Notifications, support, and messages

مركز إشعارات داخل التطبيق، وقوالب عربية وإنجليزية، وسجل إرسال وفشل. التذكرة لها تصنيف وإسناد وحالة ورقم متابعة. رسائل المعلم ضمن التكليف فقط. لا رسائل خاصة مفتوحة بين الطلاب. ولي الأمر يراسل موظفاً مخولاً.  
An in-app notification center, Arabic and English templates, and a send/failure log. A ticket has a category, assignee, state, and reference number. Teacher messages stay inside the assignment scope. There is no open private messaging between students. A parent messages authorized staff.

### FEAT-AI-01 مساعد التعلم / Learning assistant

الخدمات: شرح، تلميح قبل الحل، توصية بسبب، مسودة للمعلم، ومؤشرات مجمعة للمشرف. المساعد مرتبط بالدرس والمهارة ويستند إلى محتوى معتمد. يُظهر عدم اليقين ولا يخترع مصدراً أو درجة. يوجد إبلاغ. يمكن تعطيله. لا يُستخدم للقاصر في الإنتاج قبل DEC-AI-RET.  
Services: explanation, a hint before the solution, a recommendation with a reason, a teacher draft, and aggregated indicators for supervisors. The assistant is bound to the lesson and skill and grounded in approved content. It shows uncertainty and does not invent a source or a grade. Reporting exists. It can be disabled. It is not used for minors in production before DEC-AI-RET.

الأولوية P2 للتفعيل الواسع. تصميم الشاشة والحدود جزء من هذه المواصفة حتى لا يُضاف لاحقاً كقناة بلا ضوابط.  
Priority P2 for broad activation. The screen and the boundaries are part of this specification so the channel is not added later without controls.

### FEAT-ADM-01 الإدارة / Administration

مدير النظام ينشئ الدعوات، يوقف الحسابات، يمنح Entitlement، ويدير الإعدادات والأعلام والتدقيق. المالي يدير الخطط والمدفوعات. المشرف يراجع المحتوى. الدعم يعالج التذاكر. كل تصدير حساس يُسجل.  
The system administrator creates invites, suspends accounts, grants entitlements, and manages settings, flags, and audit. Finance manages plans and payments. Supervisors review content. Support handles tickets. Every sensitive export is logged.

القبول: موظف دعم يفتح مسار الدرجات فيُرفض. موظف مالي يفتح محادثة AI فيُرفض. مدير نظام يغيّر دوراً بعد التفعيل فيُرفض ويُوجَّه إلى إغلاق الحساب ودعوة جديدة.  
Acceptance: a support agent opening the grades path is refused. A finance officer opening an AI conversation is refused. A system administrator changing a role after activation is refused and directed to close the account and issue a new invite.

---

## 22. تتبع الميزات إلى المصدر / Feature trace to the source

| الميزة | مصدر لم يُحذف |
|---|---|
| FEAT-AUTH-01 | FR-IAM-03، FR-IAM-05، UC-002، وأُلغي UC-006 |
| FEAT-AUTH-02 | FR-IAM-01، FR-IAM-02، FR-IAM-06، UC-001، UC-042 |
| FEAT-FAM-01 | FR-FAM-01 … 06، UC-005، BR-005، BR-006، BR-018 |
| FEAT-CAT-01 | FR-CMS-01 … 08، UC-013 … 015، UC-041، UC-049 |
| FEAT-LRN-01 | FR-LRN-01 … 08، UC-007 … 011، BR-010 |
| FEAT-AST-01 | FR-AST-01 … 10، UC-018 … 025، UC-036، UC-037 |
| FEAT-LIVE-01 | FR-LIVE-01 … 08، UC-012، UC-033 … 035، UC-044 مكانه في AI |
| FEAT-BIL-01 | FR-BIL-01 … 09، UC-009، UC-028 مكانه AI، UC-039 … 040، BR-014 … 017 |
| FEAT-COM-01 | FR-COM-01 … 07، UC-026، UC-027، UC-030، UC-046، UC-047 |
| FEAT-AI-01 | FR-AI-01 … 10، UC-028، UC-045، UC-046 للإشعار |
| FEAT-ADM-01 | FR-ADM-01 … 09، UC-016، UC-017، UC-031 … 032، UC-042، UC-048، UC-050 |
