# NEXORA / نيكسورا

**فكّر، تعلّم، ابتكر.** — **Think. Learn. Create.**

منصة تعليمية بأربع مساحات عمل مترابطة على بيانات مشتركة: الطالب، ولي الأمر، المعلم، والإدارة.  
An educational platform with four connected workspaces on shared data: student, parent, teacher, and staff.

## المحتوى / Contents

| المسار | الوصف |
|---|---|
| [`docs/`](docs/00_README.md) | المواصفات: PRD وSRS والهوية ونظام التصميم والرحلات والقرارات / Specifications |
| [`web/`](web/) | تطبيق المرحلة الأولى: خادم Node بلا اعتماديات خارجية / Phase 1 app, zero-dependency Node server |

## التشغيل / Running

يتطلب Node 20 أو أحدث. / Requires Node 20+.

```bash
cd web
npm start        # http://127.0.0.1:4173
npm test
```

على ويندوز يمكن تشغيل `web/start.bat`. / On Windows you can run `web/start.bat`.

- `/` الموقع العام وتسجيل الدخول. / Public site and sign-in.
- `/demo` عرض تفاعلي للمساحات الأربع ببيانات تجريبية. / Interactive demo of the four workspaces with sample data.

عند أول تشغيل يُنشأ مجلد `web/data/` تلقائياً، وفيه مفتاح التوقيع وكلمة مرور المسؤول المحلي في `local-admin.txt`. هذا المجلد مستبعد من Git ولا يجب رفعه.  
On first start `web/data/` is created automatically with the signing key and the local admin password in `local-admin.txt`. The folder is ignored by Git and must never be committed.

يمكن تغيير المنفذ ومجلد البيانات عبر `PORT` و`NEXORA_DATA_DIR`. / Override the port and data folder with `PORT` and `NEXORA_DATA_DIR`.

## الحالة / Status

نموذج أولي للمرحلة الأولى. التخزين ملفات JSON محلية، والدفع بالتحويل البنكي مع تأكيد يدوي من المالية. البث المباشر والمساعد الذكي مؤجلان.  
Phase 1 prototype. Storage is local JSON files; payment is bank transfer with manual finance confirmation. Live video and AI are deferred.
