import { useLang } from "@/lib/i18n";

export default function PrivacyPolicy() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return <article className="container mx-auto max-w-3xl px-4 py-12 prose dark:prose-invert">
    <h1>{ar ? "سياسة الخصوصية" : "Privacy Policy"}</h1>
    <p>{ar ? "نوضح هنا كيف نتعامل مع المعلومات عند استخدام Global Scholar Guide." : "This explains how information is handled when you use Global Scholar Guide."}</p>

    <h2>{ar ? "البيانات التي قد نجمعها" : "Information we may collect"}</h2>
    <p>{ar ? "قد نجمع نوع المتصفح والصفحات المزارة وعمليات البحث. وقد تجمع أطراف ثالثة، مثل Google، عنوان IP ومعرّفات الجهاز. لا نبيع بياناتك الشخصية." : "We may collect browser type, pages visited and searches. Third parties such as Google may collect IP addresses and device identifiers. We do not sell your personal data."}</p>

    <h2>{ar ? "ملفات الارتباط والإعلانات" : "Cookies and advertising"}</h2>
    <p>{ar ? "يستخدم موردو الطرف الثالث، ومنهم Google، ملفات الارتباط لعرض الإعلانات بناءً على زياراتك السابقة لموقعنا أو لمواقع أخرى. تتيح ملفات الإعلانات لـ Google وشركائها عرض إعلانات لك بناءً على تلك الزيارات." : "Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this or other websites. Google's advertising cookies enable it and its partners to serve ads to you based on those visits."}</p>
    <p><a href="https://adssettings.google.com">{ar ? "إيقاف الإعلانات المخصصة" : "Opt out of personalized ads"}</a></p>
    <p><a href="https://policies.google.com/technologies/partner-sites">{ar ? "كيف تستخدم Google البيانات" : "How Google uses data"}</a></p>

    <h2>{ar ? "حقوقك" : "Your rights"}</h2>
    <p>{ar ? "يمكنك مراسلتنا لطلب الاطلاع على بياناتك أو حذفها." : "You can contact us to access or delete your data."}</p>

    <h2>{ar ? "الروابط الخارجية" : "External links"}</h2>
    <p>{ar ? "نحن دليل تعليمي ولسنا جهة مانحة أو حكومية. راجع الجهة الرسمية قبل اتخاذ قرار." : "We are an educational guide, not a government or awarding body. Verify with the official source before acting."}</p>

    <h2>{ar ? "التواصل" : "Contact"}</h2>
    <p><a href="mailto:romanye75@gmail.com">romanye75@gmail.com</a></p>
    <p>{ar ? "آخر تحديث: يناير 2027" : "Last updated: January 2027"}</p>
  </article>;
}
