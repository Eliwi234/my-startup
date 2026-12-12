# NEXORA — نظام التصميم
# NEXORA — Design System

المعرف: DOC-DS. الإصدار 1.0. الرموز في [tokens/nexora.tokens.json](tokens/nexora.tokens.json).  
ID: DOC-DS. Version 1.0. Tokens live in `tokens/nexora.tokens.json`.

النظام واحد للموقع والبوابات. الأسماء أدناه هي أسماء المكونات المنطقية لا مكتبة جاهزة. المصدر رشّح Tailwind وshadcn كتوصية غير معتمدة.  
One system serves the public site and the portals. Names below are logical component names, not a chosen library. The source suggested Tailwind and shadcn as a non-approved recommendation.

---

## 1. الأسس / Foundations

اتبع DOC-BRD للون والخط والشعار. المسافة مضاعفات 4.  
Follow DOC-BRD for color, type, and logo. Space is a multiple of 4.

| الرمز | القيمة |
|---|---|
| space.1 … space.20 | 4، 8، 12، 16، 20، 24، 32، 40، 48، 64، 80 |
| radius.sm / md / lg / xl | 6 / 8 / 12 / 16 |
| radius.full | 999 للشارة الصغيرة فقط |
| shadow.sm / md / lg | انظر ملف الرموز |
| elevation.0 | سطح الصفحة `#F8FAFC` |
| elevation.1 | بطاقة بيضاء وحد `#E2E8F0` |
| elevation.2 | قائمة منسدلة ظل md |
| elevation.3 | حوار ظل lg |

الشبكة: 12 عموداً. الهامش الخارجي 16 على الهاتف، 24 على الجهاز اللوحي، 32 على سطح المكتب. المجرى 16 ثم 24. العرض الأقصى للمحتوى 1280، وللقراءة 720.  
Grid: 12 columns. Outer margin is 16 on phones, 24 on tablets, and 32 on desktops. Gutter is 16 then 24. Content max width is 1280, reading max width is 720.

نقاط الانكسار: هاتف من 0 إلى 767، لوحي من 768 إلى 1023، سطح مكتب من 1024 إلى 1439، عريض من 1440. التفصيل السلوكي في DOC-RWD.  
Breakpoints: phone 0–767, tablet 768–1023, desktop 1024–1439, wide from 1440. Behavioral detail is in DOC-RWD.

---

## 2. قواعد التخطيط / Layout rules

صفحة مصادقة بلا شريط جانبي، وعرض النموذج 480 في الوسط.  
An authenticated page has a sidebar. An authentication page has no sidebar, and the form width is 480 centered.

لوحة: صف مؤشرات بحد ثلاثة، ثم عمل اليوم، ثم قائمة. لا أكثر من حركة بصرية واحدة في الشاشة.  
A dashboard has a row of at most three indicators, then today’s work, then a list. No more than one decorative motion on a screen.

النموذج: تسمية فوق الحقل، مساعدة تحته، خطأ تحت المساعدة. زر أساسي واحد في نهاية النموذج على حافة النهاية المنطقية.  
A form has a label above the field, help under it, and the error under the help. One primary button at the logical end of the form.

---

## 3. الأيقونات والرسم والصورة والحركة / Icon, illustration, photo, motion

كما في DOC-BRD. مدة الحركة الافتراضية 200ms والدالة `cubic-bezier(0.2, 0, 0, 1)`. عند `prefers-reduced-motion` المدة 0.  
As in DOC-BRD. Default motion is 200ms with `cubic-bezier(0.2, 0, 0, 1)`. Under `prefers-reduced-motion` the duration is 0.

---

## 4. المكونات القاعدية / Base components

التفصيل التفاعلي في DOC-CMP. هنا العقد البصري المختصر.  
Interaction detail is in DOC-CMP. This is the short visual contract.

### Button

| النوع | السطح | النص | الاستعمال |
|---|---|---|---|
| Primary | `#2563EB` | أبيض | إجراء الشاشة الواحد |
| Secondary | أبيض وحد `#E2E8F0` | `#0F172A` | إجراء بديل |
| Ghost | شفاف | `#2563EB` | إجراء ثالث |
| Danger | `#991B1B` | أبيض | حذف أو إيقاف مؤكد |

الارتفاع 44. نصف القطر 8. لا تدرج. الحالة المعطلة تبقى ظاهرة بنسبة لون معطل ولا تختفي.  
Height 44. Radius 8. No gradient. Disabled stays visible with the disabled color and does not disappear.

### Input

ارتفاع 44، حد `#E2E8F0`، تركيز حلقة 2 بكسل `#2563EB`. الخطأ حد `#991B1B` ونص الخطأ `#991B1B`.  
Height 44, border `#E2E8F0`, focus ring 2 px `#2563EB`. Error border and text `#991B1B`.

### Dropdown

قائمة elevation.2، عنصر بارتفاع 40، المحدد `#EFF6FF`. تُغلق بـ Escape.  
An elevation.2 menu, item height 40, selected `#EFF6FF`. Escape closes it.

### Card

أبيض، حد، radius.lg، حشوة 24. لا ظل إلا إذا كانت قابلة للنقر فتستخدم shadow.sm عند المرور بالمؤشر.  
White, border, radius.lg, padding 24. No shadow unless it is clickable, in which case hover uses shadow.sm on pointer devices.

### Table

رأس `#F8FAFC` وزن 600. صف بارتفاع 48 على الأقل. التحديد ليس باللون وحده؛ يُضاف نص أو مؤشر. على الهاتف تتحول إلى بطاقات.  
Header `#F8FAFC` at weight 600. Row height at least 48. Selection is not color alone; add text or a marker. On a phone it becomes cards.

### Navigation

شريط جانبي بعرض 264 على سطح المكتب. العنصر الحالي مؤشر 3 بكسل على حافة البداية وخلفية `#EFF6FF`.  
Sidebar width 264 on desktop. The current item has a 3 px start-edge marker and a `#EFF6FF` background.

### Tabs

نص 16 وزن 600. المحدد خط 2 بكسل Blue تحته أو على حافة البداية في العمودي. لوحة المفاتيح الأسهم.  
Text 16 weight 600. The selected tab has a 2 px Blue line. Arrow keys move between tabs.

### Dialog

عرض 480 للنموذج القصير و640 للتأكيد المعقد. التركيز يُحبس. الإغلاق من الزر ومن Escape إلا إذا كان هناك فقد بيانات فيُطلب تأكيد.  
Width 480 for a short form and 640 for a complex confirmation. Focus is trapped. Close from the button and Escape unless data would be lost, in which case confirm.

### Alert

سطح دلالي ونص دلالي وأيقونة ونص. لا لون وحده. الأنواع: success، warning، error، info، pending.  
A semantic surface, semantic text, an icon, and a sentence. Not color alone. Types: success, warning, error, info, pending.

### Badge

ارتفاع 24، radius.full، نص 12 وزن 600. أمثلة: Published، Draft، Minor، Effective، Pending.  
Height 24, radius.full, text 12 weight 600. Examples: Published, Draft, Minor, Effective, Pending.

### Progress

شريط ارتفاع 8، المسار `#E2E8F0`، القيمة `#06B6D4`، ونسبة نصية ملازمة. الحلقة للانتظار غير المعروف فقط.  
Bar height 8, track `#E2E8F0`, value `#06B6D4`, with a visible percentage. A ring is only for unknown waiting.

### Chart

خط أو عمود بلون Navy ثم Blue. لا تدرج مساحي. السلسلة الثانية Cyan والثالثة Purple بحد أقصى ثلاث سلاسل. كل نقطة لها تسمية أو جدول بديل.  
A line or bar in Navy then Blue. No area gradient. The second series is Cyan and the third is Purple, with a maximum of three series. Every point has a label or an alternate table.

### Empty state

أيقونة خطية، عنوان، جملة واحدة، زر واحد. لا رسم كرتوني.  
A line icon, a title, one sentence, one button. No cartoon.

### Skeleton

مستطيلات `#E2E8F0` على `#F8FAFC` بلا وميض إذا طُلب تقليل الحركة.  
`#E2E8F0` blocks on `#F8FAFC`, with no shimmer when reduced motion is requested.

### Tooltip

للأيقونة بلا نص ظاهر فقط. لا يحمل معلومة ضرورية للمس. التأخير 400ms.  
Only for an icon without a visible label. It does not carry touch-essential information. Delay 400ms.

---

## 5. تسمية / Naming

النمط: `nexora/<group>/<name>`. أمثلة: `nexora/action/button-primary`، `nexora/auth/portal-card`، `nexora/status/alert-pending`.  
Pattern: `nexora/<group>/<name>`. Examples: `nexora/action/button-primary`, `nexora/auth/portal-card`, `nexora/status/alert-pending`.

المجموعات: foundation، action، form، navigation، data، feedback، auth، learning.  
Groups: foundation, action, form, navigation, data, feedback, auth, learning.

لا تُسمَّ مكوناً باسم دور إلا إذا تغيّر السلوك. `portal-card` مشترك. لا `student-button`.  
Do not name a component after a role unless the behavior changes. `portal-card` is shared. There is no `student-button`.
