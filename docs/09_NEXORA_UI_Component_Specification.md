# NEXORA — مواصفة المكونات
# NEXORA — UI Component Specification

المعرف: DOC-CMP. الإصدار 1.0.  
ID: DOC-CMP. Version 1.0.

كل مكوّن: الغرض، التركيب، الحالات، لوحة المفاتيح، والمنع. الأسماء من DOC-DS.  
Each component lists purpose, composition, states, keyboard behavior, and denial rules. Names come from DOC-DS.

حالات مشتركة ما لم يُستثنَ مكوّن: Default، Hover على المؤشر، Focus بحلقة 2 بكسل `#2563EB` وإزاحة 2، Active، Selected، Disabled، Loading، Success، Error.  
Shared states unless a component opts out: Default, Hover on a pointer, Focus with a 2 px `#2563EB` ring and 2 px offset, Active, Selected, Disabled, Loading, Success, Error.

---

## 1. nexora/action/button

الغرض: تنفيذ أمر واحد مفهوم من نص الزر لا من الأيقونة وحدها.  
Purpose: run one command that is understandable from the button text, not from an icon alone.

التركيب: تسمية، وأيقونة اختيارية بعد النص أو قبله حسب الاتجاه المنطقي، وحالة انشغال. الارتفاع 44، الحشوة الأفقية 16.  
Composition: a label, an optional icon placed at the logical end or start, and a busy state. Height 44, horizontal padding 16.

| الحالة | المظهر |
|---|---|
| Default | حسب النوع في DOC-DS |
| Hover | Primary يغمق إلى `#1D4ED8`. Secondary يملأ `#F8FAFC` |
| Focus | حلقة |
| Active | إزاحة 1 بكسل |
| Disabled | نص `#94A3B8` وخلفية `#F1F5F9` وبلا حدث |
| Loading | المؤشر مع الإبقاء على التسمية لقارئ الشاشة عبر `aria-busy` |
| Success | لا يتحول الزر إلى أخضر. النجاح رسالة Alert |
| Error | لا يتحول إلى أحمر إلا زر Danger |

لوحة المفاتيح: Enter وSpace. إذا كان `type=submit` فـ Enter داخل النموذج يفعّله.  
Keyboard: Enter and Space. If `type=submit`, Enter inside the form activates it.

المنع: زر واحد Primary في المنطقة. لا زر «ادخل كدور آخر».  
Denial: one Primary button in the region. No “enter as another role” button.

## 2. nexora/form/text-field

الغرض: إدخال نص قصير. التركيب: label مرتبط بـ `for`، input، hint، error.  
Purpose: short text. Composition: a label tied with `for`, the input, a hint, and an error.

التحقق يظهر بعد المغادرة أو بعد إرسال فاشل، لا عند كل حرف إلا قاعدة كلمة المرور الحية في التسجيل.  
Validation appears after blur or a failed submit, not on every key except the live password rule on registration.

خطأ: `aria-invalid=true` و`aria-describedby` يشير إلى نص الخطأ.  
Error: `aria-invalid=true` and `aria-describedby` points at the error text.

## 3. nexora/form/password-field

يمتد من text-field ويزيد زر إظهار/إخفاء باسم نصي «إظهار كلمة المرور». لا يُسجّل في التحليلات.  
Extends text-field and adds a show/hide button named “Show password.” It is not written to analytics.

## 4. nexora/auth/portal-card

الغرض: اختيار بوابة واحدة في SCR-AUTH-001. التركيب: أيقونة، اسم، وصف سطر. الدور `radio` داخل `radiogroup`.  
Purpose: choose one portal on SCR-AUTH-001. Composition: icon, name, one-line description. The role is `radio` inside a `radiogroup`.

| الحالة | المظهر |
|---|---|
| Default | سطح أبيض وحد `#E2E8F0` |
| Hover | shadow.sm |
| Focus | حلقة |
| Selected | حد `#2563EB` وخلفية `#EFF6FF` و`aria-checked=true` |
| Disabled | لا تُعطّل البوابات الأربع |
| Loading | البطاقة تبقى محددة والحقول هي المشغولة |
| Error | لا تلوّن البطاقات بالأحمر؛ الخطأ في alert النموذج |

الأسهم تنقل الاختيار. لا يمكن تحديد بطاقتين.  
Arrow keys move the selection. Two cards cannot be selected.

## 5. nexora/form/select

قائمة مغلقة للدعوة الإدارية والفلاتر. لا تُستخدم لاختيار دور الداخل على SCR-AUTH-001. لوحة المفاتيح: الأسهم وEnter وEscape وكتابة للقفز.  
A closed list for staff invites and filters. It is not used to pick a login role on SCR-AUTH-001. Keyboard: arrows, Enter, Escape, and type-ahead.

## 6. nexora/data/card

غرض: تجميع معلومة وفعل. إذا كانت البطاقة كلها قابلة للنقر فلا يوجد زر داخلي ثانٍ بنفس الوجهة.  
Purpose: group a fact and an action. If the whole card is clickable there is not a second button to the same destination.

فراغ البطاقة ليس مكوّناً مختلفاً؛ تُستبدل المحتويات بحالة empty.  
An empty card is not a different component; its contents are replaced by the empty state.

## 7. nexora/data/table

غرض: بيانات مقارنة. التركيب: caption مرئي أو `aria-label`، رأس، صفوف، ترقيم. الفرز زر في الرأس باسم العمود والاتجاه.  
Purpose: comparable data. Composition: a visible caption or `aria-label`, a header, rows, and paging. Sort is a header button named with the column and direction.

الهاتف: كل صف بطاقة تعرض التسمية والقيمة.  
Phone: each row becomes a card of label and value.

المنع: جدول الدرجات لا يُعاد استخدامه في بوابة الدعم.  
Denial: the grade table is not reused in the support portal.

## 8. nexora/navigation/sidebar

عناصر من شجرة البوابة الحالية فقط. العنصر: أيقونة + نص. `aria-current=page` على الحالي.  
Items from the current portal tree only. An item is icon plus text. `aria-current=page` on the current item.

على الهاتف يتحول إلى `nexora/navigation/bottom-bar` بأربعة بنود كحد أقصى ثم «المزيد» يفتح الدرج.  
On a phone it becomes `nexora/navigation/bottom-bar` with at most four items, then “More” opens the drawer.

## 9. nexora/navigation/tabs

`role=tablist`. اللوح `role=tabpanel`. لا تُخفى لوحة غير مختارة بطريقة تمنع قراءتها عند الاختيار.  
`role=tablist`. The panel is `role=tabpanel`. An unselected panel is not hidden in a way that blocks reading it when selected.

## 10. nexora/feedback/dialog

`role=dialog` و`aria-modal=true` و`aria-labelledby` للعنوان. التركيز ينتقل إلى العنوان أو أول حقل. العودة إلى الزر الذي فتحه عند الإغلاق.  
`role=dialog`, `aria-modal=true`, and `aria-labelledby` on the title. Focus moves to the title or the first field. On close, focus returns to the opener.

حوار المنع SCR-AUTH-012 ليس dialog؛ هو صفحة حتى يُشارك رابطها.  
The SCR-AUTH-012 denial is not a dialog. It is a page so its link can be shared.

## 11. nexora/feedback/alert

`role=alert` للخطأ الطارئ و`role=status` للنجاح والانتظار. التركيب: أيقونة، عنوان اختياري، نص، إجراء اختياري.  
`role=alert` for a blocking error and `role=status` for success and waiting. Composition: icon, optional title, text, optional action.

Pending في الدفع يستخدم هذا المكوّن لا احتفال النجاح.  
Payment pending uses this component, not a success celebration.

## 12. nexora/feedback/badge

نص قصير لحالة معروفة. القاصر شارة info «حماية حساب» لا شارة تحذير حمراء.  
Short text for a known state. A minor gets an info badge “Account protection,” not a red warning badge.

## 13. nexora/feedback/progress

`role=progressbar` مع `aria-valuenow` عندما تُعرف النسبة. شريط المشاهدة لا يُسمى «إتقان».  
`role=progressbar` with `aria-valuenow` when the percent is known. The watch bar is not named “mastery.”

## 14. nexora/data/chart

جدول بيانات بديل تحت الرسم أو عبر زر «عرض الجدول». الألوان لا تكون الوسيلة الوحيدة؛ يوجد نمط خط أو نقطة مختلفة.  
An alternate data table sits under the chart or behind “View table.” Color is not the only means; use a different line or point pattern.

## 15. nexora/feedback/empty-state

عنوان بجملة حالة، وشرح بالخطوة التالية، وزر واحد إن وُجد فعل. أمثلة مكتوبة: لا دورات، لا أبناء، لا تسليمات، لا خطط.  
A state title, a next-step explanation, and one button when an action exists. Written examples: no courses, no children, no submissions, no plans.

## 16. nexora/feedback/skeleton

يحاكي هيكل القائمة أو البطاقة لا شعاراً متحركاً. `aria-busy=true` على المنطقة.  
It mimics a list or card structure, not an animated logo. `aria-busy=true` on the region.

## 17. nexora/feedback/tooltip

`aria-describedby` بعد التركيز أو المرور. لا يُستخدم لحقل النموذج؛ المساعدة نص ظاهر.  
`aria-describedby` after focus or hover. It is not used for a form field; help is visible text.

## 18. nexora/learning/player-chrome

غرض: SCR-STU-005. التركيب: منطقة فيديو بنسبة 16:9، شريط حفظ، قائمة موارد. أزرار التشغيل لها أسماء. الاختصارات: Space تشغيل/إيقاف، والأسهم ±5 ثوانٍ عندما يكون التركيز على المشغل لا داخل حقل.  
Purpose: SCR-STU-005. Composition: a 16:9 video region, a save bar, a resource list. Transport buttons have names. Shortcuts: Space play/pause, arrows ±5 seconds when focus is on the player and not in a field.

## 19. nexora/learning/assistant-panel

غرض: SCR-STU-018. رأس، سجل، مراجع، إبلاغ، حقل. أول رد داخل اختبار مفتوح تلميح. لا مكوّن درجة.  
Purpose: SCR-STU-018. Header, transcript, references, report, field. The first reply inside an open assessment is a hint. There is no grade component.

## 20. nexora/auth/session-list

غرض: الإعدادات. كل صف: جهاز تقريبي، وقت، زر إلغاء باسم «إنهاء هذه الجلسة».  
Purpose: settings. Each row: an approximate device, a time, and a button named “End this session.”

## 21. nexora/billing/entitlement-summary

يعرض المصدر: free أو subscription أو trial أو admin_grant، وتاريخ الانتهاء. لا يعرض رقم بطاقة. يفرّق جملة «حق الوصول» عن «التسجيل في الدورة».  
Shows the source: free, subscription, trial, or admin_grant, plus expiry. It does not show a card number. It separates “access right” from “course enrollment” in copy.

## 22. ما لا يُبنى / Not built

`nexora/auth/role-switcher` ممنوع. `nexora/market/teacher-store` ممنوع.  
`nexora/auth/role-switcher` is forbidden. `nexora/market/teacher-store` is forbidden.
