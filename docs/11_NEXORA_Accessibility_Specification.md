# NEXORA — مواصفة الوصولية
# NEXORA — Accessibility Specification

المعرف: DOC-A11Y. الإصدار 1.0. الهدف WCAG 2.2 مستوى AA على مسارات P0، ثم على P1 وP2 عند إطلاقهما.  
ID: DOC-A11Y. Version 1.0. The target is WCAG 2.2 AA on P0 paths, then on P1 and P2 when those ship.

هذه المواصفة هدف تصميم واختبار. ليست شهادة امتثال صادرة عن جهة.  
This specification is a design and test target. It is not a conformance certificate from a third party.

---

## 1. لوحة المفاتيح / Keyboard

كل فعل P0 يصل إليه بلوحة المفاتيح وحدها. الترتيب يوافق الظهور البصري في الاتجاه الحالي.  
Every P0 action is reachable by keyboard alone. Order follows the visual order in the current direction.

SCR-AUTH-001: الانتقال إلى مجموعة البوابات، الأسهم بين البطاقات، Tab إلى المعرف ثم كلمة المرور ثم الإظهار ثم الدخول ثم نسيت كلمة المرور ثم إنشاء الحساب إن وُجد. لا فخ تركيز.  
SCR-AUTH-001: move into the portal group, use arrows among cards, Tab to identifier, password, reveal, submit, forgot password, then create account when it exists. No focus trap.

الحوار يحبس التركيز ويعيده إلى مصدر الفتح. Escape يغلق إلا عند خطر فقد البيانات.  
A dialog traps focus and returns it to the opener. Escape closes it except when data loss is at risk.

المشغل: Space للتشغيل عندما يكون التركيز عليه. الاختصار لا يسرق المفتاح من حقل الملاحظة أو المساعد.  
The player: Space plays when focus is on it. The shortcut does not steal the key from the notes field or the assistant.

لا إجراء يعتمد على السحب فقط. الرفع له زر «اختيار ملف».  
No action depends only on drag. Upload has a “Choose file” button.

---

## 2. التركيز / Focus

حلقة 2 بكسل `#2563EB` بإزاحة 2 على الفاتح. على Navy الحلقة `#FFFFFF`. لا إزالة `outline` بلا بديل.  
A 2 px `#2563EB` ring with a 2 px offset on light surfaces. On Navy the ring is `#FFFFFF`. Do not remove `outline` without a replacement.

التركيز لا يُخفى تحت الرأس الثابت. عند التنقل إلى خطأ يُنقل التركيز إلى الملخص أو أول حقل خاطئ.  
Focus is not hidden under the sticky header. On a failed submit, focus moves to the summary or the first invalid field.

---

## 3. التباين / Contrast

نص عادي 4.5:1 على الأقل. نص كبير 3:1. مكون واجهة غير نصي 3:1. الأرقام المقاسة في DOC-BRD.  
Normal text at least 4.5:1. Large text 3:1. Non-text UI 3:1. Measured ratios are in DOC-BRD.

`#2563EB` مع الأبيض 5.17:1 مقبول للنص العادي. `#64748B` 4.76:1 للنص 14 بكسل فأكبر فقط. النص الثانوي الافتراضي `#475569`. البنفسجي والسيان ليسا لون نص صغير.  
`#2563EB` with white at 5.17:1 is acceptable for normal text. `#64748B` at 4.76:1 is only for text of 14 px or larger. Default secondary text is `#475569`. Purple and cyan are not small-text colors.

الحالة لا تُنقل باللون وحده. الشارة فيها كلمة. الخطأ فيه جملة.  
Status is not conveyed by color alone. A badge contains a word. An error contains a sentence.

---

## 4. قارئ الشاشة / Screen reader

كل أيقونة زر لها اسم. بطاقة البوابة `radio` باسمها ووصفها. اللغة على `html`.  
Every icon button has a name. A portal card is a `radio` with its name and description. Language is on `html`.

تغيّر اللغة يحدّث `lang`. المحتوى العربي لا يُقرأ بعلامة إنجليزية.  
A language change updates `lang`. Arabic content is not marked English.

الصور التعليمية لها نص بديل وظيفي. الشعار الزخرفي المتكرر في الرأس `alt=""` إذا كان الاسم النصي بجانبه، وإلا `alt="نيكسورا"` أو `alt="NEXORA"`.  
Instructional images have a functional alternative. A repeated header logo is `alt=""` when the name text is beside it; otherwise `alt="نيكسورا"` or `alt="NEXORA"`.

جدول له تسمية. رسوم لها جدول بديل. التقدم له قيمة رقمية.  
A table has a name. A chart has an alternate table. Progress has a numeric value.

رسائل AUTH_INVALID وAUTH_LOCKED وAUTH_SUSPENDED في حاوية `role=alert`.  
AUTH_INVALID, AUTH_LOCKED, and AUTH_SUSPENDED sit in a `role=alert` container.

---

## 5. النماذج / Forms

لكل حقل تسمية مرئية. التلميح مرتبط. الخطأ مرتبط ويُسمّي الإصلاح: «أدخل 10 محارف على الأقل وفيها حرف ورقم» لا «غير صالح» وحدها.  
Every field has a visible label. The hint is associated. The error is associated and names the repair: “Enter at least 10 characters with a letter and a digit,” not only “invalid.”

المجموعات: البوابات `radiogroup` بعنوان «البوابة». موافقة الشروط مربع باسم النص لا «موافق» وحدها.  
Groups: portals are a `radiogroup` named “Portal.” Terms consent is a checkbox named by the sentence, not only “agree.”

لا مؤقت يفقد المحاولة بلا إشعار. الاختبار يعرض الوقت المتبقي كنص يتحدث بما لا يزعج كل ثانية: تحديثات عند كل دقيقة ثم كل 10 ثوانٍ في الدقيقة الأخيرة.  
No timer loses an attempt without notice. An assessment shows remaining time in text that does not announce every second: updates each minute, then every 10 seconds in the last minute.

---

## 6. البنية / Structure

H1 واحد. لا تخطي مستوى بلا سبب. المناطق: header، nav، main، footer. تخطي إلى المحتوى رابط ظاهر عند التركيز.  
One H1. Do not skip a level without a reason. Regions: header, nav, main, footer. A skip-to-content link is visible on focus.

صفحة 403 لها H1 يشرح المنع.  
The 403 page has an H1 that explains the denial.

---

## 7. الحركة / Motion

احترم `prefers-reduced-motion`. أوقف الإزاحة والوميض. لا وميض أكثر من 3 مرات في الثانية.  
Honor `prefers-reduced-motion`. Stop offsets and shimmer. Do not flash more than 3 times per second.

---

## 8. الاستثناءات المرفوضة / Rejected exceptions

لا تُستثنى شاشة الدخول ولا المشغل ولا الدفع ولا 403 من AA. لوحة الإدارة ليست مستثناة.  
Login, the player, checkout, and 403 are not exempt from AA. The admin console is not exempt.

---

## 9. اختبار الوصولية / Accessibility tests

| ID | المسار | الفحص |
|---|---|---|
| TC-A11Y-001 | SCR-AUTH-001 | لوحة مفاتيح كاملة وقارئ يسمي البوابة المختارة |
| TC-A11Y-002 | SCR-AUTH-002 | خطأ كلمة المرور مرتبط بالحقل |
| TC-A11Y-003 | SCR-STU-005 | أزرار التشغيل بأسماء والوقت لا يُسرق داخل الملاحظة |
| TC-A11Y-004 | SCR-AUTH-012 | H1 وزر العودة |
| TC-A11Y-005 | RTL وLTR | التركيز ظاهر على Navy وعلى الأبيض |
| TC-A11Y-006 | الجداول تحت 768 | البطاقة تعرض التسمية لا خلايا بلا رأس |
