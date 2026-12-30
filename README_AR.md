# SystemSketch

**مهارة وأدوات للوكلاء الذكيين لإنشاء مخططات الأنظمة، ورسوم البنية، وصفحات الشرح، مع تحقق يستند إلى المصدر.** تحوّل SystemSketch وصفًا أو مسودة Mermaid أو مستودعًا برمجيًا إلى مخطط HTML تفاعلي مستقل.

[الإصدار](CHANGELOG.md) · [Apache-2.0](LICENSE) · [إشعارات النسب والترخيص](NOTICE) · [المستودع](https://github.com/Osama-SysEng/system-sketch)

> SystemSketch مشروع مشتق مستقل من [Archify](https://github.com/tt-a1i/archify). يحتفظ بإشعارات الترخيص والنسب الأصلية؛ راجع [NOTICE](NOTICE) و[سجل Archify المحفوظ](docs/upstream/ARCHIFY-CHANGELOG.md). المشروع غير تابع للمشروع الأصلي ولا يحظى بتأييده.

## ماذا تقدم؟

- عشرة أنواع من المخططات: architecture وworkflow وsequence وdataflow وlifecycle وERD وclass وtree وtimeline وwaterfall.
- ملفات HTML مستقلة تعمل دون اتصال، مع التحرير والتصدير إلى SVG وExcalidraw وStory والفيديو.
- مخططات للمستودعات مستندة إلى أدلة المصدر، وتقارير اختيارية لتحليل الشيفرة.
- صفحات Explainer ومراجعات محلية لتغييرات PR/MR.
- واجهة CLI باسم `systemsketch` للتحقق من المخططات والتسليم.

## استخدامها مع الوكلاء

تدعم حزمة Skills CLI رسميًا الأهداف المعروفة التالية: Claude Code (`claude-code`)، Codex (`codex`)، Cursor (`cursor`)، OpenCode (`opencode`)، GitHub Copilot (`github-copilot`)، وDevin (`devin`). مثال تثبيت للمشروع الحالي باستخدام Codex:

```sh
npx -y skills@latest add https://github.com/Osama-SysEng/system-sketch \
  --skill systemsketch --skill systemsketch-pr --agent codex --copy --yes
```

استبدل `codex` بمعرّف الوكيل المطلوب. أضف `--global` فقط إذا أردت تثبيتًا عامًا للمستخدم؛ حذفه يعني تثبيتًا للمشروع. افحص الوجهة أولًا، ولا تستبدل ملفات موجودة وغير مُدارة.

### وكيل غير موجود في القائمة

ابدأ بالدليل الآمن الذي لا يثبت شيئًا ولا يقرأ إعدادات الوكيل:

```sh
node systemsketch/bin/systemsketch.mjs agents --agent my-agent --json
```

إذا كان الوكيل يحمّل تعليمات `SKILL.md` لكن لا يملك هدفًا معروفًا في Skills CLI، انسخ مجلد `systemsketch/` كاملًا إلى مجلد المهارات الذي توثقه منصته، واطلب منه قراءة `systemsketch/SKILL.md`. يلزم Node.js 18+ وإمكانية تشغيل أوامر محلية كي ينشئ الوكيل HTML ويتحقق منه. إذا لم تتوفر هذه الإمكانية، يمكنه الاستفادة من إرشادات التأليف فقط، ولا ينبغي ادعاء أن الناتج رُسم أو اجتاز التحقق.

راجع [دليل التوافق والتثبيت اليدوي](systemsketch/references/agent-compatibility.md) لمعرفة التفاصيل وحدود الدعم. الأهداف المدرجة موثقة، أما الوكلاء الآخرون فلا تُدّعى لهم تكاملات أصلية دون فحص موثق.

## مثال

```text
استخدم SystemSketch لرسم مسار طلب الويب. وضّح فحص المصادقة، وفرعي إصابة الذاكرة المؤقتة وفشلها، والرجوع إلى قاعدة البيانات، ثم الاستجابة.
```

للاستخدام المحلي مباشرة:

```sh
node systemsketch/bin/systemsketch.mjs guide --draft architecture
node systemsketch/bin/systemsketch.mjs demo ./systemsketch-demo
node systemsketch/bin/systemsketch.mjs doctor
```

الإصدار الحالي `0.1.0-dev.0` تطويري؛ لم يُنشر تحديث مستقر بعد. راجع [سجل التغييرات](CHANGELOG.md) قبل الاعتماد عليه.
