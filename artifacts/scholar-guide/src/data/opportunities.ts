export type OpportunityCategory =
  | "Scholarship"
  | "University Admission"
  | "Work Permit"
  | "Immigration Pathway";

export type LocalOpportunity = {
  id: number;
  slug: string;
  title: string;
  titleAr: string;
  type: "scholarship" | "migration";
  category: { ar: string; en: OpportunityCategory };
  countryCode: string;
  countryName: string;
  countryNameAr: string;
  flag: string;
  organization: string;
  degreeLevel: string;
  field: string;
  funding: string;
  amount: string;
  duration: string;
  deadline: string | null;
  deadlineType: "call" | "rolling";
  programUrl: string;
  applicationUrl?: string;
  featured: boolean;
  overview: { ar: string; en: string };
  financialBenefits: { ar: string[]; en: string[] };
  eligibilityCriteria: { ar: string[]; en: string[] };
  requiredDocuments: { ar: string[]; en: string[] };
  applicationSteps: { ar: string[]; en: string[] };
};

type Country = {
  code: string;
  name: string;
  nameAr: string;
  flag: string;
  region: string;
};

const countries: Country[] = [
  { code: "DE", name: "Germany", nameAr: "ألمانيا", flag: "🇩🇪", region: "Europe" },
  { code: "GB", name: "United Kingdom", nameAr: "المملكة المتحدة", flag: "🇬🇧", region: "Europe" },
  { code: "US", name: "United States", nameAr: "الولايات المتحدة", flag: "🇺🇸", region: "North America" },
  { code: "CA", name: "Canada", nameAr: "كندا", flag: "🇨🇦", region: "North America" },
  { code: "AU", name: "Australia", nameAr: "أستراليا", flag: "🇦🇺", region: "Oceania" },
  { code: "FR", name: "France", nameAr: "فرنسا", flag: "🇫🇷", region: "Europe" },
  { code: "SE", name: "Sweden", nameAr: "السويد", flag: "🇸🇪", region: "Europe" },
  { code: "NL", name: "Netherlands", nameAr: "هولندا", flag: "🇳🇱", region: "Europe" },
  { code: "JP", name: "Japan", nameAr: "اليابان", flag: "🇯🇵", region: "Asia" },
  { code: "KR", name: "South Korea", nameAr: "كوريا الجنوبية", flag: "🇰🇷", region: "Asia" },
];

type Spec = Pick<
  LocalOpportunity,
  | "id"
  | "slug"
  | "title"
  | "titleAr"
  | "countryCode"
  | "organization"
  | "degreeLevel"
  | "field"
  | "funding"
  | "amount"
  | "duration"
  | "deadline"
  | "deadlineType"
  | "programUrl"
  | "applicationUrl"
  | "featured"
> & {
  type: LocalOpportunity["type"];
  categoryEn: OpportunityCategory;
  categoryAr: string;
  overviewAr: string;
  overviewEn: string;
  eligibilityAr: string[];
  eligibilityEn: string[];
  benefitsAr: string[];
  benefitsEn: string[];
  documentsAr: string[];
  documentsEn: string[];
  stepsAr: string[];
  stepsEn: string[];
};

const callDeadline =
  "يراجع الموعد في النداء الرسمي الحالي؛ لا يوجد تاريخ موحد يمكن تثبيته لكل دورة.";
const rollingDeadline =
  "لا يوجد موعد نهائي سنوي ثابت؛ يمكن بدء الإجراء عندما تستوفي الشروط وتكون الجهة مستعدة لاستقبال الطلب.";

const specs: Spec[] = [
      // 1. DAAD EPOS Scholarship
  {
    id: 1,
    slug: "daad-epos-scholarship-germany",
    title: "DAAD EPOS Scholarship",
    titleAr: "منحة DAAD EPOS للدراسات العليا في ألمانيا",
    type: "scholarship",
    categoryEn: "Fully Funded Scholarship",
    categoryAr: "منحة ممولة بالكامل",
    countryCode: "DE",
    organization: "German Academic Exchange Service (DAAD)",
    degreeLevel: ["Master", "PhD"],
    field: [
      "Development-related fields",
      "Engineering",
      "Economics",
      "Environmental Sciences",
      "Public Policy"
    ],
    funding: "fully-funded",
    amount: "€992 per month for eligible Master's students; other benefits depend on the program",
    duration: "Depends on the selected postgraduate program",
    deadline: null,
    deadlineType: "program-specific",
    programUrl: "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos/",
    applicationUrl: "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos/",
    featured: true,
    status: "unverified",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "منحة DAAD EPOS تقدمها الهيئة الألمانية للتبادل الأكاديمي لدعم الخريجين والمهنيين من الدول النامية الراغبين في دراسة برامج دراسات عليا مرتبطة بالتنمية في ألمانيا. يتم التقديم مباشرة إلى الجامعة المستضيفة وليس عبر بوابة موحدة، وتختلف المواعيد والمستندات المطلوبة من برنامج لآخر. تشمل المنحة دعمًا ماليًا ومزايا أخرى وفقًا لشروط البرنامج والجامعة.",

    overviewEn:
      "The DAAD EPOS Scholarship supports graduates and young professionals from developing countries who wish to pursue selected development-related postgraduate programs in Germany. Applications are submitted directly to the host university rather than through a single portal, and deadlines and required documents vary by course. Funding and benefits depend on the eligible course and its specific conditions.",

    eligibilityAr: [
      "أن يكون المتقدم من دولة مؤهلة ضمن قائمة البرنامج.",
      "الحصول على درجة جامعية مناسبة للتخصص المطلوب.",
      "امتلاك خبرة مهنية ذات صلة، وغالبًا ما تكون سنتين على الأقل بعد التخرج.",
      "ألا يكون قد مر أكثر من ست سنوات على آخر مؤهل جامعي وفق شروط DAAD المطبقة.",
      "استيفاء متطلبات اللغة الخاصة بالبرنامج والجامعة.",
      "التقديم على أحد برامج الدراسات العليا المؤهلة ضمن قائمة EPOS.",
      "استيفاء الشروط الإضافية التي تحددها الجامعة المختارة."
    ],

    eligibilityEn: [
      "Be a citizen of an eligible developing country.",
      "Hold a relevant university degree.",
      "Have relevant professional experience, usually at least two years after graduation.",
      "Meet DAAD degree-recency requirements, generally no more than six years since the last university degree.",
      "Meet the language requirements of the selected course.",
      "Apply to an eligible postgraduate program listed under EPOS.",
      "Meet the additional requirements set by the selected university."
    ],

    benefitsAr: [
      "مخصص شهري للمعيشة، ويبلغ €992 شهريًا لطلاب الماجستير المؤهلين وفق المعدلات المنشورة.",
      "تغطية التأمين الصحي والتأمين ضد الحوادث والمسؤولية الشخصية وفق شروط المنحة.",
      "بدل سفر وفق شروط البرنامج.",
      "دعم إضافي محتمل لبعض البرامج أو الحالات، مثل بدلات السكن أو الأسرة.",
      "الدراسة في إحدى الجامعات الألمانية المشاركة."
    ],

    benefitsEn: [
      "Monthly stipend of €992 for eligible Master's students under the published rate.",
      "Health, accident and personal liability insurance according to scholarship conditions.",
      "Travel allowance subject to the program rules.",
      "Possible additional allowances for eligible cases, such as rent or family allowances.",
      "Opportunity to study at a participating German university."
    ],

    documentsAr: [
      "السيرة الذاتية بصيغة Europass أو الصيغة المطلوبة.",
      "خطاب الدافع.",
      "الشهادات الجامعية وكشوف الدرجات.",
      "شهادات الخبرة المهنية الرسمية.",
      "شهادة اللغة المطلوبة (الإنجليزية أو الألمانية).",
      "خطابات التوصية إذا طلبها البرنامج.",
      "أي مستندات إضافية تطلبها الجامعة."
    ],

    documentsEn: [
      "CV in Europass format or the format requested by the course.",
      "Motivation letter.",
      "University certificates and transcripts.",
      "Official proof of professional experience.",
      "Required language certificate (English or German).",
      "Recommendation letters if requested.",
      "Any additional documents required by the university."
    ],

    stepsAr: [
      "راجع قائمة برامج DAAD EPOS المؤهلة.",
      "اختر البرنامج والجامعة المناسبين لمؤهلاتك.",
      "اقرأ شروط البرنامج والموعد النهائي الخاص به.",
      "جهز المستندات المطلوبة واكتب خطاب دافع مخصصًا للبرنامج.",
      "قدم طلبك مباشرة إلى الجامعة أو الجهة المحددة في إعلان البرنامج.",
      "تابع بريدك الإلكتروني ونتيجة التقديم."
    ],

    stepsEn: [
      "Review the list of eligible DAAD EPOS courses.",
      "Choose a suitable program and university.",
      "Check the course-specific eligibility criteria and deadline.",
      "Prepare all required documents and a programme-specific motivation letter.",
      "Apply directly to the university or the designated application office.",
      "Monitor your email and application status."
    ],

    officialSources: [
      "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos/",
      "https://www.daad.de/en/"
    ]
  },

  // 2. Germany Opportunity Card
  {
    id: 2,
    slug: "germany-opportunity-card-chancenkarte",
    title: "Germany Opportunity Card (Chancenkarte)",
    titleAr: "بطاقة الفرص الألمانية (فرصة كارد)",
    type: "migration",
    categoryEn: "Job Search Visa",
    categoryAr: "تأشيرة البحث عن عمل",
    countryCode: "DE",
    organization: "German Federal Government",
    degreeLevel: "Not Applicable",
    field: [
      "All Qualified Professions",
      "IT",
      "Engineering",
      "Healthcare",
      "Business"
    ],
    funding: "self-funded",
    amount: "Proof of funds: at least €1,091 per month of stay (€13,092 for 12 months) in a blocked account, as of 2026; other accepted methods exist. The amount may change, so check the official page.",
    duration: "Up to 1 year",
    deadline: null,
    deadlineType: "rolling",
    programUrl: "https://www.make-it-in-germany.com/en/visa-residence/types/job-search-opportunity-card",
    applicationUrl: "https://digital.diplo.de/",
    featured: true,
    status: "unverified",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "بطاقة الفرص الألمانية هي مسار هجرة يتيح للأشخاص المؤهلين من خارج الاتحاد الأوروبي دخول ألمانيا للبحث عن عمل دون الحاجة إلى عقد عمل مسبق. يمكن التأهل من خلال امتلاك مؤهل معترف به بالكامل في ألمانيا أو من خلال نظام النقاط الذي يعتمد على المؤهلات والخبرة واللغة والعوامل الأخرى. يجب إثبات القدرة المالية على تغطية نفقات المعيشة طوال فترة الإقامة.",

    overviewEn:
      "Germany's Opportunity Card (Chancenkarte) allows eligible non-EU applicants to enter Germany to search for employment without a job offer at the time of application. Applicants may qualify through a fully recognized qualification or through a points-based system based on education, experience, language skills and other criteria. Applicants must also demonstrate sufficient financial resources for their stay.",

    eligibilityAr: [
      "امتلاك مؤهل مهني أو جامعي مناسب.",
      "استيفاء شروط الاعتراف بالمؤهل أو شروط نظام النقاط.",
      "في مسار النقاط، يجب الحصول على 6 نقاط على الأقل.",
      "في مسار النقاط، يلزم إثبات مستوى A1 في الألمانية أو B2 في الإنجليزية على الأقل.",
      "إثبات القدرة على تغطية تكاليف المعيشة: 1,091 يورو شهريًا على الأقل (13,092 يورو لمدة 12 شهرًا) في حساب مغلق وفق معيار 2026، أو خطاب التزام (Verpflichtungserklärung)، أو عقد عمل بدوام جزئي حتى 20 ساعة أسبوعيًا بصافي دخل لا يقل عن 1,091 يورو شهريًا. المبلغ قابل للتغيير.",
      "استيفاء متطلبات التأشيرة والمستندات التي تحددها السفارة الألمانية المختصة."
    ],

    eligibilityEn: [
      "Hold a suitable university degree or vocational qualification.",
      "Meet the qualification recognition requirements or the points-based route criteria.",
      "For the points-based route, obtain at least 6 points.",
      "For the points-based route, demonstrate at least A1 German or B2 English.",
      "Provide proof of living costs: at least €1,091 per month (€13,092 for 12 months) in a blocked account as of 2026, or a formal declaration of commitment, or a part-time job contract (up to 20 hours per week) with net pay of at least €1,091 per month. The amount may change.",
      "Meet the applicable visa and documentation requirements set by the competent German mission."
    ],

    benefitsAr: [
      "دخول ألمانيا للبحث عن عمل مؤهل.",
      "إمكانية الإقامة لمدة تصل إلى سنة وفق شروط البطاقة.",
      "السماح بالعمل بدوام جزئي حتى 20 ساعة أسبوعيًا.",
      "إمكانية القيام بفترات عمل تجريبي تصل إلى أسبوعين لدى صاحب العمل.",
      "فرصة الانتقال إلى تصريح إقامة مناسب بعد الحصول على وظيفة مستوفية للشروط."
    ],

    benefitsEn: [
      "Enter Germany to search for qualified employment.",
      "Stay for up to one year subject to the applicable conditions.",
      "Work part-time for up to 20 hours per week.",
      "Undertake trial employment for up to two weeks per employer.",
      "Potentially switch to an appropriate residence permit after securing qualifying employment."
    ],

    documentsAr: [
      "جواز سفر ساري.",
      "الشهادة الجامعية أو المهنية.",
      "إثبات الاعتراف بالمؤهل إذا كان مطلوبًا.",
      "السيرة الذاتية.",
      "إثبات الخبرة المهنية إن وجدت.",
      "شهادة اللغة المطلوبة حسب مسار التقديم.",
      "إثبات القدرة المالية، مثل حساب مغلق أو وسيلة أخرى مقبولة رسميًا.",
      "التأمين الصحي.",
      "المستندات الإضافية التي تطلبها السفارة."
    ],

    documentsEn: [
      "Valid passport.",
      "University degree or vocational qualification.",
      "Proof of qualification recognition if required.",
      "CV.",
      "Proof of professional experience, if applicable.",
      "Required language certificate depending on the route.",
      "Proof of sufficient financial resources, such as a blocked account or another officially accepted method.",
      "Health insurance.",
      "Additional documents requested by the German mission."
    ],

    stepsAr: [
      "حدد ما إذا كنت مؤهلًا من خلال الاعتراف بالمؤهل أو نظام النقاط.",
      "تحقق من استيفاء متطلبات اللغة والمؤهل.",
      "جهز إثبات القدرة المالية والتأمين الصحي والمستندات المطلوبة.",
      "احجز موعد التقديم لدى الجهة الألمانية المختصة.",
      "قدم طلب التأشيرة وانتظر القرار.",
      "بعد الوصول إلى ألمانيا، سجل إقامتك وابدأ البحث عن وظيفة مناسبة."
    ],

    stepsEn: [
      "Determine whether you qualify through recognized qualifications or the points-based route.",
      "Check the education and language requirements.",
      "Prepare proof of financial resources, health insurance and supporting documents.",
      "Book an appointment with the competent German mission.",
      "Submit your visa application and wait for a decision.",
      "After arriving in Germany, register your residence and start your job search."
    ],

    officialSources: [
      "https://www.make-it-in-germany.com/en/visa-residence/types/job-search-opportunity-card",
      "https://digital.diplo.de/"
    ]
  },
      // 3. UK Chevening Scholarship
  {
    id: 3,
    slug: "uk-chevening-scholarship",
    title: "Chevening Scholarship",
    titleAr: "منحة تشيفنينج البريطانية",
    type: "scholarship",
    categoryEn: "Fully Funded Master's Scholarship",
    categoryAr: "منحة ماجستير ممولة بالكامل",
    countryCode: "GB",
    organization: "UK Foreign, Commonwealth & Development Office",
    degreeLevel: ["Master"],
    field: [
      "All Eligible Fields",
      "Business",
      "Technology",
      "Politics",
      "Development",
      "International Relations"
    ],
    funding: "fully-funded",
    amount: "Full tuition fees for eligible courses, living allowance, travel and other eligible allowances according to the award terms.",
    duration: "Usually 1 year",
    deadline: null,
    deadlineType: "call",
    programUrl: "https://www.chevening.org/",
    applicationUrl: "https://www.chevening.org/apply/",
    featured: true,
    status: "closed",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "منحة تشيفنينج برنامج منح حكومي بريطاني يستهدف القادة والمهنيين من مختلف دول العالم لدراسة درجة الماجستير في المملكة المتحدة لمدة عام واحد عادةً. تغطي المنحة الرسوم الدراسية والمخصصات المعيشية والسفر وفقًا لشروط الجائزة. يلتزم الحاصل على المنحة بالعودة إلى بلده لمدة عامين على الأقل بعد انتهاء الدراسة. مواعيد التقديم تتغير من دورة لأخرى، لذلك راجع صفحة بلدك الرسمية لمعرفة حالة الدورة الحالية.",

    overviewEn:
      "Chevening is the UK Government's international scholarship program for emerging leaders and professionals. It supports eligible applicants to pursue a one-year Master's degree in the United Kingdom, with tuition, living and travel support subject to the award terms. Scholars must return to their home country for at least two years after the award. Application dates change each cycle, so check the official country page for the current cycle status.",

    eligibilityAr: [
      "أن تكون مواطنًا من دولة مؤهلة للمنحة.",
      "الالتزام بالعودة إلى بلد الجنسية لمدة لا تقل عن سنتين بعد انتهاء المنحة.",
      "امتلاك مؤهل جامعي يسمح بالالتحاق ببرنامج ماجستير بريطاني.",
      "امتلاك خبرة عملية لا تقل عن 2,800 ساعة، وهي تعادل عادةً سنتين من العمل.",
      "إظهار مهارات القيادة والتأثير وبناء العلاقات المهنية.",
      "اختيار ثلاثة برامج ماجستير مؤهلة والتقديم إليها بشكل منفصل لدى الجامعات.",
      "الحصول على عرض قبول غير مشروط من جامعة واحدة على الأقل قبل الموعد النهائي المحدد.",
      "استيفاء شروط الأهلية الإضافية الخاصة بالمنحة."
    ],

    eligibilityEn: [
      "Be a citizen of an eligible Chevening country or territory.",
      "Commit to returning to your country of citizenship for at least two years after the award.",
      "Hold an undergraduate qualification that meets the requirements for a UK Master's program.",
      "Have at least 2,800 hours of work experience, generally equivalent to two years.",
      "Demonstrate leadership, influencing skills and professional networking ability.",
      "Select three eligible Master's courses and apply to the universities separately.",
      "Receive at least one unconditional offer by the specified deadline.",
      "Meet all additional Chevening eligibility requirements."
    ],

    benefitsAr: [
      "تغطية الرسوم الدراسية للبرنامج المؤهل وفق شروط المنحة.",
      "مخصص شهري لتكاليف المعيشة.",
      "تذاكر السفر من وإلى المملكة المتحدة.",
      "بدلات إضافية مؤهلة وفق شروط الجائزة.",
      "فرصة الدراسة في جامعة بريطانية.",
      "الانضمام إلى شبكة خريجي تشيفنينج الدولية."
    ],

    benefitsEn: [
      "Tuition fee coverage for the eligible course under the award terms.",
      "Monthly living allowance.",
      "Travel costs to and from the United Kingdom.",
      "Additional eligible allowances according to the award conditions.",
      "Opportunity to study at a UK university.",
      "Access to the international Chevening alumni network."
    ],

    documentsAr: [
      "جواز سفر أو بطاقة هوية سارية.",
      "بيانات المؤهلات والشهادات الجامعية وكشف الدرجات.",
      "بيانات ثلاثة برامج ماجستير مختارة.",
      "تفاصيل الخبرة العملية التي تثبت 2,800 ساعة.",
      "خطابات التوصية المطلوبة.",
      "عرض قبول غير مشروط من جامعة مؤهلة قبل الموعد النهائي.",
      "مستندات إضافية حسب تعليمات التقديم."
    ],

    documentsEn: [
      "Valid passport or national ID.",
      "Academic qualifications, certificates and transcripts.",
      "Details of three selected Master's courses.",
      "Work experience information showing the required 2,800 hours.",
      "Required references.",
      "An unconditional offer from an eligible university by the deadline.",
      "Any additional documents requested during the application process."
    ],

    stepsAr: [
      "تحقق من أن جنسيتك مؤهلة للتقديم من صفحة دولتك الرسمية.",
      "راجع شروط الخبرة العملية والمؤهل الجامعي.",
      "اختر ثلاثة برامج ماجستير مؤهلة في المملكة المتحدة.",
      "قدم طلب المنحة عبر الموقع الرسمي خلال فترة التقديم.",
      "تقدم بشكل منفصل إلى الجامعات المختارة وتابع طلبات القبول.",
      "استكمل المقابلة إذا تم اختيارك للقائمة النهائية.",
      "قدم عرض القبول غير المشروط قبل الموعد النهائي.",
      "استكمل إجراءات المنحة والتأشيرة."
    ],

    stepsEn: [
      "Check that your nationality is eligible on the official country page.",
      "Review the work experience and academic requirements.",
      "Choose three eligible Master's courses in the UK.",
      "Submit your scholarship application during the application window.",
      "Apply separately to your selected universities and follow admission decisions.",
      "Attend an interview if shortlisted.",
      "Provide an unconditional university offer before the deadline.",
      "Complete the scholarship and visa procedures."
    ],

    officialSources: [
      "https://www.chevening.org/",
      "https://www.chevening.org/apply/",
      "https://www.chevening.org/scholarships/who-can-apply/",
      "https://www.chevening.org/scholarships/application-timeline/"
    ]
  },

  // 4. UK Skilled Worker Visa
  {
    id: 4,
    slug: "uk-skilled-worker-visa",
    title: "UK Skilled Worker Visa",
    titleAr: "تأشيرة العامل الماهر في المملكة المتحدة",
    type: "migration",
    categoryEn: "Work Visa",
    categoryAr: "تأشيرة عمل",
    countryCode: "GB",
    organization: "UK Home Office",
    degreeLevel: "Not Applicable",
    field: [
      "Eligible Skilled Occupations",
      "Healthcare",
      "IT",
      "Engineering",
      "Business",
      "Education"
    ],
    funding: "self-funded",
    amount: "Usually at least £41,700 per year or the occupation-specific going rate, whichever is higher; exceptions and salary discounts may apply.",
    duration: "Up to 5 years per grant, subject to the Certificate of Sponsorship and visa conditions.",
    deadline: null,
    deadlineType: "rolling",
    programUrl: "https://www.gov.uk/skilled-worker-visa",
    applicationUrl: "https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-uk",
    featured: true,
    status: "open",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "تأشيرة Skilled Worker هي مسار هجرة للعمل في المملكة المتحدة للأشخاص الذين حصلوا على عرض عمل من صاحب عمل معتمد لدى وزارة الداخلية البريطانية. يجب أن تكون الوظيفة مؤهلة وأن يستوفي الراتب وشروط اللغة وبقية المتطلبات قواعد التأشيرة. تختلف حدود الرواتب حسب رمز المهنة، وتوجد استثناءات وتخفيضات لفئات معينة، لذلك راجع الصفحة الرسمية قبل التقديم.",

    overviewEn:
      "The UK Skilled Worker visa allows eligible foreign nationals to work in the United Kingdom after receiving a qualifying job offer from an approved UK sponsor. The role, salary, English language ability and other requirements must meet the applicable immigration rules. Salary thresholds depend on the occupation code, and exceptions or discounts apply to some categories, so check the official page before applying.",

    eligibilityAr: [
      "الحصول على عرض عمل من صاحب عمل بريطاني معتمد.",
      "أن تكون الوظيفة ضمن المهن المؤهلة للتأشيرة.",
      "الحصول على شهادة رعاية Certificate of Sponsorship من صاحب العمل.",
      "استيفاء الحد الأدنى للراتب (عادةً 41,700 جنيه إسترليني سنويًا) أو المعدل الخاص بالمهنة، أيهما أعلى، مع مراعاة الاستثناءات.",
      "إثبات إجادة اللغة الإنجليزية بالمستوى المطلوب، وعادة B2 للطلبات الأولى الخاضعة للقواعد السارية من 8 يناير 2026، مع مراعاة الاستثناءات الانتقالية.",
      "إثبات القدرة المالية الشخصية (عادةً 1,270 جنيهًا إسترلينيًا)، إلا إذا كان المتقدم معفى أو تعهد صاحب العمل بتغطية نفقاته في شهادة الرعاية."
    ],

    eligibilityEn: [
      "Have a job offer from an approved UK sponsor.",
      "The job must be on the list of eligible occupations.",
      "Receive a Certificate of Sponsorship from the employer.",
      "Meet the applicable minimum salary (usually £41,700 per year) or occupation-specific going rate, whichever is higher, subject to exceptions.",
      "Meet the English language requirement, generally B2 for first applications subject to the rules effective from 8 January 2026, subject to transitional exceptions.",
      "Show personal maintenance funds (usually £1,270) unless exempt or the sponsor certifies maintenance on the Certificate of Sponsorship."
    ],

    benefitsAr: [
      "العمل بشكل قانوني لدى صاحب العمل الراعي.",
      "الإقامة في المملكة المتحدة طوال مدة التأشيرة.",
      "إمكانية تمديد التأشيرة عند استمرار استيفاء الشروط.",
      "إمكانية تغيير صاحب العمل أو الوظيفة بعد استكمال الإجراءات المطلوبة.",
      "إمكانية التقدم للإقامة الدائمة عادةً بعد خمس سنوات، وفق القواعد السارية وقت التقديم، فهي قابلة للتغيير.",
      "إمكانية اصطحاب أفراد الأسرة المؤهلين وفق القواعد المعمول بها."
    ],

    benefitsEn: [
      "Work legally for your sponsoring employer.",
      "Live in the UK for the duration of your visa.",
      "Extend your visa if you continue to meet the requirements.",
      "Change employer or job after completing the required procedures.",
      "Potentially apply for settlement, generally after five years, under the rules in force at the time of application, which may change.",
      "Bring eligible dependants subject to the applicable rules."
    ],

    documentsAr: [
      "جواز سفر ساري.",
      "رقم شهادة الرعاية Certificate of Sponsorship.",
      "المسمى الوظيفي ورمز المهنة والراتب السنوي.",
      "إثبات إجادة اللغة الإنجليزية.",
      "إثبات القدرة المالية إذا كان مطلوبًا: عادةً 1,270 جنيهًا إسترلينيًا متاحة لمدة 28 يومًا متتالية، على أن يقع اليوم الـ28 خلال 31 يومًا من تاريخ التقديم. لا يُطلب ذلك لمن أقام في بريطانيا بتأشيرة سارية 12 شهرًا على الأقل، أو إذا تعهد صاحب العمل بالتغطية.",
      "نتيجة اختبار السل إذا كان مطلوبًا حسب بلد الإقامة.",
      "شهادة السجل الجنائي لوظائف محددة، مثل التعليم والرعاية الصحية والعلاج والخدمات الاجتماعية.",
      "أي مستندات إضافية تطلبها وزارة الداخلية."
    ],

    documentsEn: [
      "Valid passport.",
      "Certificate of Sponsorship reference number.",
      "Job title, occupation code and annual salary.",
      "Proof of English language ability.",
      "Proof of financial maintenance if required: usually £1,270 held for 28 consecutive days, with day 28 falling within 31 days of the application. Not required if you have held a valid UK visa for at least 12 months, or if the employer covers your costs.",
      "TB test results if required based on your country of residence.",
      "Criminal record certificate for certain jobs, such as education, healthcare, therapy and social services.",
      "Any additional documents required by the Home Office."
    ],

    stepsAr: [
      "ابحث عن وظيفة مؤهلة لدى صاحب عمل بريطاني معتمد.",
      "احصل على عرض عمل رسمي.",
      "تأكد من أن صاحب العمل أصدر شهادة الرعاية.",
      "تحقق من الراتب ورمز المهنة وشروط اللغة.",
      "جهز المستندات المطلوبة.",
      "قدم طلب التأشيرة عبر الموقع الرسمي.",
      "ادفع رسوم التأشيرة (عادةً 819 جنيهًا لمدة حتى 3 سنوات، أو 1,618 جنيهًا لأكثر من 3 سنوات عند التقديم من خارج بريطانيا) ورسوم الرعاية الصحية (حوالي 1,035 جنيهًا سنويًا). الرسوم أقل لبعض الوظائف المدرجة في قائمة الرواتب للهجرة.",
      "انتظر القرار قبل السفر إلى المملكة المتحدة."
    ],

    stepsEn: [
      "Find an eligible job with an approved UK sponsor.",
      "Receive a formal job offer.",
      "Make sure your employer issues a Certificate of Sponsorship.",
      "Check the salary, occupation code and English language requirements.",
      "Prepare the required documents.",
      "Apply for the visa through the official website.",
      "Pay the applicable visa fee (usually £819 for up to 3 years or £1,618 for more than 3 years when applying from outside the UK) and the Immigration Health Surcharge (about £1,035 per year). Fees are lower for some jobs on the immigration salary list.",
      "Wait for the decision before travelling to the UK."
    ],

    officialSources: [
      "https://www.gov.uk/skilled-worker-visa",
      "https://www.gov.uk/skilled-worker-visa/your-job",
      "https://www.gov.uk/skilled-worker-visa/knowledge-of-english",
      "https://www.gov.uk/skilled-worker-visa/how-much-it-costs",
      "https://www.gov.uk/skilled-worker-visa/documents-you-must-provide",
      "https://www.gov.uk/skilled-worker-visa/apply-from-outside-the-uk"
    ]
  },
    // 5. France Excellence Eiffel Scholarship Program
  {
    id: 5,
    slug: "eiffel-excellence-scholarship-france",
    title: "France Excellence Eiffel Scholarship Program",
    titleAr: "منحة إيفل للتميز من الحكومة الفرنسية (France Excellence Eiffel Scholarship Program)",
    type: "scholarship",
    categoryEn: "Government Excellence Scholarship",
    categoryAr: "منحة حكومية للتميز الأكاديمي",
    countryCode: "FR",
    organization: "French Ministry for Europe and Foreign Affairs / Campus France",
    organizationAr: "وزارة أوروبا والشؤون الخارجية الفرنسية / كامبوس فرانس",
    degreeLevel: ["Master", "PhD"],
    degreeLevelAr: ["ماجستير", "دكتوراه"],
    field: [
      "Biology & Health",
      "Ecological Transition",
      "Mathematics & Digital Sciences",
      "Engineering Sciences",
      "History, French Language & Civilization",
      "Law & Political Science",
      "Economics & Management"
    ],
    fieldAr: [
      "علم الأحياء والصحة",
      "التحول البيئي",
      "الرياضيات والعلوم الرقمية",
      "العلوم الهندسية",
      "التاريخ واللغة والحضارة الفرنسية",
      "القانون والعلوم السياسية",
      "الاقتصاد والإدارة"
    ],
    funding: "partially-funded",
    fundingAr: "مخصص شهري ومزايا سفر وتأمين؛ الرسوم الدراسية ليست مغطاة مباشرة من المنحة",
    amount: "Master's: €1,200 per month. Doctoral: €2,000 per month (rates effective from January 2026). Additional benefits include international and domestic travel support, health insurance and cultural activities. The Eiffel scholarship does not directly pay tuition fees. French government scholarship recipients may be exempt from certain tuition charges for national diplomas at eligible public institutions under applicable regulations.",
    amountAr: "الماجستير: 1,200 يورو شهريًا. الدكتوراه: 2,000 يورو شهريًا (وفق المعدلات السارية منذ يناير 2026). تشمل المزايا الإضافية دعم السفر الدولي والداخلي والتأمين الصحي والأنشطة الثقافية. لا تدفع منحة إيفل الرسوم الدراسية مباشرة، لكن قد يستفيد الحاصلون على المنحة من الإعفاء من بعض الرسوم في المؤسسات الحكومية المؤهلة التي تقدم شهادات وطنية، وفق اللوائح المعمول بها.",
    duration: "Master's: up to 12 months for M2, 24 months for M1 and 36 months for eligible engineering programs. Doctoral mobility: 12, 18 or 36 months depending on the candidate's academic situation and program rules.",
    durationAr: "الماجستير: حتى 12 شهرًا للالتحاق بالسنة الثانية M2، و24 شهرًا للسنة الأولى M1، و36 شهرًا لبعض برامج الهندسة المؤهلة. الدكتوراه: 12 أو 18 أو 36 شهرًا حسب وضع الطالب الأكاديمي وشروط البرنامج.",
    // No single student deadline: each university sets its own internal deadline.
    deadline: null,
    // Last date for French institutions to submit nominations to Campus France (UI label: "آخر موعد للمؤسسات الفرنسية").
    institutionalDeadline: "2027-01-06",
    deadlineType: "call",
    programUrl: "https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program",
    applicationUrl: "https://www.campusfrance.org/en/actu/call-for-france-excellence-eiffel-applications-2027",
    applicationNoteEn: "Students do not apply directly for this scholarship. Applications are submitted only by French higher education institutions. Contact the university you want to study at, ask whether it will nominate you for Eiffel, and find out its internal deadline and nomination procedure, which are earlier than the 6 January 2027 institutional deadline.",
    applicationNoteAr: "لا يتقدم الطالب مباشرة لهذه المنحة. التقديم يتم فقط عن طريق مؤسسات التعليم العالي الفرنسية. تواصل مع الجامعة التي تريد الدراسة بها، واسألها هل سترشحك لمنحة إيفل، وتعرّف على موعدها الداخلي وإجراءات الترشيح لديها، وهو أبكر من موعد 6 يناير 2027 الخاص بالمؤسسات.",
    featured: true,
    status: "open",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "منحة France Excellence Eiffel هي برنامج حكومي فرنسي أطلقته وزارة أوروبا والشؤون الخارجية بهدف استقطاب الطلاب الدوليين المتفوقين للدراسة في مؤسسات التعليم العالي الفرنسية. تستهدف المنحة مرحلتي الماجستير والدكتوراه في تخصصات محددة تشمل الهندسة والعلوم الرقمية والاقتصاد والقانون والعلوم السياسية والصحة. يحصل الطالب المقبول على مخصص شهري ومزايا إضافية تشمل السفر والتأمين الصحي والأنشطة الثقافية. لا يتقدم الطالب مباشرة إلى Campus France؛ بل يجب أن تتولى مؤسسة تعليمية فرنسية مؤهلة ترشيحه وإرسال ملفه. دورة 2027 مفتوحة، وآخر موعد لاستلام Campus France ملفات المؤسسات هو 6 يناير 2027 (وهو موعد المؤسسات وليس الطلاب)، وتحدد كل جامعة موعدًا داخليًا أسبق للطلاب، لذلك تواصل مع الجامعة مبكرًا.",

    overviewEn:
      "The France Excellence Eiffel Scholarship is a French government program established by the Ministry for Europe and Foreign Affairs to attract outstanding international students to French higher education institutions. It supports Master's and Doctoral studies in selected fields including engineering, digital sciences, economics, law, political science and health. Awardees receive a monthly allowance and additional benefits such as travel support, health insurance and cultural activities. Students cannot apply directly to Campus France: an eligible French higher education institution must nominate the candidate and submit the application. The 2027 call is open, with the institutional submission deadline set for 6 January 2027. This deadline applies to institutions, not students: each university sets an earlier internal deadline, so contact the university early.",

    eligibilityAr: [
      "أن يكون المتقدم من غير حاملي الجنسية الفرنسية، مع مراعاة القواعد الخاصة بحاملي الجنسية المزدوجة.",
      "ألا يتجاوز عمر المتقدم 29 عامًا لمسار الماجستير و35 عامًا لمسار الدكتوراه وفق شروط دورة 2027.",
      "الحصول على ترشيح رسمي من مؤسسة تعليم عالٍ فرنسية مؤهلة.",
      "التقدم إلى برنامج دراسي يقع ضمن التخصصات ذات الأولوية المحددة في دعوة التقديم.",
      "استيفاء الشروط الأكاديمية واللغوية وشروط القبول التي تحددها المؤسسة الفرنسية.",
      "الالتزام بقواعد البرنامج المتعلقة بالتقديم السابق أو الدراسة في فرنسا، حسب المرحلة والمسار.",
      "لا يحق للطالب إرسال طلب المنحة مباشرة إلى Campus France؛ يجب أن تتولى المؤسسة الفرنسية تقديمه."
    ],

    eligibilityEn: [
      "Applicants must not hold French nationality, subject to the published rules for dual nationals.",
      "Applicants must be no older than 29 for Master's studies and 35 for Doctoral studies under the 2027 call rules.",
      "Candidates must be officially nominated by an eligible French higher education institution.",
      "The proposed study program must fall within the scholarship's designated priority fields.",
      "Applicants must meet the academic, language and admission requirements of the French host institution.",
      "Candidates must comply with the program's rules concerning previous applications or studies in France, where applicable.",
      "Students cannot submit the scholarship application directly to Campus France; the French institution must submit the nomination."
    ],

    benefitsAr: [
      "مخصص شهري قدره 1,200 يورو لطلاب الماجستير.",
      "مخصص شهري قدره 2,000 يورو لطلاب الدكتوراه.",
      "دعم تذاكر السفر الدولي وفق قواعد البرنامج.",
      "دعم التنقل الداخلي داخل فرنسا وفق الشروط.",
      "تغطية التأمين الصحي والمزايا الطبية المحددة في البرنامج.",
      "المشاركة في الأنشطة والفعاليات الثقافية.",
      "المساعدة في البحث عن سكن وفق خدمات البرنامج.",
      "قد يستفيد الطالب من إعفاءات رسوم التسجيل في المؤسسات الحكومية المؤهلة، لكن المنحة لا تدفع الرسوم الدراسية مباشرة."
    ],

    benefitsEn: [
      "Monthly allowance of €1,200 for Master's recipients.",
      "Monthly allowance of €2,000 for Doctoral recipients.",
      "International travel support under program rules.",
      "Domestic travel support within France subject to applicable conditions.",
      "Health insurance and specified medical benefits.",
      "Access to cultural activities and events.",
      "Assistance with finding accommodation.",
      "Possible registration fee exemptions at eligible public institutions; however, the scholarship itself does not directly pay tuition fees."
    ],

    documentsAr: [
      "جواز سفر ساري أو وثيقة هوية رسمية.",
      "الشهادات الدراسية وكشوف الدرجات لجميع المراحل السابقة.",
      "سيرة ذاتية حديثة توضح المسار الأكاديمي والمهني.",
      "خطاب الدافع وأسباب اختيار الدراسة في فرنسا.",
      "خطة الدراسة أو المشروع البحثي حسب المرحلة الدراسية.",
      "إثبات مستوى اللغة المطلوبة من الجامعة والبرنامج.",
      "خطابات التوصية أو المستندات الإضافية التي تطلبها المؤسسة الفرنسية.",
      "ملف الترشيح الرسمي الذي تعده المؤسسة الفرنسية وتقدمه إلى Campus France."
    ],

    documentsEn: [
      "Valid passport or official identity document.",
      "Academic diplomas and transcripts for previous studies.",
      "Updated CV outlining academic and professional experience.",
      "Motivation letter explaining the reasons for choosing the program in France.",
      "Study plan or research proposal, depending on the degree level.",
      "Proof of language proficiency required by the host institution and program.",
      "Reference letters or additional supporting documents requested by the French institution.",
      "Official nomination dossier prepared and submitted by the French host institution."
    ],

    stepsAr: [
      "راجع التخصصات المؤهلة وشروط دورة 2027 على موقع Campus France الرسمي.",
      "ابحث عن جامعة فرنسية تقدم برنامج الماجستير أو الدكتوراه المناسب لتخصصك.",
      "تواصل مع مكتب العلاقات الدولية أو مكتب المنح في الجامعة واسأل عن إمكانية ترشيحك لمنحة إيفل.",
      "تحقق من الموعد الداخلي للجامعة؛ فهو أسبق من موعد 6 يناير 2027 الذي تحدده Campus France للمؤسسات.",
      "جهز الشهادات وكشوف الدرجات والسيرة الذاتية وخطاب الدافع والمستندات المطلوبة.",
      "قدّم ملفك إلى الجامعة الفرنسية، وليس إلى Campus France مباشرة.",
      "تتولى الجامعة مراجعة الطلب وترشيح المرشحين المختارين وإرسال الملفات رسميًا.",
      "تابع إعلان نتائج دورة 2027 المتوقع خلال أسبوع 12 أبريل 2027.",
      "بعد الحصول على المنحة، استكمل إجراءات القبول والسفر والتأشيرة."
    ],

    stepsEn: [
      "Review the eligible fields and 2027 call regulations on the official Campus France website.",
      "Find a French university offering a suitable Master's or Doctoral program.",
      "Contact the university's international relations or scholarship office to ask about Eiffel nomination.",
      "Confirm the university's internal deadline, which is earlier than the 6 January 2027 Campus France deadline for institutions.",
      "Prepare academic records, transcripts, CV, motivation letter and supporting documents.",
      "Submit your application to the French institution, not directly to Campus France.",
      "The institution reviews candidates, selects nominees and submits the official applications.",
      "Follow the 2027 selection results, expected during the week of 12 April 2027.",
      "If selected, complete university admission, travel and visa procedures."
    ],

    officialSources: [
      "https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program",
      "https://www.campusfrance.org/en/actu/call-for-france-excellence-eiffel-applications-2027",
      "https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-implementation"
    ]
  },
        // 6. Swedish Institute Scholarships for Global Professionals (SISGP)
  {
    id: 6,
    slug: "swedish-institute-scholarships-global-professionals-sweden",
    title: "Swedish Institute Scholarships for Global Professionals (SISGP)",
    titleAr: "منحة المعهد السويدي للمهنيين والقادة الدوليين (Swedish Institute Scholarships for Global Professionals - SISGP)",
    type: "scholarship",
    categoryEn: "Government Scholarship",
    categoryAr: "منحة حكومية",
    countryCode: "SE",
    organization: "Swedish Institute (SI)",
    organizationAr: "المعهد السويدي (Swedish Institute)",
    degreeLevel: ["Master"],
    degreeLevelAr: ["ماجستير"],
    field: [
      "Engineering",
      "Computer Science & IT",
      "Business & Economics",
      "Public Health",
      "Governance & Social Sciences",
      "Environment & Sustainable Development",
      "Humanities & Law"
    ],
    fieldAr: [
      "الهندسة",
      "علوم الحاسب وتكنولوجيا المعلومات",
      "إدارة الأعمال والاقتصاد",
      "الصحة العامة",
      "الحوكمة والعلوم الاجتماعية",
      "البيئة والتنمية المستدامة",
      "العلوم الإنسانية والقانون"
    ],
    funding: "fully-funded",
    fundingAr: "تمويل الرسوم الدراسية ومخصص شهري ودعم سفر",
    amount: "Full tuition fees paid directly to the Swedish university, SEK 12,000 monthly living allowance and a one-time travel grant of SEK 15,000 for eligible recipients. The scholarship does not include health insurance, the University Admissions application fee or financial support for family members.",
    amountAr: "تغطية كاملة للرسوم الدراسية تُدفع مباشرة إلى الجامعة السويدية، ومخصص معيشي قدره 12,000 كرونة سويدية شهريًا، ومنحة سفر تُصرف مرة واحدة بقيمة 15,000 كرونة سويدية للمستفيدين المؤهلين. لا تشمل المنحة التأمين الصحي أو رسوم التقديم عبر University Admissions أو نفقات أفراد الأسرة.",
    duration: "The full duration of the awarded eligible Master's program, usually 1 or 2 academic years. The scholarship cannot be extended beyond the awarded study period.",
    durationAr: "طوال مدة برنامج الماجستير المؤهل الذي يحصل الطالب على المنحة لدراسته، وعادةً سنة أو سنتان دراسيتان. لا يمكن تمديد المنحة بعد مدة الدراسة المعتمدة.",
    // Step 1 (required first): university application via University Admissions
    prerequisiteDeadline: "2027-01-15",
    // Step 2: scholarship application itself (window opens 2027-02-08)
    deadline: "2027-02-24",
    deadlineType: "call",
    programUrl: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    applicationUrl: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    featured: true,
    status: "open",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "منحة Swedish Institute Scholarships for Global Professionals هي منحة حكومية يقدمها المعهد السويدي للمهنيين وأصحاب الخبرات والقدرات القيادية من الدول المؤهلة، ومن بينها مصر، لدراسة برامج ماجستير بدوام كامل في الجامعات السويدية. تشمل المنحة تغطية الرسوم الدراسية بالكامل ومخصصًا شهريًا قدره 12,000 كرونة سويدية ومنحة سفر لمرة واحدة بقيمة 15,000 كرونة سويدية للمستفيدين المؤهلين. لا تشمل المنحة التأمين الصحي أو رسوم التقديم الجامعي أو تكاليف أفراد الأسرة. يشترط التقديم أولًا على برامج ماجستير مؤهلة من خلال University Admissions قبل 15 يناير 2027 (وهو التقديم المفتوح حاليًا وبدونه لا يمكنك التقديم على المنحة)، ثم التقديم على المنحة نفسها من 8 إلى 24 فبراير 2027. يحتاج المتقدمون من مصر إلى إثبات 3,000 ساعة من الخبرة العملية، بالإضافة إلى خبرة قيادية موثقة. يجب أن يكون لدى المتقدم هدف واضح لاستخدام دراسته وخبرته في المساهمة في التنمية ببلده أو منطقته.",

    overviewEn:
      "The Swedish Institute Scholarships for Global Professionals is a Swedish government scholarship for experienced professionals and emerging leaders from eligible countries, including Egypt, who wish to pursue full-time Master's studies at Swedish universities. The award covers full tuition fees, provides a monthly living allowance of SEK 12,000 and a one-time travel grant of SEK 15,000 for eligible recipients. It does not cover health insurance, the University Admissions application fee or family expenses. Applicants must first apply for eligible Master's programs through University Admissions by 15 January 2027 (open now, and a mandatory first step), then submit a separate SI scholarship application between 8 and 24 February 2027. Applicants from Egypt must demonstrate 3,000 hours of work experience and documented leadership experience. Candidates should explain how their studies and professional experience will contribute to development in their home country or region.",

    eligibilityAr: [
      "أن يكون المتقدم مواطنًا في إحدى الدول المؤهلة للمنحة، ومصر من الدول المدرجة في قائمة دورة 2027/2028.",
      "التقدم إلى برنامج ماجستير مؤهل بدوام كامل باللغة الإنجليزية في جامعة سويدية مشاركة.",
      "استيفاء شروط القبول الأكاديمي واللغوي الخاصة بالجامعة وبرنامج الماجستير.",
      "بالنسبة للمتقدمين من مصر ومعظم الدول المؤهلة: إثبات ما لا يقل عن 3,000 ساعة من الخبرة العملية وفق قواعد المعهد السويدي، ويمكن احتساب الخبرة لدى ما يصل إلى ثلاثة أصحاب عمل.",
      "امتلاك خبرة قيادية موثقة من العمل أو ريادة الأعمال أو المشاركة في المجتمع المدني.",
      "إظهار القدرة على الاستفادة من الدراسة في المساهمة في التنمية ببلد المتقدم أو منطقته.",
      "ألا يكون المتقدم من الفئات المستبعدة وفق قواعد المعهد السويدي، مثل بعض حالات الإقامة أو الدراسة السابقة في السويد أو الحصول السابق على منحة SI للدراسة في السويد.",
      "استيفاء متطلبات التقديم الجامعي قبل 15 يناير 2027 وتقديم طلب المنحة خلال الفترة المحددة."
    ],

    eligibilityEn: [
      "Be a citizen of an eligible country; Egypt is included in the 2027/2028 eligible country list.",
      "Apply for an eligible full-time English-taught Master's program at a participating Swedish university.",
      "Meet the academic and English-language admission requirements of the selected university and program.",
      "For applicants from Egypt and most eligible countries: demonstrate at least 3,000 hours of work experience under SI rules. Experience may be documented from up to three employers.",
      "Demonstrate leadership experience through employment, entrepreneurship or civil society engagement.",
      "Show the potential to use the studies to contribute to development in the applicant's home country or region.",
      "Not fall under SI's exclusion rules, which include certain cases involving previous studies or residence in Sweden and previous SI scholarships for studies in Sweden.",
      "Complete the university application by 15 January 2027 and submit the scholarship application within the designated period."
    ],

    benefitsAr: [
      "تغطية كاملة للرسوم الدراسية للبرنامج المقبول فيه الطالب، وتُدفع مباشرة إلى الجامعة السويدية.",
      "مخصص معيشي شهري قدره 12,000 كرونة سويدية طوال مدة المنحة.",
      "منحة سفر لمرة واحدة قدرها 15,000 كرونة سويدية للمستفيدين المؤهلين، مع مراعاة الاستثناءات المحددة في القواعد.",
      "الانضمام إلى شبكة المعهد السويدي للمهنيين الدوليين خلال الدراسة.",
      "فرصة الانضمام إلى شبكة خريجي السويد بعد انتهاء الدراسة.",
      "لا تشمل المنحة التأمين الصحي أو رسوم التقديم الجامعي أو نفقات أفراد الأسرة.",
      "لا يوجد تمويل إضافي مستقل للسكن؛ ويُستخدم المخصص الشهري لتغطية نفقات المعيشة بما فيها السكن."
    ],

    benefitsEn: [
      "Full tuition fees for the awarded program, paid directly to the Swedish university.",
      "Monthly living allowance of SEK 12,000 throughout the scholarship period.",
      "One-time travel grant of SEK 15,000 for eligible recipients, subject to the stated exceptions.",
      "Membership in the Swedish Institute Network for Global Professionals during studies.",
      "Opportunity to join the Sweden Alumni Network after graduation.",
      "Health insurance, the university application fee and family expenses are not covered.",
      "There is no separate accommodation payment; housing costs must be managed from the monthly living allowance."
    ],

    documentsAr: [
      "جواز سفر ساري أو بطاقة هوية رسمية توضح الاسم والجنسية والصورة الشخصية.",
      "إثبات التقديم على برامج الماجستير المؤهلة من خلال University Admissions ورقم الطلب الشخصي.",
      "السيرة الذاتية باستخدام نموذج المعهد السويدي الخاص بدورة 2027/2028، مع الالتزام بالحد الأقصى للصفحات.",
      "نماذج إثبات الخبرة العملية والقيادية الرسمية الصادرة عن المعهد السويدي.",
      "إثبات ما لا يقل عن 3,000 ساعة خبرة عملية للمتقدمين من مصر، وفق شروط احتساب الخبرة.",
      "خطابا توصية من شخصين مختلفين وفق النماذج الرسمية، على أن يتضمن أحدهما توصية مرتبطة بالخبرة العملية.",
      "خطاب الدافع أو الإجابات الخاصة بأسباب التقديم وأهداف الدراسة داخل بوابة المنحة.",
      "ترجمة المستندات غير الإنجليزية وفق قواعد المعهد السويدي.",
      "استخدام النماذج الرسمية الخاصة بدورة 2027/2028؛ لأن النماذج القديمة أو غير المعتمدة قد تؤدي إلى استبعاد الطلب."
    ],

    documentsEn: [
      "Valid passport or national ID clearly showing the applicant's name, citizenship and photograph.",
      "Proof of application to eligible Master's programs through University Admissions and the personal application number.",
      "CV using the Swedish Institute's official 2027/2028 template and page limits.",
      "Official SI forms documenting work experience and leadership experience.",
      "Proof of at least 3,000 work hours for applicants from Egypt, calculated according to SI requirements.",
      "Two reference letters from different referees using the official templates; one must be based on work experience.",
      "Motivation statement and application responses explaining the applicant's goals and reasons for studying in Sweden.",
      "Translations of documents not in English according to SI requirements.",
      "Use the official 2027/2028 application templates; outdated or unapproved formats may result in disqualification."
    ],

    stepsAr: [
      "تحقق من أن جنسيتك ضمن قائمة الدول المؤهلة لدورة 2027/2028، وأن برنامج الماجستير موجود في قائمة البرامج المؤهلة للمنحة.",
      "ابحث عن برامج الماجستير المناسبة لك باللغة الإنجليزية عبر موقع University Admissions.",
      "قدّم طلب القبول الجامعي في الفترة المحددة، والتي تنتهي في 15 يناير 2027، ويمكنك اختيار ما يصل إلى أربعة برامج مؤهلة وفق قواعد القبول.",
      "احتفظ برقم الطلب الشخصي الذي تحصل عليه من University Admissions؛ لأنك ستحتاج إليه عند التقديم للمنحة.",
      "جهز السيرة الذاتية باستخدام نموذج SI الرسمي، وأثبت ساعات الخبرة العملية والخبرة القيادية.",
      "احصل على خطابَي توصية من شخصين مختلفين، واستكمل جميع النماذج والمستندات المطلوبة.",
      "قدّم طلب المنحة منفصلًا عبر بوابة المعهد السويدي خلال الفترة من 8 إلى 24 فبراير 2027.",
      "تأكد من إدخال رقم الطلب الجامعي بشكل صحيح، ومن رفع المستندات بالنماذج الرسمية وباللغة المطلوبة.",
      "تابع نتائج القبول الجامعي في 2027، ثم إعلان نتائج المنحة المتوقع في 22 أبريل 2027.",
      "إذا حصلت على المنحة، استكمل إجراءات القبول والإقامة الدراسية والتأمين الصحي قبل السفر."
    ],

    stepsEn: [
      "Confirm that your citizenship is on the 2027/2028 eligible country list and that your Master's program is on the SI eligible program list.",
      "Search for suitable English-taught Master's programs through University Admissions.",
      "Submit your university application by 15 January 2027. You may select up to four eligible programs under the admission rules.",
      "Save your personal University Admissions application number; it is required for the scholarship application.",
      "Prepare your CV using the official SI template and document your work and leadership experience.",
      "Obtain two reference letters from different referees and complete all required forms.",
      "Submit a separate scholarship application through the Swedish Institute portal between 8 and 24 February 2027.",
      "Check that your university application number is correct and that all documents use the official templates and required language.",
      "Follow the 2027 university admission results and the scholarship results expected on 22 April 2027.",
      "If awarded the scholarship, complete university admission, residence permit and health insurance arrangements before travelling."
    ],

    officialSources: [
      "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
      "https://www.universityadmissions.se/",
      "https://studyinsweden.se/"
    ]
  },
    // 7. NL Scholarship (Netherlands)
  {
    id: 7,
    slug: "nl-scholarship-netherlands",
    title: "NL Scholarship",
    titleAr: "منحة هولندا الدراسية (NL Scholarship)",
    type: "scholarship",
    categoryEn: "Government and University Scholarship",
    categoryAr: "منحة حكومية وجامعية",
    countryCode: "NL",
    organization: "Dutch Ministry of Education, Culture and Science / Participating Dutch Universities",
    organizationAr: "وزارة التعليم والثقافة والعلوم الهولندية والجامعات الهولندية المشاركة",

    degreeLevel: ["Bachelor", "Master"],
    degreeLevelAr: ["بكالوريوس", "ماجستير"],

    field: [
      "Engineering & Technology",
      "Computer Science & Data",
      "Business & Economics",
      "Social Sciences & Humanities",
      "Life Sciences & Health",
      "Arts & Design"
    ],
    fieldAr: [
      "الهندسة والتكنولوجيا",
      "علوم الحاسب والبيانات",
      "إدارة الأعمال والاقتصاد",
      "العلوم الاجتماعية والإنسانية",
      "علوم الحياة والصحة",
      "الفنون والتصميم"
    ],

    funding: "partially-funded",
    fundingAr: "منحة مالية جزئية للسنة الدراسية الأولى",

    amount: "€5,000 one-time grant awarded during the first year of study. It is not a full-tuition scholarship and does not cover all study or living expenses.",
    amountAr: "منحة مالية بقيمة 5,000 يورو تُمنح مرة واحدة خلال السنة الدراسية الأولى. لا تُعد تمويلًا كاملًا ولا تغطي جميع الرسوم الدراسية أو تكاليف المعيشة.",

    duration: "One-time grant during the first year of study",
    durationAr: "منحة تُصرف مرة واحدة خلال السنة الدراسية الأولى",

    deadline: null,
    deadlineType: "institutional",

    programUrl: "https://www.studyinnl.org/finances/nl-scholarship",
    applicationUrl: "https://www.studyinnl.org/finances/nl-scholarship",

    applicationNoteEn: "The 2027-2028 application period is open. The scholarship is offered only through participating Dutch universities, and the list of participating institutions changes every year. Each institution sets its own deadlines, eligible programs and selection criteria. Check your chosen university's website for its specific procedure and closing date.",
    applicationNoteAr: "فترة التقديم للعام الدراسي 2027-2028 مفتوحة. تُقدَّم المنحة فقط من خلال الجامعات الهولندية المشاركة، وتتغير قائمة الجامعات المشاركة كل عام. تحدد كل جامعة مواعيدها وبرامجها المؤهلة وشروط الاختيار الخاصة بها. راجع موقع الجامعة التي تختارها لمعرفة الإجراءات وموعد الإغلاق.",

    featured: true,
    status: "open",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "منحة NL Scholarship، المعروفة سابقًا باسم Holland Scholarship، هي منحة مالية مقدمة للطلاب الدوليين من خارج المنطقة الاقتصادية الأوروبية (EEA) الراغبين في دراسة البكالوريوس أو الماجستير في هولندا. يتم تمويل البرنامج من وزارة التعليم والثقافة والعلوم الهولندية بالتعاون مع عدد من الجامعات الهولندية المشاركة. تبلغ قيمة المنحة 5,000 يورو تُمنح خلال السنة الأولى فقط، ولا تغطي كامل الرسوم الدراسية أو تكاليف المعيشة. دورة 2027-2028 مفتوحة، وتختلف المواعيد النهائية وشروط التقديم حسب الجامعة والبرنامج الدراسي.",

    overviewEn:
      "The NL Scholarship, formerly known as the Holland Scholarship, is a financial grant for international students from outside the European Economic Area (EEA) who wish to pursue Bachelor's or Master's studies in the Netherlands. It is funded by the Dutch Ministry of Education, Culture and Science together with several participating Dutch universities. The grant amounts to €5,000 and is awarded during the first year only. It does not cover full tuition or all living expenses. The 2027-2028 application period is open, while deadlines and specific requirements vary by institution and study program.",

    eligibilityAr: [
      "أن يكون المتقدم من خارج المنطقة الاقتصادية الأوروبية (EEA).",
      "التقدم إلى برنامج بكالوريوس أو ماجستير بدوام كامل في إحدى المؤسسات الهولندية المشاركة.",
      "استيفاء شروط القبول الأكاديمي واللغوي الخاصة بالجامعة والبرنامج المختار.",
      "ألا يكون المتقدم حاصلًا على شهادة من مؤسسة تعليمية داخل هولندا.",
      "استيفاء معايير الاختيار الإضافية التي تحددها الجامعة المشاركة.",
      "تقديم الطلب خلال الموعد النهائي الذي تحدده المؤسسة التعليمية."
    ],

    eligibilityEn: [
      "Applicants must be nationals of a country outside the European Economic Area (EEA).",
      "Apply for a full-time Bachelor's or Master's program at a participating Dutch higher education institution.",
      "Meet the academic and language admission requirements of the selected university and program.",
      "Applicants must not have obtained a degree from an educational institution in the Netherlands.",
      "Meet any additional selection criteria established by the participating institution.",
      "Submit the application before the deadline set by the chosen institution."
    ],

    benefitsAr: [
      "منحة مالية بقيمة 5,000 يورو خلال السنة الدراسية الأولى.",
      "مساهمة مالية للمساعدة في تكاليف الدراسة والمعيشة.",
      "فرصة الدراسة في إحدى المؤسسات التعليمية الهولندية المشاركة.",
      "إمكانية الاختيار من برامج بكالوريوس وماجستير مختلفة حسب الجامعة."
    ],

    benefitsEn: [
      "A €5,000 financial grant during the first year of study.",
      "A financial contribution to help with study and living costs.",
      "The opportunity to study at a participating Dutch higher education institution.",
      "Access to eligible Bachelor's and Master's programs depending on the institution."
    ],

    documentsAr: [
      "جواز سفر ساري المفعول.",
      "الشهادات الدراسية وكشوف الدرجات السابقة.",
      "إثبات إجادة اللغة الإنجليزية وفق متطلبات الجامعة والبرنامج.",
      "خطاب الدافع إذا طلبته الجامعة.",
      "السيرة الذاتية إذا طلبتها المؤسسة التعليمية.",
      "خطابات التوصية أو أي مستندات إضافية تحددها الجامعة."
    ],

    documentsEn: [
      "Valid passport.",
      "Previous academic certificates and transcripts.",
      "Proof of English language proficiency according to the university's requirements.",
      "Motivation letter, if required by the institution.",
      "CV, if requested by the university.",
      "Recommendation letters or any additional documents required by the institution."
    ],

    stepsAr: [
      "افتح الموقع الرسمي لمنحة NL Scholarship وراجع شروط دورة 2027-2028.",
      "راجع قائمة الجامعات الهولندية المشاركة في الدورة الحالية، فهي تتغير كل عام.",
      "اختر برنامج بكالوريوس أو ماجستير مناسبًا لك.",
      "افتح موقع الجامعة لمعرفة البرامج المؤهلة وموعد التقديم الداخلي.",
      "جهز الشهادات وكشوف الدرجات وإثبات اللغة والمستندات المطلوبة.",
      "قدّم طلب القبول والمنحة وفق إجراءات الجامعة المختارة.",
      "تابع رسائل الجامعة لمعرفة نتيجة القبول والمنحة."
    ],

    stepsEn: [
      "Visit the official NL Scholarship website and review the 2027-2028 requirements.",
      "Check the list of participating Dutch institutions for the current academic year, as it changes every year.",
      "Choose a suitable Bachelor's or Master's program.",
      "Visit the university website to check eligible programs and its internal deadline.",
      "Prepare academic certificates, transcripts, language proof and required documents.",
      "Submit your admission and scholarship applications according to the institution's procedures.",
      "Monitor university communications for admission and scholarship decisions."
    ],

    officialSources: [
      "https://www.studyinnl.org/finances/nl-scholarship",
      "https://www.studyinnl.org/finances/scholarships"
    ]
  },
    // 8. Fulbright Foreign Student Program (United States)
  {
    id: 8,
    slug: "fulbright-foreign-student-program-united-states",
    title: "Fulbright Foreign Student Program",
    titleAr: "برنامج فولبرايت للطلاب الدوليين في الولايات المتحدة",

    type: "scholarship",
    categoryEn: "International Graduate Scholarship",
    categoryAr: "منحة دولية للدراسات العليا",

    countryCode: "US",

    organization: "U.S. Department of State / Binational Fulbright Commissions / U.S. Embassies",
    organizationAr: "وزارة الخارجية الأمريكية / لجان فولبرايت الثنائية القومية / السفارات الأمريكية",

    degreeLevel: ["Master", "PhD"],
    degreeLevelAr: ["ماجستير", "دكتوراه"],

    field: [
      "Business & Economics",
      "Computer Science & Information Technology",
      "Engineering & Applied Sciences",
      "Education",
      "Social Sciences",
      "Humanities",
      "Law & Political Science",
      "Environmental Sciences",
      "Public Health",
      "Arts & Design"
    ],

    fieldAr: [
      "إدارة الأعمال والاقتصاد",
      "علوم الحاسب وتكنولوجيا المعلومات",
      "الهندسة والعلوم التطبيقية",
      "التعليم",
      "العلوم الاجتماعية",
      "العلوم الإنسانية",
      "القانون والعلوم السياسية",
      "العلوم البيئية",
      "الصحة العامة",
      "الفنون والتصميم"
    ],

    funding: "varies",
    fundingAr: "يختلف التمويل والمزايا حسب الدولة ونوع المنحة واتفاقية البرنامج في بلد المتقدم",

    amount: "Funding support varies by country and award. Benefits may include university tuition support, living stipend, international travel, a health benefits plan, J-1 visa sponsorship and enrichment activities. Exact benefits and funding limits must be confirmed with the applicant's local Fulbright office.",

    amountAr: "يختلف التمويل حسب الدولة ونوع المنحة. قد تشمل المزايا دعم الرسوم الجامعية ومخصصًا للمعيشة وتذاكر السفر وخطة مزايا صحية ورعاية تأشيرة J-1 والأنشطة الثقافية. يجب التأكد من تفاصيل التمويل والمزايا من مكتب فولبرايت المسؤول في بلد المتقدم.",

    duration: "Varies by country, degree level and type of award.",
    durationAr: "تختلف المدة حسب الدولة والدرجة العلمية ونوع المنحة.",

    deadline: null,
    deadlineType: "country-specific",

    programUrl: "https://foreign.fulbrightonline.org/about/foreign-student-program",
    applicationUrl: "https://foreign.fulbrightonline.org/apply/",

    applicationNoteEn: "Application deadlines, eligibility requirements, available degree levels, funding and selection procedures vary by country. Applicants must check the official country-specific information and apply through the relevant Fulbright Commission, Foundation or U.S. Embassy. The global Fulbright website does not accept applications directly.",

    applicationNoteAr: "تختلف مواعيد التقديم وشروط الأهلية والدرجات العلمية المتاحة والتمويل وإجراءات الاختيار حسب الدولة. يجب على المتقدم مراجعة المعلومات الرسمية الخاصة ببلده والتقديم من خلال لجنة فولبرايت أو المؤسسة أو السفارة الأمريكية المسؤولة. الموقع الدولي لا يستقبل طلبات التقديم مباشرة.",

    featured: true,
    status: "varies",
    lastVerifiedAt: "2026-11-28",

    overviewAr:
      "برنامج Fulbright Foreign Student Program هو أحد أشهر برامج التبادل الأكاديمي الدولية التي ترعاها الحكومة الأمريكية، ويتيح للطلاب والخريجين والمهنيين والفنانين من الدول المشاركة فرصة الدراسة أو إجراء الأبحاث في مؤسسات التعليم العالي الأمريكية. يعمل البرنامج في عشرات الدول حول العالم. يستهدف البرنامج بشكل أساسي الدراسات العليا، بما في ذلك الماجستير والدكتوراه، لكن الدرجات المتاحة تختلف حسب الدولة والمسار. تتم إدارة التقديم والاختيار من خلال لجان فولبرايت الثنائية القومية أو السفارات الأمريكية في الدول المشاركة. تختلف شروط الأهلية والمواعيد والمزايا المالية من دولة إلى أخرى، لذلك يجب على كل متقدم مراجعة صفحة بلده الرسمية قبل التقديم.",

    overviewEn:
      "The Fulbright Foreign Student Program is a major international academic exchange initiative sponsored by the U.S. government. It enables graduate students, young professionals and artists from participating countries to study or conduct research at U.S. universities and other appropriate institutions. The program operates in dozens of countries around the world. It primarily supports graduate-level opportunities, including Master's and Doctoral studies, although available degree levels vary by country and award. Applications and selection are administered by binational Fulbright Commissions, Foundations or U.S. Embassies. Eligibility requirements, deadlines and financial benefits differ by country, so applicants must consult the official information for their country before applying.",

    eligibilityAr: [
      "أن يكون المتقدم من إحدى الدول أو المناطق المشاركة في برنامج فولبرايت.",
      "استيفاء شروط الجنسية والإقامة التي تحددها لجنة فولبرايت أو السفارة الأمريكية في بلد المتقدم.",
      "الحصول على درجة البكالوريوس أو مؤهل أكاديمي معادل قبل بدء البرنامج، وفق شروط المسار.",
      "امتلاك سجل أكاديمي جيد واستيفاء متطلبات القبول الخاصة بالبرنامج.",
      "استيفاء متطلبات اللغة الإنجليزية والاختبارات الإضافية التي تحددها الجهة المسؤولة في بلد المتقدم.",
      "استيفاء متطلبات الدرجة العلمية؛ فبعض الدول توفر منح الماجستير فقط، بينما توفر دول أخرى فرصًا للدكتوراه أو البحث الأكاديمي.",
      "عدم امتلاك الجنسية الأمريكية أو الإقامة الدائمة الأمريكية وفق قواعد البرنامج.",
      "الالتزام بشروط الإقامة والتقديم والترشيح الخاصة بالدولة التي يتقدم منها الطالب.",
      "استيفاء أي شروط إضافية تتعلق بالخبرة العملية أو التخصص أو السن إذا كانت مطلوبة في بلد المتقدم."
    ],

    eligibilityEn: [
      "Applicants must be from a country or territory participating in the Fulbright Foreign Student Program.",
      "Meet the citizenship and residency requirements established by the Fulbright Commission or U.S. Embassy in the applicant's country.",
      "Hold a Bachelor's degree or equivalent qualification before the program start date, according to the relevant award requirements.",
      "Have a strong academic record and meet the program's admission requirements.",
      "Meet English language proficiency and additional testing requirements specified by the local Fulbright office.",
      "Meet the degree-level requirements, as some countries offer Master's awards only while others may offer Doctoral or research opportunities.",
      "Applicants must not hold U.S. citizenship or U.S. permanent residency under program rules.",
      "Comply with the application, residency and nomination requirements of the country through which they apply.",
      "Meet any additional work experience, field-specific or age requirements where applicable."
    ],

    benefitsAr: [
      "دعم مالي للرسوم الدراسية الجامعية وفق اتفاقية المنحة.",
      "مخصص مالي للمعيشة حسب الدولة ونوع الجائزة.",
      "دعم تذاكر السفر الدولي وفق شروط البرنامج.",
      "خطة مزايا صحية وفق نظام البرنامج.",
      "رعاية تأشيرة التبادل الأكاديمي الأمريكية J-1.",
      "المشاركة في أنشطة وفعاليات أكاديمية وثقافية.",
      "فرصة الدراسة وإجراء الأبحاث في الجامعات والمؤسسات الأمريكية.",
      "التواصل مع شبكة دولية من الباحثين والخريجين المشاركين في برنامج فولبرايت."
    ],

    benefitsEn: [
      "University tuition funding support according to the award agreement.",
      "Living stipend based on the country and award type.",
      "International travel support under program regulations.",
      "Participation in a health benefits plan under program regulations.",
      "J-1 exchange visitor visa sponsorship.",
      "Participation in academic and cultural enrichment activities.",
      "Opportunities to study and conduct research at U.S. universities and institutions.",
      "Access to an international network of Fulbright scholars and alumni."
    ],

    documentsAr: [
      "استمارة التقديم الإلكترونية الخاصة بالدولة التي يتقدم منها الطالب.",
      "جواز سفر ساري أو وثيقة هوية رسمية وفق متطلبات البلد.",
      "الشهادات الجامعية وكشوف الدرجات الرسمية.",
      "السيرة الذاتية الأكاديمية والمهنية.",
      "خطاب الغرض من الدراسة أو خطة البحث حسب نوع البرنامج.",
      "خطابات التوصية الأكاديمية أو المهنية.",
      "إثبات إجادة اللغة الإنجليزية ونتائج الاختبارات المطلوبة.",
      "نماذج كتابية أو أبحاث أو ملف أعمال فنية إذا طلبها البرنامج.",
      "مستندات إضافية تحددها لجنة فولبرايت أو السفارة الأمريكية في بلد المتقدم."
    ],

    documentsEn: [
      "Country-specific online Fulbright application form.",
      "Valid passport or official identity document according to local requirements.",
      "University degrees and official academic transcripts.",
      "Academic and professional CV.",
      "Statement of purpose, study objective or research proposal, depending on the award.",
      "Academic or professional recommendation letters.",
      "Proof of English language proficiency and required test scores.",
      "Writing samples, research papers or artistic portfolio where required.",
      "Additional documents requested by the Fulbright Commission or U.S. Embassy in the applicant's country."
    ],

    stepsAr: [
      "افتح الموقع الرسمي لبرنامج Fulbright Foreign Student Program.",
      "ابحث عن بلدك في قائمة الدول والمناطق المشاركة.",
      "افتح صفحة فولبرايت الخاصة ببلدك لمعرفة شروط الأهلية والدرجات العلمية المتاحة.",
      "راجع موعد التقديم والتمويل والمستندات المطلوبة في بلدك.",
      "تواصل مع لجنة فولبرايت أو السفارة الأمريكية إذا احتجت إلى توضيح بشأن الأهلية أو إجراءات التقديم.",
      "جهز الشهادات الأكاديمية وكشوف الدرجات والسيرة الذاتية وخطابات التوصية وإثبات اللغة.",
      "قدّم طلبك إلى الجهة المسؤولة في بلدك قبل الموعد النهائي المحدد.",
      "استكمل المقابلات والاختبارات ومراحل الاختيار التي تحددها الجهة المنظمة.",
      "إذا تم اختيارك، استكمل إجراءات الترشيح والقبول الجامعي والتأشيرة والسفر إلى الولايات المتحدة."
    ],

    stepsEn: [
      "Visit the official Fulbright Foreign Student Program website.",
      "Find your country or territory in the list of participating countries.",
      "Open your country's Fulbright page to review eligibility requirements and available degree levels.",
      "Check the local application deadline, funding package and required documents.",
      "Contact the Fulbright Commission or U.S. Embassy if you need clarification about eligibility or application procedures.",
      "Prepare academic certificates, transcripts, CV, recommendation letters and English language proof.",
      "Submit your application to the responsible office in your country before its deadline.",
      "Complete interviews, examinations and selection stages required by the local office.",
      "If selected, complete nomination, university placement, visa and travel procedures for the United States."
    ],

    officialSources: [
      "https://foreign.fulbrightonline.org/about/foreign-student-program",
      "https://foreign.fulbrightonline.org/apply/",
      "https://exchanges.state.gov/non-us/program/fulbright-foreign-student-program",
      "https://exchanges.state.gov/non-us/program/fulbright-foreign-student-program/applying"
    ]
  },
  // 9. Lester B. Pearson International Scholarship (Canada)
{
  id: 9,
  slug: "lester-b-pearson-international-scholarship-canada",
  title: "Lester B. Pearson International Scholarship",
  titleAr: "منحة ليستر بي بيرسون الدولية في جامعة تورونتو",
  type: "scholarship",
  categoryEn: "Undergraduate Scholarship",
  categoryAr: "منحة بكالوريوس",
  countryCode: "CA",
  organization: "University of Toronto",
  organizationAr: "جامعة تورونتو",
  degreeLevel: ["Bachelor"],
  degreeLevelAr: ["بكالوريوس"],
  field: [
    "Engineering & Applied Science",
    "Computer Science & Data",
    "Business & Commerce",
    "Life Sciences & Health",
    "Arts, Humanities & Social Sciences"
  ],
  fieldAr: [
    "الهندسة والعلوم التطبيقية",
    "علوم الحاسب والبيانات",
    "إدارة الأعمال والتجارة",
    "علوم الحياة والصحة",
    "الآداب والعلوم الإنسانية والاجتماعية"
  ],
  funding: "fully-funded",
  fundingAr: "تمويل شامل للرسوم الدراسية والكتب والرسوم الجامعية والسكن",
  amount: "Covers tuition, books, incidental fees, and full residence support for four years of undergraduate study at the University of Toronto.",
  amountAr: "تغطي الرسوم الدراسية والكتب والرسوم الجامعية الإضافية ودعم السكن الجامعي بالكامل لمدة أربع سنوات من دراسة البكالوريوس في جامعة تورونتو.",
  duration: "4 years",
  durationAr: "4 سنوات",
  // Student's final deadline: Pearson scholarship application and all documents (2026-2027 cycle)
  deadline: "2026-11-06",
  // Last date for the secondary school to nominate the student (2026-2027 cycle)
  institutionalDeadline: "2026-10-09",
  // Student's University of Toronto (OUAC) admission application deadline to be considered for Pearson (2026-2027 cycle)
  prerequisiteDeadline: "2026-10-16",
  deadlineType: "call",
  programUrl: "https://future.utoronto.ca/pearson-scholarships",
  applicationUrl: "https://future.utoronto.ca/pearson-scholarships",

  applicationNoteEn: "The 2026–2027 cycle (for studies beginning September 2027) is closed. Students cannot apply on their own: the secondary school must nominate them first, and each school may nominate only one student per year. Dates for the next cycle were not published on the official page at the time of the last check, so please follow the University of Toronto page for updates.",
  applicationNoteAr: "دورة 2026–2027 (للدراسة التي تبدأ في سبتمبر 2027) مغلقة. لا يستطيع الطالب التقديم بنفسه: يجب أن ترشحه مدرسته الثانوية أولًا، ولكل مدرسة ترشيح طالب واحد فقط في السنة. لم تكن مواعيد الدورة التالية منشورة على الصفحة الرسمية وقت آخر مراجعة، لذلك تابع صفحة جامعة تورونتو لمعرفة المستجدات.",

  featured: true,
  status: "closed",
  lastVerifiedAt: "2026-11-29",

  overviewAr:
    "تُعد منحة Lester B. Pearson International Scholarship من أبرز المنح التي تقدمها جامعة تورونتو الكندية للطلاب الدوليين المتفوقين أكاديميًا والذين يتمتعون بقدرات قيادية وإمكانات متميزة. تستهدف المنحة الطلاب الراغبين في بدء دراسة البكالوريوس بدوام كامل في جامعة تورونتو. يشترط الحصول على ترشيح رسمي من المدرسة الثانوية، ثم التقدم للقبول الجامعي واستكمال طلب المنحة. المنحة متاحة للطلاب الدوليين المؤهلين من مختلف دول العالم، ولا تقتصر على جنسية معينة، لكنها غير متاحة للطلاب الذين لا يحتاجون إلى تصريح دراسة كندي (مثل المواطنين الكنديين).",

  overviewEn:
    "The Lester B. Pearson International Scholarship is one of the University of Toronto's most prestigious awards for international students with exceptional academic achievement and leadership potential. It supports eligible students beginning full-time undergraduate studies at the University of Toronto. Applicants must be nominated by their secondary school, apply for university admission, and then complete the scholarship application. The scholarship is open to eligible international students from countries worldwide and is not limited to any one nationality, but it is not available to students who do not need a Canadian study permit, such as Canadian citizens.",

  eligibilityAr: [
    "أن يكون المتقدم طالبًا دوليًا غير كندي ويحتاج إلى تصريح دراسة كندي للدراسة في جامعة تورونتو.",
    "أن يكون في السنة النهائية من المرحلة الثانوية خلال العام الدراسي 2026–2027، أو أن يكون قد تخرج من الثانوية في يونيو 2026 أو بعده.",
    "الحصول على ترشيح رسمي من مدرسة ثانوية مؤهلة ومعتمدة لدى جامعة تورونتو (وليس أي مدرسة بشكل تلقائي)، حيث يمكن لكل مدرسة ترشيح طالب واحد فقط سنويًا.",
    "التقدم للالتحاق ببرنامج بكالوريوس بدوام كامل في جامعة تورونتو لبدء الدراسة في سبتمبر 2027.",
    "ألا يكون المتقدم ملتحقًا بالفعل بدراسة ما بعد المرحلة الثانوية، وألا يبدأ دراسة ما بعد الثانوية في يناير 2027، سواء في جامعة تورونتو أو في أي مؤسسة أخرى.",
    "استيفاء شروط القبول الأكاديمية ومتطلبات اللغة الإنجليزية الخاصة بجامعة تورونتو والبرنامج المختار."
  ],

  eligibilityEn: [
    "Be an international student who is not a Canadian citizen and requires a Canadian study permit.",
    "Be in the final year of secondary school during the 2026–2027 academic year, or have graduated from secondary school no earlier than June 2026.",
    "Receive an official nomination from a secondary school that is eligible and verified by the University of Toronto (not every school qualifies automatically). Each school may nominate only one student per year.",
    "Apply for a full-time undergraduate program at the University of Toronto beginning in September 2027.",
    "Not already be attending post-secondary studies and not be starting post-secondary studies in January 2027, at the University of Toronto or any other institution.",
    "Meet the University of Toronto's academic admission and English-language requirements for the selected program."
  ],

  benefitsAr: [
    "تغطية الرسوم الدراسية بالكامل طوال مدة البكالوريوس.",
    "تغطية تكاليف الكتب الدراسية.",
    "تغطية الرسوم الجامعية الإضافية (Incidental Fees).",
    "توفير دعم كامل للسكن الجامعي لمدة تصل إلى أربع سنوات.",
    "فرصة الدراسة في جامعة تورونتو، إحدى الجامعات البحثية المعروفة عالميًا."
  ],

  benefitsEn: [
    "Full coverage of undergraduate tuition fees.",
    "Coverage of required books.",
    "Coverage of incidental university fees.",
    "Full residence support for up to four years.",
    "The opportunity to study at the University of Toronto, a globally recognized research university."
  ],

  documentsAr: [
    "الترشيح الرسمي من المدرسة الثانوية.",
    "طلب القبول الجامعي في جامعة تورونتو عبر نظام OUAC.",
    "طلب منحة بيرسون الإلكتروني الذي يتم الوصول إليه من خلال الرابط الخاص المرسل للمرشحين.",
    "كشوف الدرجات والشهادات الأكاديمية للمرحلة الثانوية.",
    "إثبات إجادة اللغة الإنجليزية إذا كان مطلوبًا وفق شروط القبول.",
    "أي مستندات إضافية تطلبها الجامعة من خلال بوابة المتقدم."
  ],

  documentsEn: [
    "Official nomination from the applicant's secondary school.",
    "University of Toronto admission application submitted through OUAC.",
    "Online Pearson Scholarship application accessed through the private link provided to nominated students.",
    "Secondary school transcripts and academic records.",
    "English-language proficiency evidence if required under the university's admission rules.",
    "Any additional documents requested through the university's applicant portal."
  ],

  stepsAr: [
    "تواصل مع إدارة مدرستك أو مستشار التوجيه للتأكد من أن مدرستك مؤهلة لترشيح الطلاب.",
    "تقدم المدرسة الترشيح الرسمي قبل الموعد النهائي للمدارس (9 أكتوبر 2026 في دورة 2026–2027).",
    "قدّم طلب الالتحاق بجامعة تورونتو عبر نظام OUAC قبل 16 أكتوبر 2026 ليُنظر في طلبك للمنحة.",
    "بعد الترشيح وتقديم طلب القبول، استخدم الرابط الخاص الذي ترسله المدرسة لإكمال طلب منحة بيرسون.",
    "أرسل طلب المنحة وجميع المستندات المطلوبة قبل 6 نوفمبر 2026.",
    "تابع رسائل الجامعة وبوابة المتقدم؛ يبدأ إبلاغ الحاصلين على المنحة من نهاية يناير 2027، ويُبلَّغ جميع المرشحين بحلول أبريل 2027."
  ],

  stepsEn: [
    "Contact your secondary school administration or guidance counselor to confirm that your school is eligible to nominate students.",
    "Your school submits the official nomination before the school deadline (9 October 2026 for the 2026–2027 cycle).",
    "Apply for admission to the University of Toronto through OUAC by 16 October 2026 to be considered for the scholarship.",
    "After nomination and submission of your university application, use the private scholarship link provided to you.",
    "Complete the Pearson application and submit all required documents by 6 November 2026.",
    "Monitor university communications and your applicant portal; recipients are notified starting at the end of January 2027, and all nominees are notified by April 2027."
  ],

  officialSources: [
    "https://future.utoronto.ca/pearson-scholarships",
    "https://future.utoronto.ca/deadlines"
  ]
},
  // 10. Australia Awards Scholarships (Australia)
{
  id: 10,
  slug: "australia-awards-scholarships-australia",
  title: "Australia Awards Scholarships",
  titleAr: "منح أستراليا الدراسية",
  type: "scholarship",
  categoryEn: "Government Scholarship",
  categoryAr: "منحة حكومية",
  countryCode: "AU",
  organization: "Australian Government (Department of Foreign Affairs and Trade - DFAT)",
  organizationAr: "الحكومة الأسترالية (وزارة الخارجية والتجارة - DFAT)",
  degreeLevel: ["Bachelor", "Master", "PhD"],
  degreeLevelAr: ["بكالوريوس", "ماجستير", "دكتوراه"],
  field: [
    "Public Policy & Governance",
    "Education & Health",
    "Engineering & Infrastructure",
    "Agriculture & Environment",
    "Economics & Development",
    "Business & Management",
    "Science & Technology",
    "Social Sciences"
  ],
  fieldAr: [
    "السياسات العامة والحوكمة",
    "التعليم والصحة",
    "الهندسة والبنية التحتية",
    "الزراعة والبيئة",
    "الاقتصاد والتنمية",
    "الأعمال والإدارة",
    "العلوم والتكنولوجيا",
    "العلوم الاجتماعية"
  ],
  funding: "varies",
  fundingAr: "يختلف التمويل والمزايا حسب برنامج الدولة المؤهلة وسياسة المنحة",
  amount: "Depending on the applicable rules and eligibility, benefits include full tuition fees, return economy-class air travel, an establishment allowance, a contribution to living expenses, Overseas Student Health Cover (OSHC), additional academic support where eligible, and fieldwork costs in eligible cases. Exact benefits are subject to the applicable country program and scholarship policy.",
  amountAr: "بحسب القواعد والاستحقاق، تشمل المزايا الرسوم الدراسية كاملة، وتذاكر السفر ذهابًا وعودة بالدرجة الاقتصادية، وبدل التأسيس، والمساهمة في تكاليف المعيشة، والتأمين الصحي للطلاب الأجانب (OSHC)، ودعمًا أكاديميًا إضافيًا عند الاستحقاق، وتكاليف العمل الميداني في الحالات المؤهلة. وتخضع المزايا التفصيلية لشروط برنامج بلد المتقدم وسياسة المنح الرسمية.",
  duration: "The minimum period required to complete the approved academic program, including any approved preparatory training.",
  durationAr: "المدة اللازمة لإكمال البرنامج الأكاديمي المعتمد، بما في ذلك أي تدريب تحضيري معتمد.",
  deadline: null,
  deadlineType: "country-specific",
  programUrl: "https://www.dfat.gov.au/people-to-people/australia-awards/australia-awards-scholarships",
  applicationUrl: "https://www.dfat.gov.au/people-to-people/australia-awards/how-to-apply-for-an-australia-awards-scholarship",

  applicationNoteEn: "Eligible countries, degree levels, priority fields, application dates and submission procedures vary by country. The 2027 intake round is closed. Most participating country programs had an application deadline of 30 April 2026, while Palau had a deadline of 30 June 2026. Applicants should always check the official country-specific dates and announcements. Applications are usually made through OASIS, with dedicated portals for some countries such as Indonesia and the Philippines. Some countries require hard-copy applications, and applicants who cannot apply online may be able to apply by mail, according to their country profile, which is the final reference for dates and documents. Scholars must leave Australia for a minimum of two years after completing the scholarship, or they incur a debt for the accrued cost of the scholarship. Dates for the next round were not confirmed at the time of the last check, so applicants should follow the official DFAT page and their country's Australia Awards program page.",
  applicationNoteAr: "تختلف الدول المؤهلة والدرجات العلمية والتخصصات ذات الأولوية ومواعيد التقديم وطرق إرسال الطلبات حسب بلد المتقدم. أُغلقت دورة التقديم لعام 2027. كان الموعد النهائي لمعظم برامج الدول المشاركة هو 30 أبريل 2026، بينما كان الموعد النهائي لبالاو 30 يونيو 2026. يجب على المتقدمين دائمًا مراجعة المواعيد والإعلانات الرسمية الخاصة ببلدهم. يكون التقديم عادةً عبر OASIS مع بوابات خاصة لبعض الدول مثل إندونيسيا والفلبين. تشترط بعض الدول التقديم الورقي، وقد يتمكن من لا يستطيع التقديم إلكترونيًا من التقديم بالبريد وفق ملف بلده، وهو المرجع النهائي للمواعيد والمستندات. يجب على الحاصل على المنحة مغادرة أستراليا لمدة لا تقل عن سنتين بعد إكمالها، وإلا طُولب بسداد التكاليف المتراكمة. لم تكن مواعيد الدورة التالية مؤكدة وقت آخر مراجعة، لذلك تابع صفحة DFAT الرسمية وصفحة برنامج بلدك.",

  featured: true,
  status: "closed",
  lastVerifiedAt: "2026-11-29",

  overviewAr:
    "تُعد Australia Awards Scholarships من أهم برامج المنح الحكومية الأسترالية الموجهة للطلاب والمهنيين من الدول الشريكة المشاركة والمؤهلة فقط، وتختلف قائمة الدول حسب البرنامج. تمول الحكومة الأسترالية هذه المنح من خلال وزارة الخارجية والتجارة (DFAT)، بهدف تطوير المهارات والقدرات القيادية ودعم التنمية في الدول المشاركة. تختلف الدول المؤهلة والتخصصات والدرجات الأكاديمية وشروط الخبرة المهنية ومواعيد التقديم وطرق إرسال الطلبات حسب بلد جنسية وإقامة المتقدم؛ فبعض البرامج تقتصر على الماجستير، وبعضها قد يتيح البكالوريوس أو الدكتوراه. لذلك يجب على كل متقدم مراجعة ملف بلده الرسمي قبل التقديم، ولا تعني أهلية دولة معينة أن جميع الدرجات أو التخصصات متاحة لمواطنيها.",

  overviewEn:
    "Australia Awards Scholarships are Australian Government-funded awards for eligible applicants from participating partner countries only; the list of eligible countries differs by program. Administered by the Department of Foreign Affairs and Trade (DFAT), the program aims to develop skills, leadership and professional capacity that contribute to development in participating countries. Eligible countries, study levels, priority fields, work experience requirements, application dates and submission procedures vary by country; some country programs offer Master's awards only, while others may also offer Bachelor's or Doctoral awards. Applicants must consult the official country profile before applying, as eligibility for one country does not mean that every degree level or field is available to its citizens.",

  eligibilityAr: [
    "أن يكون المتقدم مواطنًا من إحدى الدول المشاركة والمؤهلة في برنامج Australia Awards، وفق القائمة الرسمية الحالية.",
    "أن يستوفي شروط الجنسية والإقامة والتقديم من بلد مؤهل وفق ملف بلده، مع مراعاة الاستثناءات التي تسمح بها سياسة البرنامج.",
    "أن يستوفي الحد الأدنى للعمر والشروط الأكاديمية والمهنية المحددة في سياسة البرنامج وملف بلده.",
    "أن يكون البرنامج الأكاديمي والتخصص والدرجة العلمية المختارة ضمن الأولويات المتاحة للمتقدمين من بلده.",
    "استيفاء متطلبات الخبرة العملية أو الوظيفية إذا كانت مطلوبة في برنامج البلد.",
    "استيفاء شروط إجادة اللغة الإنجليزية ومتطلبات القبول الخاصة بالجامعة الأسترالية.",
    "ألا يكون المتقدم مواطنًا أستراليًا أو مقيمًا دائمًا في أستراليا، وأن يستوفي بقية شروط الأهلية المتعلقة بالهجرة والإقامة.",
    "الالتزام بشروط المنحة المتعلقة بالدراسة والعودة إلى بلد المتقدم بعد انتهاء المنحة، وفق سياسة البرنامج المطبقة، ومنها مغادرة أستراليا لمدة لا تقل عن سنتين بعد إكمال المنحة؛ وعدم الالتزام بذلك يؤدي إلى مطالبة الحاصل على المنحة بسداد التكاليف المتراكمة للمنحة.",
    "تقديم الطلب بالطريقة الرسمية المحددة لبلد المتقدم وقبل الموعد النهائي الخاص به."
  ],

  eligibilityEn: [
    "Be a citizen of a country currently participating in the Australia Awards program, according to the official eligibility list.",
    "Meet the citizenship, residency and application-location requirements specified in the relevant country profile, subject to any permitted policy exceptions.",
    "Meet the minimum age, academic and professional requirements established by the program and the applicant's country profile.",
    "Choose a degree level, academic program and field of study included among the priorities available to applicants from their country.",
    "Meet any required professional or employment experience criteria applicable to the country program.",
    "Meet English-language proficiency requirements and the admission requirements of the Australian institution.",
    "Not be an Australian citizen or permanent resident, and comply with the other applicable immigration and residency eligibility rules.",
    "Comply with the scholarship's study and post-award return requirements under the applicable program policy, including leaving Australia for a minimum of two years after completing the scholarship; failure to do so results in the scholar incurring a debt for the total accrued cost of the scholarship.",
    "Submit the application through the official channel specified for the applicant's country before its relevant deadline."
  ],

  benefitsAr: [
    "تغطية الرسوم الدراسية الكاملة للبرنامج الأكاديمي المعتمد.",
    "توفير تذاكر سفر دولية ذهابًا وعودة بالدرجة الاقتصادية وفق شروط المنحة.",
    "مخصص تأسيس أولي للمساعدة في تكاليف الاستقرار عند الوصول.",
    "مساهمة دورية في نفقات المعيشة وفق المعدلات الرسمية المعتمدة.",
    "تغطية التأمين الصحي للطلاب الدوليين (OSHC) وفق شروط البرنامج.",
    "دعم أكاديمي إضافي عند الاستحقاق، وتكاليف العمل الميداني في الحالات المؤهلة.",
    "فرصة بناء شبكة علاقات أكاديمية ومهنية دولية والانضمام إلى شبكة خريجي Australia Awards."
  ],

  benefitsEn: [
    "Full tuition fees for the approved academic program.",
    "Return economy-class international air travel under scholarship conditions.",
    "An establishment allowance to assist with initial settlement costs.",
    "A regular contribution to living expenses at approved rates.",
    "Overseas Student Health Cover (OSHC), subject to program rules.",
    "Additional academic support where eligible, plus fieldwork costs in eligible cases.",
    "Opportunities to develop international academic and professional networks and join the Australia Awards alumni community."
  ],

  documentsAr: [
    "إثبات الجنسية وجواز السفر أو وثائق الهوية المعتمدة.",
    "إثبات الإقامة في بلد مؤهل وفق شروط البرنامج.",
    "الشهادات الأكاديمية وكشوف الدرجات السابقة.",
    "السيرة الذاتية المهنية والأكاديمية.",
    "إثبات الخبرة العملية أو الوظيفية إذا كان مطلوبًا في ملف البلد.",
    "إثبات إجادة اللغة الإنجليزية وفق متطلبات البرنامج والجامعة.",
    "خطابات التوصية أو خطابات جهة العمل إذا كانت مطلوبة.",
    "المقترح البحثي أو بيان الغرض أو خطة الدراسة إذا تطلبها البرنامج.",
    "النماذج والإقرارات الإضافية المحددة في تعليمات التقديم الخاصة ببلد المتقدم."
  ],

  documentsEn: [
    "Proof of citizenship and an accepted passport or identity document.",
    "Evidence of residency in an eligible country, as required by the program.",
    "Academic certificates and previous transcripts.",
    "Professional and academic CV.",
    "Evidence of employment or professional experience, if required by the country profile.",
    "English-language proficiency evidence according to the program and university requirements.",
    "Reference letters or employer statements, if required.",
    "A research proposal, statement of purpose or study plan, if required.",
    "Additional application forms and declarations specified in the applicant's country instructions."
  ],

  stepsAr: [
    "راجع قائمة الدول المشاركة الرسمية وتأكد من أن جنسيتك وبلد إقامتك مؤهلان للبرنامج.",
    "افتح ملف بلدك واقرأ شروط الأهلية والتخصصات والدرجات الأكاديمية والأولويات المهنية المتاحة.",
    "تحقق من موعد فتح وإغلاق التقديم وطريقة إرسال الطلب، لأن المواعيد تختلف من دولة لأخرى.",
    "تواصل مع الجهة المسؤولة عن البرنامج في بلدك إذا احتجت إلى توضيح بشأن الأهلية أو المستندات.",
    "جهز الشهادات الأكاديمية والسيرة الذاتية وإثبات الخبرة واللغة والمستندات الأخرى المطلوبة.",
    "قدّم طلبك من خلال القناة الرسمية المحددة لبلدك قبل الموعد النهائي؛ يكون التقديم عادةً عبر OASIS، مع بوابات خاصة لبعض الدول مثل إندونيسيا والفلبين، وقد تشترط بعض الدول التقديم الورقي أو تسمح به بالبريد لمن لا يستطيع التقديم إلكترونيًا؛ وملف الدولة هو المرجع النهائي لطريقة التقديم والمستندات والمواعيد.",
    "تابع مراحل التقييم والاختبارات والمقابلات وإعلان النتائج وفق إجراءات برنامج بلدك.",
    "بعد الاختيار، استكمل إجراءات القبول الجامعي والتأشيرة الأسترالية ومتطلبات ما قبل السفر."
  ],

  stepsEn: [
    "Check the official participating-country list and confirm that your citizenship and residency meet the program requirements.",
    "Open your country's profile and review its eligibility criteria, available degree levels, priority fields and professional requirements.",
    "Check the application opening and closing dates and the required submission method, as these vary by country.",
    "Contact the relevant program office in your country if you need clarification about eligibility or documents.",
    "Prepare your academic records, CV, work experience evidence, English-language proof and other required documents.",
    "Submit your application through the official channel specified for your country before the applicable deadline. Applications are usually made through OASIS, with dedicated portals for some countries such as Indonesia and the Philippines. Some countries require hard-copy applications, or allow applying by mail if you cannot apply online; your country profile is the final reference for the submission method, documents and dates.",
    "Follow the assessment, testing, interview and selection procedures used by your country program.",
    "If selected, complete university admission, Australian student visa and pre-departure requirements."
  ],

  officialSources: [
    "https://www.dfat.gov.au/people-to-people/australia-awards/australia-awards-scholarships",
    "https://dfat.gov.au/people-to-people/australia-awards/frequently-asked-questions",
    "https://www.dfat.gov.au/people-to-people/australia-awards/how-to-apply-for-an-australia-awards-scholarship"
  ]
},
    // 11. MEXT Scholarship (Japan)
  {
    id: 11,
    slug: "mext-scholarship-japan",
    title: "MEXT Scholarship (Monbukagakusho)",
    titleAr: "منحة الحكومة اليابانية",
    type: "scholarship",
    categoryEn: "Government Scholarship",
    categoryAr: "منحة حكومية",
    countryCode: "JP",
    organization: "Ministry of Education, Culture, Sports, Science and Technology (MEXT)",
    organizationAr: "وزارة التعليم والثقافة والرياضة والعلوم والتكنولوجيا اليابانية (MEXT)",

    degreeLevel: ["Bachelor", "Master", "PhD"],
    degreeLevelAr: ["بكالوريوس", "ماجستير", "دكتوراه"],

    field: [
      "Engineering & Technology",
      "Natural Sciences & Mathematics",
      "Social Sciences & Humanities",
      "Economics & Business",
      "Education & Teacher Training"
    ],
    fieldAr: [
      "الهندسة والتكنولوجيا",
      "العلوم الطبيعية والرياضيات",
      "العلوم الاجتماعية والإنسانية",
      "الاقتصاد وإدارة الأعمال",
      "التعليم وتدريب المعلمين"
    ],

    funding: "fully-funded",
    fundingAr: "تمويل حكومي شامل وفق مسار المنحة",

    amount: "MEXT generally covers examination, entrance and tuition fees, provides a monthly stipend determined by the scholarship category and study level, and offers round-trip airfare subject to the applicable scholarship guidelines and conditions.",

    amountAr: "تغطي المنحة وفق قواعد البرنامج رسوم اختبارات القبول والتسجيل والرسوم الدراسية، وتوفر مخصصًا شهريًا يختلف حسب فئة المنحة والمرحلة الدراسية، بالإضافة إلى تذاكر السفر ذهابًا وإيابًا وفق الشروط والتعليمات الرسمية.",

    duration: "Duration varies by scholarship category and study level. It may include preparatory Japanese-language education or a preliminary research period where applicable.",

    durationAr: "تختلف المدة حسب فئة المنحة والمرحلة الدراسية، وقد تشمل فترة تحضيرية لدراسة اللغة اليابانية أو فترة بحثية أولية عند انطباق ذلك.",

    deadline: null,
    deadlineType: "country-specific",

    programUrl: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    applicationUrl: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",

    applicationNoteEn: "MEXT offers seven scholarship categories: Research Students, Teacher Training Students, Undergraduate Students, Japanese Studies Students, College of Technology Students, Specialized Training College Students and the Young Leaders Program (YLP). Applications go through Embassy Recommendation or University Recommendation, depending on the category. Some categories are available through the embassy route only, the YLP is nominated through official overseas recommending organizations, and not all universities have recommendation quotas. Eligibility, fields of study, documents and application dates vary by country, category and university, so check the Japanese embassy in your country or your chosen university. Dates for the next application round should not be assumed until officially announced. The Japanese Studies category is for university students already enrolled in Japanese language or culture programs outside Japan, not a general field open to all applicants.",

    applicationNoteAr: "تقدم MEXT سبع فئات للمنح: الباحثون، وتدريب المعلمين، والبكالوريوس، والدراسات اليابانية، والكليات التقنية، والمدارس المهنية المتخصصة، وبرنامج القادة الشباب (YLP). يتم التقديم عبر ترشيح السفارة اليابانية أو ترشيح الجامعة حسب الفئة. بعض الفئات متاحة عبر مسار السفارة فقط، ويُرشَّح طلاب برنامج القادة الشباب عبر جهات ترشيح رسمية في الخارج، ولا تملك كل الجامعات حصص ترشيح. تختلف شروط الأهلية والتخصصات والمستندات ومواعيد التقديم حسب الدولة والفئة والجامعة، لذلك راجع السفارة اليابانية في بلدك أو الجامعة التي تختارها. ولا ينبغي افتراض مواعيد الدورة التالية قبل الإعلان الرسمي عنها. وفئة الدراسات اليابانية مخصصة للطلاب الجامعيين المسجلين بالفعل في برامج اللغة أو الثقافة اليابانية خارج اليابان، وليست مجالًا عامًا متاحًا لجميع المتقدمين.",

    featured: true,
    status: "varies",
    lastVerifiedAt: "2026-11-29",

    overviewAr:
      "تُعد منحة MEXT من أبرز برامج المنح الحكومية اليابانية، وتقدمها وزارة التعليم والثقافة والرياضة والعلوم والتكنولوجيا للطلاب والباحثين الدوليين. تتكون المنحة من سبع فئات مختلفة، منها البكالوريوس والباحثون وتدريب المعلمين والكليات التقنية والمدارس المهنية المتخصصة والدراسات اليابانية وبرنامج القادة الشباب. يتم التقديم من خلال ترشيح السفارة اليابانية أو ترشيح الجامعة حسب الفئة المتاحة. تختلف شروط القبول والدرجات العلمية والتخصصات والمواعيد حسب فئة المنحة وبلد المتقدم. وفي مسار الباحثين، قد يبدأ الطالب بفترة بحثية غير منتظمة قبل الالتحاق ببرنامج الماجستير أو الدكتوراه، وفقًا لقواعد MEXT والجامعة المستضيفة.",

    overviewEn:
      "The MEXT Scholarship is a major Japanese government scholarship program offered by the Ministry of Education, Culture, Sports, Science and Technology. It includes seven categories, such as Undergraduate Students, Research Students, Teacher Training Students, College of Technology Students, Specialized Training College Students, Japanese Studies Students and the Young Leaders Program. Applications are submitted through Embassy Recommendation or University Recommendation, depending on the category. Eligibility, available study levels, academic fields and application schedules vary by scholarship category and country. Under the Research Students category, applicants may initially undertake a non-degree research period before progressing to a Master's or Doctoral program, subject to MEXT and university requirements.",

    eligibilityAr: [
      "أن يكون المتقدم من مواطني دولة لها علاقات دبلوماسية مع اليابان، وفق شروط فئة المنحة المختارة.",
      "استيفاء شروط السن والمؤهل الدراسي والتحصيل الأكاديمي المحددة في دليل فئة المنحة.",
      "استيفاء شروط الجنسية الخاصة بوزارة MEXT، بما في ذلك القواعد المتعلقة بالجنسية اليابانية والحالات المسموح بها.",
      "أن يكون التخصص أو المجال الدراسي مناسبًا لفئة المنحة ومتاحًا ضمن التخصصات التي تسمح بها الجهة المسؤولة عن الترشيح.",
      "استيفاء متطلبات اللغة اليابانية أو الإنجليزية حسب الفئة والجامعة، والاستعداد لدراسة اللغة اليابانية إذا كانت هناك فترة تحضيرية.",
      "تقديم الطلب من خلال السفارة اليابانية أو الجامعة المشاركة وفق المسار المحدد لفئة المنحة.",
      "الالتزام بالمواعيد والمستندات والاختبارات والمقابلات التي تحددها السفارة أو الجامعة."
    ],

    eligibilityEn: [
      "Be a national of a country that has diplomatic relations with Japan, subject to the requirements of the selected scholarship category.",
      "Meet the age, academic background and academic performance requirements specified in the relevant scholarship guidelines.",
      "Comply with MEXT nationality requirements, including the applicable rules concerning Japanese nationality and permitted exceptions.",
      "Choose an academic field that is appropriate for the scholarship category and available through the relevant recommending authority.",
      "Meet Japanese or English language requirements, as applicable, and be prepared to undertake Japanese-language training if required.",
      "Apply through the Japanese embassy or participating university according to the selected recommendation route.",
      "Meet the application deadlines and complete the documents, examinations and interviews required by the embassy or university."
    ],

    benefitsAr: [
      "تغطية الرسوم الدراسية ورسوم التسجيل والقبول وفق قواعد فئة المنحة.",
      "صرف مخصص شهري تختلف قيمته حسب فئة المنحة والمرحلة الدراسية.",
      "توفير تذاكر سفر دولية ذهابًا إلى اليابان وعودة منها وفق الشروط الرسمية.",
      "إمكانية الحصول على فترة تحضيرية لدراسة اللغة اليابانية أو مواد أكاديمية أخرى عند اشتراط ذلك.",
      "فرصة الدراسة أو إجراء البحوث في الجامعات والمؤسسات التعليمية اليابانية.",
      "الاستفادة من البيئة الأكاديمية والبحثية اليابانية وبناء علاقات أكاديمية ومهنية دولية."
    ],

    benefitsEn: [
      "Coverage of tuition, entrance and examination fees under the applicable scholarship category.",
      "A monthly stipend, with the amount determined by the scholarship category and study level.",
      "Round-trip international airfare subject to official scholarship conditions.",
      "Preparatory Japanese-language or other academic training where required.",
      "Opportunities to study or conduct research at Japanese universities and educational institutions.",
      "Access to Japan's academic and research environment and opportunities to build international academic and professional networks."
    ],

    documentsAr: [
      "استمارة التقديم الرسمية الخاصة بفئة المنحة المطلوبة.",
      "الشهادات الأكاديمية وكشوف الدرجات الرسمية.",
      "خطة الدراسة أو البحث ونموذج التخصص والبحث حسب الفئة.",
      "خطابات التوصية من المؤسسات التعليمية أو جهات العمل عند طلبها.",
      "الشهادة الطبية وفق النموذج الرسمي إذا كانت مطلوبة.",
      "إثبات الجنسية وجواز السفر أو وثائق الهوية المطلوبة.",
      "شهادات اللغة اليابانية أو الإنجليزية إن كانت مطلوبة أو متاحة.",
      "أي نماذج أو مستندات إضافية تحددها السفارة أو الجامعة في إعلان الدورة."
    ],

    documentsEn: [
      "The official application form for the selected scholarship category.",
      "Academic certificates and official transcripts.",
      "A study plan or research plan and field-of-study form, where required.",
      "Recommendation letters from educational institutions or employers, if requested.",
      "A medical certificate using the official form, if required.",
      "Proof of nationality, passport or other required identity documents.",
      "Japanese or English language certificates, where required or available.",
      "Any additional forms or documents specified by the embassy or university in the relevant application announcement."
    ],

    stepsAr: [
      "حدد فئة MEXT المناسبة لك، مثل البكالوريوس أو الباحثين أو إحدى الفئات الأخرى.",
      "راجع شروط الفئة والمرحلة الدراسية والتخصصات المتاحة في الإعلان الرسمي.",
      "حدد مسار التقديم المناسب: ترشيح السفارة اليابانية أو ترشيح الجامعة.",
      "راجع موقع السفارة اليابانية في بلدك أو الجامعة المشاركة لمعرفة مواعيد التقديم والمستندات المطلوبة.",
      "جهز الشهادات الأكاديمية وكشوف الدرجات وخطة الدراسة أو البحث وخطابات التوصية وبقية المستندات.",
      "قدّم الطلب من خلال الجهة الرسمية المحددة قبل الموعد النهائي.",
      "استكمل الاختبارات التحريرية والمقابلات ومراحل التقييم التي يحددها مسار المنحة.",
      "بعد الترشيح والاختيار النهائي، استكمل إجراءات القبول والسفر والتأشيرة وفق تعليمات MEXT."
    ],

    stepsEn: [
      "Identify the MEXT scholarship category that matches your academic background and goals.",
      "Review the official eligibility criteria, study level and available academic fields for that category.",
      "Choose the applicable application route: Embassy Recommendation or University Recommendation.",
      "Check the Japanese embassy in your country or the participating university for application dates and required documents.",
      "Prepare your academic records, study or research plan, recommendation letters and other required documents.",
      "Submit your application through the official authority before the applicable deadline.",
      "Complete the written examinations, interviews and assessment stages required by the selected route.",
      "If selected, complete university placement, travel and visa procedures according to MEXT instructions."
    ],

    officialSources: [
      "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
      "https://www.eg.emb-japan.go.jp/itpr_en/00_000042.html",
      "https://www.eg.emb-japan.go.jp/itpr_en/11_000001_00152.html",
      "https://www.eg.emb-japan.go.jp/itpr_en/11_000001_00151.html",
      "https://www.studyinjapan.go.jp/en/smap-stopj-applications-undergraduate.html",
      "https://www.studyinjapan.go.jp/en/smap-stopj-applications-research.html"
    ]
  },
      
  // 12. Global Korea Scholarship - Undergraduate (GKS-U) (South Korea)
  {
    id: 12,
    slug: "global-korea-scholarship-gks-south-korea",
    title: "Global Korea Scholarship – Undergraduate (GKS-U)",
    titleAr: "منحة الحكومة الكورية العالمية – مرحلة البكالوريوس (GKS-U)",
    type: "scholarship",
    categoryEn: "Government Scholarship",
    categoryAr: "منحة حكومية",
    countryCode: "KR",
    organization: "National Institute for International Education (NIIED)",
    organizationAr: "المعهد الوطني للتعليم الدولي الكوري (NIIED)",

    degreeLevel: ["Associate", "Bachelor"],
    degreeLevelAr: ["دبلوم مشارك", "بكالوريوس"],

    field: [
      "Engineering & ICT",
      "Natural Sciences & AI",
      "Business & International Studies",
      "Korean Language & Culture",
      "Public Policy & Social Sciences"
    ],
    fieldAr: [
      "الهندسة وتقنية المعلومات",
      "العلوم الطبيعية والذكاء الاصطناعي",
      "الأعمال والدراسات الدولية",
      "اللغة والثقافة الكورية",
      "السياسات العامة والعلوم الاجتماعية"
    ],

    funding: "fully-funded",
    fundingAr: "تمويل حكومي شامل وفق إرشادات ومسار المنحة",

    amount: "GKS-U benefits may include international airfare, tuition support, a monthly allowance, Korean language training support, settlement and completion allowances, and medical insurance. The exact benefits and amounts depend on the applicable annual guidelines, degree level and scholarship category.",

    amountAr: "قد تشمل مزايا GKS-U تذاكر السفر الدولية، ودعم الرسوم الدراسية، ومخصصًا شهريًا، ودعم دراسة اللغة الكورية، ومخصصات الاستقرار وإتمام الدراسة، والتأمين الصحي. وتختلف التفاصيل والقيم المالية وفق دليل الدورة السنوية والمرحلة الدراسية وفئة المنحة.",

    duration: "The scholarship period varies by degree level and program category and may include Korean language training before the degree program, where required by the applicable guidelines.",

    durationAr: "تختلف مدة المنحة حسب المرحلة الدراسية وفئة البرنامج، وقد تشمل فترة لدراسة اللغة الكورية قبل بدء البرنامج الأكاديمي إذا كانت مطلوبة وفق دليل الدورة.",

    deadline: null,
    deadlineType: "country-specific",

    programUrl: "https://www.studyinkorea.go.kr/en/plan/scholarship.do",
    applicationUrl: "https://www.studyinkorea.go.kr/ko/plan/gksNotice.do",

    applicationNoteEn: "This record covers the Undergraduate Program (Associate and Bachelor's degrees) only. The guidelines for the 2027 Undergraduate Program (GKS-U) were announced in September 2026. Applicants choose either the Embassy Track or the University Track. The published online application period for the Embassy Track was 15 to 30 September 2026, while in the University Track each participating university sets its own application period and procedures. This cycle has ended, so the program is not currently open for applications. The next application round and its dates should not be assumed until officially announced.",

    applicationNoteAr: "يخص هذا السجل برنامج المرحلة الجامعية فقط (دبلوم مشارك وبكالوريوس). نُشر دليل برنامج البكالوريوس لعام 2027 (GKS-U) في سبتمبر 2026. يختار المتقدم إما مسار السفارة (Embassy Track) أو مسار الجامعة (University Track). كانت فترة التقديم الإلكتروني المنشورة لمسار السفارة من 15 إلى 30 سبتمبر 2026، بينما تحدد كل جامعة مشاركة في مسار الجامعات فترة التقديم وإجراءاته الخاصة. انتهت هذه الدورة، ولذلك فالبرنامج غير متاح للتقديم حاليًا. ولا ينبغي افتراض مواعيد الدورة التالية قبل الإعلان الرسمي عنها.",

    featured: false,
    status: "closed",
    lastVerifiedAt: "2026-11-29",

    overviewAr:
      "تُعد Global Korea Scholarship – Undergraduate (GKS-U) منحة حكومية كورية يديرها المعهد الوطني للتعليم الدولي (NIIED)، وتهدف إلى دعم الطلاب الدوليين لدراسة مرحلة البكالوريوس أو الدبلوم المشارك (Associate) في الجامعات الكورية الجنوبية. يتوفر التقديم من خلال مسار السفارة (Embassy Track) أو مسار الجامعة (University Track)، وتختلف الشروط والمواعيد والجامعات والتخصصات المتاحة حسب الدورة السنوية. المجالات المذكورة في هذا السجل تصنيفات إرشادية وليست قائمة نهائية بالتخصصات المتاحة؛ إذ يجب الرجوع إلى ملف الجامعات والأقسام الرسمي الخاص بكل دورة. أما الماجستير والدكتوراه فلهما إعلان منفصل في سجل GKS للدراسات العليا.",

    overviewEn:
      "The Global Korea Scholarship – Undergraduate (GKS-U) is a Korean government scholarship administered by the National Institute for International Education (NIIED). It supports international students pursuing Associate or Bachelor's degrees at South Korean universities. Applicants may apply through the Embassy Track or University Track. Eligibility requirements, deadlines, participating universities and available academic fields vary by annual call. The fields listed in this record are general guidance categories, not a definitive list of available majors. Applicants must consult the official university and department information file for the relevant application cycle. Master's and Doctoral studies are announced separately and are covered by the GKS Graduate record.",

    eligibilityAr: [
      "أن يكون المتقدم من مواطني دولة مؤهلة وفق قائمة الدول والشروط المحددة في دليل الدورة.",
      "ألا يحمل المتقدم الجنسية الكورية، وألا يحمل أي من والديه الجنسية الكورية، وفق قواعد الأهلية الخاصة بالبرنامج.",
      "أن يكون عمر المتقدم أقل من 25 عامًا وفق تاريخ وشروط الدورة السنوية المعنية.",
      "استيفاء متطلبات الأداء الأكاديمي، مثل الحصول على 80% أو أكثر، أو أن يكون المتقدم ضمن أعلى 20% من دفعته، أو استيفاء الحد الأدنى المطلوب للمعدل التراكمي (CGPA) وفق دليل الدورة.",
      "استيفاء شروط المؤهل الدراسي والتخرج أو الموعد المتوقع للتخرج؛ وتختلف متطلبات المؤهل بين برنامج الدبلوم المشارك وبرنامج البكالوريوس.",
      "استيفاء المتطلبات الصحية والمستندات الرسمية المطلوبة.",
      "اختيار جامعة وتخصص مدرجين ضمن قائمة الجامعات والأقسام المشاركة في مسار المنحة.",
      "التقديم من خلال مسار السفارة أو مسار الجامعة وفق تعليمات الدورة والبلد.",
      "الالتزام بالمواعيد النهائية وإجراءات التقييم والاختيار التي تحددها الجهة المسؤولة."
    ],

    eligibilityEn: [
      "Be a citizen of an eligible country according to the participating-country list and the relevant annual guidelines.",
      "Neither the applicant nor either of the applicant's parents may hold Korean citizenship, subject to the program's nationality rules.",
      "Be under 25 years of age according to the age calculation date and requirements of the applicable annual guidelines.",
      "Meet the academic performance requirements, such as a score of 80% or higher, ranking within the top 20% of the applicant's class, or meeting the minimum required cumulative GPA (CGPA), as specified in the applicable guidelines.",
      "Meet the education and graduation or expected-graduation requirements. These requirements differ between the Associate Degree Program and Bachelor's Degree Program.",
      "Satisfy the applicable health requirements and provide the required official documents.",
      "Choose a university and academic department listed among the participating institutions for the relevant scholarship track.",
      "Apply through the Embassy Track or University Track according to the instructions for the relevant cycle and country.",
      "Meet the deadlines and selection procedures established by the responsible authority."
    ],

    benefitsAr: [
      "تغطية أو دعم الرسوم الدراسية وفق الحد الأقصى والقواعد المحددة في دليل GKS.",
      "تذاكر سفر دولية وفق شروط البرنامج.",
      "مخصص شهري للمعيشة وفق المعدلات المعتمدة في دليل الدورة.",
      "دعم دراسة اللغة الكورية خلال الفترة التحضيرية عند انطباق ذلك.",
      "مخصصات الاستقرار وإتمام الدراسة وفق قواعد البرنامج.",
      "تغطية أو دعم التأمين الصحي وفق الإرشادات الرسمية.",
      "فرصة الدراسة في الجامعات الكورية وبناء شبكة علاقات أكاديمية ومهنية دولية."
    ],

    benefitsEn: [
      "Tuition coverage or support subject to the limits and rules stated in the GKS guidelines.",
      "International airfare under the program's conditions.",
      "A monthly living allowance at the rates specified in the applicable guidelines.",
      "Korean language training support during the preparatory period where applicable.",
      "Settlement and completion allowances under program rules.",
      "Medical insurance coverage or support according to official guidelines.",
      "Opportunities to study at Korean universities and develop international academic and professional networks."
    ],

    documentsAr: [
      "نماذج التقديم الرسمية الخاصة بدورة GKS-U.",
      "بيان الشخصية وخطة الدراسة وفق النماذج الرسمية.",
      "الشهادات الدراسية وكشوف الدرجات الرسمية.",
      "خطابات التوصية المطلوبة وفق دليل الدورة.",
      "إثبات جنسية المتقدم ووالديه والمستندات المطلوبة لإثبات صلة القرابة.",
      "التقييم أو الشهادة الطبية وفق متطلبات البرنامج.",
      "شهادات اللغة الإنجليزية أو الكورية إن وجدت، وفق شروط الدورة.",
      "أي مستندات إضافية تحددها السفارة أو الجامعة المشاركة."
    ],

    documentsEn: [
      "Official GKS-U application forms for the relevant cycle.",
      "Personal statement and study plan using the official forms.",
      "Academic diplomas and official transcripts.",
      "Recommendation letters required by the applicable guidelines.",
      "Proof of the applicant's and parents' nationality and required family relationship documents.",
      "Medical assessment or certificate according to program requirements.",
      "English or Korean language certificates, if available and relevant to the application.",
      "Any additional documents required by the participating embassy or university."
    ],

    stepsAr: [
      "حدد البرنامج المناسب: دبلوم مشارك (Associate) أو بكالوريوس.",
      "راجع إعلان GKS-U الرسمي الخاص بالدورة المطلوبة.",
      "قارن بين مسار السفارة ومسار الجامعة وتأكد من أن المسار متاح لبلدك.",
      "راجع قائمة الجامعات والتخصصات المشاركة في المسار المختار.",
      "جهز النماذج الرسمية والشهادات الأكاديمية وخطابات التوصية وإثبات الجنسية والمستندات الطبية.",
      "قدّم الطلب إلى السفارة الكورية أو الجامعة المشاركة وفق تعليمات المسار والموعد النهائي المحدد.",
      "تابع مراحل الفرز والمقابلات والترشيح والاختيار النهائي وفق جدول الدورة.",
      "بعد القبول النهائي، استكمل إجراءات التأشيرة والسفر والالتحاق بالجامعة في كوريا الجنوبية."
    ],

    stepsEn: [
      "Identify the appropriate program: Associate or Bachelor's degree.",
      "Review the official GKS-U announcement for the relevant application cycle.",
      "Compare the Embassy Track and University Track and confirm which route is available for your country.",
      "Check the participating university and department lists for the selected track.",
      "Prepare the official forms, academic records, recommendation letters, nationality documents and medical documents.",
      "Submit your application to the Korean embassy or participating university according to the selected route and its deadline.",
      "Follow the screening, interview, nomination and final selection stages according to the annual schedule.",
      "After final selection, complete visa, travel and university enrollment procedures in South Korea."
    ],

    officialSources: [
      "https://www.studyinkorea.go.kr/en/plan/scholarship.do",
      "https://www.studyinkorea.go.kr/ko/plan/gksNotice.do",
      "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4522",
      "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4527"
    ]
  },
    // 13. Canada Express Entry - Federal Skilled Worker Program (FSWP)
  {
    id: 13,
    slug: "canada-express-entry-federal-skilled-worker-program",
    title: "Canada Express Entry – Federal Skilled Worker Program (FSWP)",
    titleAr: "الهجرة إلى كندا عبر نظام الدخول السريع – برنامج العمالة الماهرة الفيدرالي (Express Entry – FSWP)",
    type: "migration",
    categoryEn: "Immigration Pathway",
    categoryAr: "مسار هجرة",
    countryCode: "CA",
    organization: "Immigration, Refugees and Citizenship Canada (IRCC)",
    organizationAr: "وزارة الهجرة واللاجئين والمواطنة الكندية (IRCC)",

    degreeLevel: ["Not specified"],
    degreeLevelAr: ["غير محدد"],

    field: ["Skilled occupations (NOC TEER 0, 1, 2 and 3)"],
    fieldAr: ["المهن الماهرة (فئات TEER 0 و1 و2 و3 في التصنيف الكندي للمهن NOC)"],

    funding: "self-funded",
    fundingAr: "مسار هجرة ذاتي التمويل؛ وليس منحة دراسية ولا يقدم تمويلًا ماليًا",

    amount: "A self-funded immigration pathway, not a scholarship or financial grant. Eligible applicants may obtain Canadian permanent resident status after meeting the selection requirements and receiving approval of their permanent residence application. Applicants are responsible for language tests, credential assessments, settlement funds (unless exempt), medical examinations, documentation, immigration fees and travel expenses.",

    amountAr: "مسار هجرة ذاتي التمويل وليس منحة دراسية أو برنامجًا يقدم تمويلًا ماليًا. يتيح للمتقدم المؤهل الحصول على الإقامة الدائمة الكندية بعد استيفاء شروط الاختيار والموافقة على طلبه. يتحمل المتقدم تكاليف اختبارات اللغة وتقييم الشهادات وإثبات أموال الاستقرار (ما لم يكن معفى) والفحوص الطبية والوثائق ورسوم الهجرة والسفر.",

    duration: "No fixed program duration. Candidates remain in the Express Entry pool according to the validity of their profile and eligibility. If invited to apply, the permanent residence application must generally be submitted within 60 days of receiving the Invitation to Apply (ITA).",

    durationAr: "لا توجد مدة ثابتة للبرنامج. يبقى المرشحون في مجموعة Express Entry وفق صلاحية ملفاتهم واستمرار أهليتهم. وإذا وُجّهت لهم دعوة للتقديم، فيجب عادةً تقديم طلب الإقامة الدائمة خلال 60 يومًا من استلام الدعوة (ITA).",

    deadline: null,
    deadlineType: "rolling",

    programUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html",
    applicationUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/create-profile.html",

    applicationNoteEn: "Express Entry has no fixed application deadline. Eligible candidates create an online profile and enter the pool, and IRCC issues Invitations to Apply (ITAs) in periodic rounds based on Comprehensive Ranking System (CRS) scores and the type of round. Creating a profile does not guarantee an invitation, and an invitation is not final approval of permanent residence. This is an immigration pathway, not a scholarship.",

    applicationNoteAr: "لا يوجد موعد نهائي ثابت للتقديم في نظام Express Entry. ينشئ المرشح المؤهل ملفًا إلكترونيًا ويدخل مجموعة المرشحين، وتصدر IRCC دعوات للتقديم (ITA) في جولات دورية وفق نقاط نظام التصنيف الشامل (CRS) ونوع الجولة. إنشاء الملف لا يضمن الحصول على دعوة، والدعوة ليست موافقة نهائية على الإقامة الدائمة. هذا مسار هجرة وليس منحة دراسية.",

    featured: false,
    status: "open",
    lastVerifiedAt: "2026-11-30",

    overviewAr:
      "برنامج العمالة الماهرة الفيدرالي (FSWP) هو أحد البرامج الثلاثة ضمن نظام الدخول السريع (Express Entry) في كندا، وهو موجه للعمال المهرة ذوي الخبرة المهنية خارج كندا الذين يرغبون في الحصول على الإقامة الدائمة. يعتمد الاختيار على التعليم والخبرة العملية والقدرة اللغوية وعوامل أخرى. يجب على المتقدم استيفاء الحد الأدنى من المتطلبات (الخبرة المهارية واللغة والتعليم)، ثم تحقيق 67 نقطة على الأقل من أصل 100 في شبكة اختيار البرنامج، وبعدها يمكنه إنشاء ملف في Express Entry. تختلف نقاط أهلية البرنامج عن نقاط CRS المستخدمة لترتيب المرشحين داخل المجموعة.",

    overviewEn:
      "The Federal Skilled Worker Program (FSWP) is one of the three programs managed through Canada's Express Entry system. It is designed for skilled workers with foreign work experience who want to become permanent residents. Selection is based on education, work experience, language skills and other criteria. Applicants must first meet the minimum requirements (skilled work experience, language ability and education), then score at least 67 out of 100 on the program's selection factors before submitting a profile to the Express Entry pool. These eligibility points are different from the Comprehensive Ranking System (CRS) points used to rank candidates in the pool.",

    eligibilityAr: [
      "أن تكون لديك خبرة عمل ماهرة مدفوعة الأجر خلال آخر 10 سنوات في مهنة تقع ضمن إحدى فئات TEER 0 أو TEER 1 أو TEER 2 أو TEER 3 وفق التصنيف الوطني للمهن الكندي (NOC)، داخل كندا أو خارجها.",
      "أن تكون الخبرة في مهنتك الأساسية (Primary Occupation)، وأن تتوافق المهام الفعلية التي أديتها مع العبارة الرئيسية (Lead Statement) وأغلب المهام الرئيسية في وصف المهنة بتصنيف NOC.",
      "امتلاك سنة واحدة على الأقل من الخبرة المستمرة، أو ما يعادلها من العمل بدوام جزئي، بإجمالي 1,560 ساعة عمل مؤهلة. لا تُحتسب ساعات العمل التي تتجاوز 30 ساعة أسبوعيًا. ولا يُعد العمل التطوعي أو التدريب غير المدفوع خبرة مؤهلة.",
      "اجتياز اختبار لغة معتمد من IRCC باللغة الإنجليزية أو الفرنسية، وتحقيق CLB 7 أو NCLC 7 على الأقل في كل مهارة من المهارات الأربع: الاستماع والتحدث والقراءة والكتابة.",
      "الحصول على شهادة دراسية كندية من مؤسسة ثانوية أو ما بعد ثانوية، أو تقديم مؤهل دراسي أجنبي مكتمل مع تقرير تقييم المؤهلات التعليمية (ECA) لأغراض الهجرة.",
      "الحصول على 67 نقطة على الأقل من أصل 100 في شبكة اختيار العمالة الماهرة الفيدرالية (FSWP Selection Factors). هذه النقاط تحدد أهلية البرنامج، وهي مختلفة عن نقاط نظام التصنيف الشامل CRS المستخدم لترتيب المرشحين داخل مجموعة Express Entry.",
      "توفير أموال كافية للاستقرار في كندا لك ولأسرتك. ولا يلزم إثبات الأموال إذا كنت مخولًا قانونيًا بالعمل في كندا حاليًا ولديك عرض عمل صالح من صاحب عمل في كندا.",
      "أن تكون مستوفيًا لمتطلبات القبول في كندا (Admissibility)، فقد يُرفض دخول بعض الأشخاص لأسباب أمنية أو جنائية أو طبية.",
      "أن تنوي الإقامة خارج مقاطعة كيبيك؛ إذ تختار كيبيك العمالة الماهرة بنظامها الخاص.",
      "استيفاء بقية الشروط والوثائق التي تحددها IRCC وقت تقديم الملف."
    ],

    eligibilityEn: [
      "Have paid skilled work experience within the last 10 years, in Canada or abroad, in an occupation classified under NOC TEER 0, 1, 2 or 3.",
      "The work experience must be in your primary occupation, and you must have performed the actions in the lead statement and most of the main duties of the NOC job description.",
      "Have at least one year of continuous work, or an equivalent amount of part-time work, totaling 1,560 hours. Hours above 30 per week are not counted, and volunteer work or unpaid internships do not count.",
      "Take an IRCC-approved English or French language test and achieve at least CLB 7 or NCLC 7 in each of the four abilities: listening, speaking, reading and writing.",
      "Have a Canadian secondary or post-secondary credential, or a completed foreign educational credential supported by an Educational Credential Assessment (ECA) for immigration purposes.",
      "Score at least 67 out of 100 on the Federal Skilled Worker Program selection factors grid. These eligibility points are different from the Comprehensive Ranking System (CRS) points used to rank candidates in the Express Entry pool.",
      "Show enough funds to settle in Canada with your family. Proof of funds is not required if you are currently able to legally work in Canada and have a valid job offer from an employer in Canada.",
      "Be admissible to Canada. Some people may be refused entry for security, criminal or medical reasons.",
      "Plan to live outside the province of Quebec, which selects its own skilled workers.",
      "Meet all additional requirements and provide the documents requested by IRCC at the time of application."
    ],

    benefitsAr: [
      "إمكانية الحصول على الإقامة الدائمة الكندية بعد الموافقة على الطلب.",
      "حق العيش والعمل في كندا وفق القوانين المعمول بها.",
      "إمكانية الاستفادة من الرعاية الصحية العامة والمزايا الاجتماعية وفق شروط الأهلية وقواعد المقاطعة.",
      "لا يوجد تمويل مالي أو منحة؛ ويتحمل المتقدم جميع التكاليف."
    ],

    benefitsEn: [
      "The possibility of obtaining Canadian permanent resident status once the application is approved.",
      "The right to live and work in Canada subject to applicable laws.",
      "Possible access to public healthcare and social benefits according to provincial rules and eligibility requirements.",
      "No funding or grant is provided; applicants cover all costs themselves."
    ],

    documentsAr: [
      "سجلات الخبرة العملية التي تثبت الخبرة في المهنة الأساسية.",
      "الشهادات الدراسية الكندية أو الأجنبية.",
      "نتائج اختبار اللغة المعتمد من IRCC.",
      "تقرير تقييم المؤهلات التعليمية (ECA) للمؤهلات الأجنبية.",
      "معلومات أفراد الأسرة.",
      "إثبات أموال الاستقرار عند انطباقه.",
      "أي مستندات أو فحوص طبية أو بيانات بيومترية تطلبها IRCC بعد الحصول على الدعوة."
    ],

    documentsEn: [
      "Work records showing experience in your primary occupation.",
      "Canadian or foreign educational credentials.",
      "Results of an IRCC-approved language test.",
      "An Educational Credential Assessment (ECA) report for foreign credentials.",
      "Information about family members.",
      "Proof of settlement funds, where applicable.",
      "Any documents, medical examinations or biometrics requested by IRCC after you receive an invitation."
    ],

    stepsAr: [
      "تحقق أولًا من استيفائك لشروط برنامج Federal Skilled Worker Program، بما في ذلك الخبرة المهنية واللغة والتعليم.",
      "حدد رمز مهنتك الصحيح وفق التصنيف الوطني للمهن الكندي (NOC)، وتأكد من أن مهام عملك تتوافق مع المهنة التي ستعتمد عليها في طلب الهجرة.",
      "احجز اختبار لغة معتمدًا من IRCC، واحصل على النتائج المطلوبة في المهارات الأربع.",
      "إذا كان مؤهلك الدراسي صادرًا من خارج كندا، احصل على تقرير تقييم المؤهلات التعليمية (ECA) من جهة معتمدة لأغراض الهجرة.",
      "احسب نقاط أهليتك في شبكة FSWP من أصل 100 نقطة، وتأكد من تحقيق الحد الأدنى البالغ 67 نقطة.",
      "جهّز بيانات الخبرة العملية والشهادات الدراسية ونتائج اللغة وتقرير ECA ومعلومات أفراد الأسرة وإثبات الأموال عند انطباقه.",
      "أنشئ ملف Express Entry الإلكتروني من خلال بوابة IRCC. إنشاء الملف لا يضمن الحصول على دعوة، ولا يعني الموافقة على الإقامة الدائمة.",
      "إذا استوفيت شروط البرنامج، ستدخل مجموعة المرشحين، ويمكن أن تحصل على دعوة للتقديم (ITA) وفق جولات الدعوات وترتيب نقاط CRS ونوع الجولة.",
      "بعد الحصول على الدعوة، قدّم طلب الإقامة الدائمة الإلكتروني وارفع المستندات المطلوبة وسدد الرسوم واستكمل الفحص الطبي والبيانات البيومترية أو أي متطلبات إضافية خلال المهلة المحددة في الدعوة، وهي عادةً 60 يومًا.",
      "انتظر قرار IRCC بشأن الطلب. لا تعتبر الدعوة وحدها موافقة نهائية على الإقامة الدائمة.",
      "بعد الموافقة، استكمل إجراءات تأكيد الإقامة الدائمة والسفر إلى كندا وفق التعليمات الرسمية."
    ],

    stepsEn: [
      "Check whether you meet the Federal Skilled Worker Program requirements, including work experience, language ability and education.",
      "Identify the correct National Occupational Classification (NOC) code for your occupation and make sure your actual job duties match the occupation you intend to use for your application.",
      "Take an IRCC-approved language test and obtain the required scores in all four language abilities.",
      "If your educational credential was issued outside Canada, obtain an Educational Credential Assessment (ECA) from a designated organization for immigration purposes.",
      "Calculate your eligibility score under the FSWP selection factors grid and make sure you meet the minimum of 67 out of 100 points.",
      "Prepare your work records, academic credentials, language results, ECA report, family information and proof of settlement funds where applicable.",
      "Create an Express Entry profile through the IRCC online system. Creating a profile does not guarantee an invitation or approval for permanent residence.",
      "If eligible, you may enter the Express Entry pool and be considered in invitation rounds according to CRS ranking and the type of round.",
      "If you receive an Invitation to Apply (ITA), submit your electronic permanent residence application, upload the required documents, pay the applicable fees and complete medical examinations, biometrics or additional requirements within the deadline stated in your invitation, which is generally 60 days.",
      "Wait for IRCC to assess your application. An invitation is not the same as final approval for permanent residence.",
      "After approval, complete the permanent residence confirmation and travel procedures according to the official instructions."
    ],

    officialSources: [
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/who-can-apply/federal-skilled-workers.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/create-profile.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/education-assessment.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/proof-funds.html",
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/rounds-invitations.html"
    ]
  },
  // 14. Rhodes Scholarship - University of Oxford (United Kingdom)
  {
    id: 14,
    slug: "rhodes-scholarship-oxford-united-kingdom",
    title: "Rhodes Scholarship at the University of Oxford",
    titleAr: "منحة رودس للدراسات العليا في جامعة أكسفورد – المملكة المتحدة (Rhodes Scholarship)",
    type: "scholarship",
    categoryEn: "Postgraduate Scholarship",
    categoryAr: "منحة دراسات عليا",
    countryCode: "GB",
    organization: "The Rhodes Trust in partnership with the University of Oxford",
    organizationAr: "مؤسسة رودس (Rhodes Trust) بالتعاون مع جامعة أكسفورد",

    degreeLevel: ["Master", "PhD"],
    degreeLevelAr: ["ماجستير", "دكتوراه"],

    field: ["Most full-time postgraduate courses at the University of Oxford"],
    fieldAr: ["معظم برامج الدراسات العليا بدوام كامل في جامعة أكسفورد"],

    funding: "fully-funded",
    fundingAr: "تمويل كامل لرسوم البرنامج الدراسي مع مخصص سنوي ودعم للتأشيرة والسفر",

    amount: "Covers University of Oxford course fees and provides an annual stipend. For the 2026–27 academic year the stipend is £21,060 per year (£1,755 per month), from which scholars pay all living expenses, including accommodation; it is not sufficient to cover partners or dependents. After selection, the Rhodes Trust also covers the University of Oxford application fee, student visa fees and the Immigration Health Surcharge (IHS), and two economy-class flights to and from the UK (at the start and end of studies). Scholars also receive a settling-in allowance on arrival. Check the Trust's current figures before applying, as the stipend changes by year.",

    amountAr: "تغطي المنحة رسوم البرنامج الدراسي في جامعة أكسفورد وتوفر مخصصًا سنويًا. في العام الدراسي 2026–27 يبلغ المخصص السنوي 21,060 جنيهًا إسترلينيًا، أي 1,755 جنيهًا شهريًا، ويتحمل الطالب منه جميع نفقات المعيشة بما فيها السكن، ولا يكفي لتغطية الشريك أو المعالين. وبعد الاختيار تغطي مؤسسة رودس أيضًا رسوم التقديم إلى جامعة أكسفورد ورسوم تأشيرة الطالب ورسوم الرعاية الصحية (IHS) وتذكرتي سفر بالدرجة الاقتصادية من وإلى المملكة المتحدة (عند بداية الدراسة ونهايتها). كما يحصل الطلاب على بدل استقرار عند الوصول. تحقق من الأرقام الحالية لدى المؤسسة قبل التقديم، فالمخصص يتغير من عام لآخر.",

    duration: "Two or more years, depending on the course; two years is the minimum. Funding for a doctorate (DPhil) is subject to additional conditions and limits set out in the Conditions of Tenure document, which also lists the permitted combinations of degrees and how many years are covered.",

    durationAr: "عامان أو أكثر حسب البرنامج الدراسي، والعامان هما الحد الأدنى. ويخضع تمويل الدكتوراه (DPhil) لشروط وحدود إضافية وردت في وثيقة شروط المنحة (Conditions of Tenure)، والتي تحدد أيضًا التركيبات المسموحة للدرجات وعدد السنوات المغطاة.",

    deadline: null,
    deadlineType: "country-specific",

    programUrl: "https://www.rhodeshouse.ox.ac.uk/scholarships/the-rhodes-scholarship/",
    applicationUrl: "https://www.rhodeshouse.ox.ac.uk/scholarships/applying-for-the-scholarship/",

    applicationNoteEn: "Applications for the Rhodes Scholarship are currently closed. The Rhodes Trust states that applications will reopen in 2027 for entry to the University of Oxford in 2028. Applications are made through a Rhodes constituency, and deadlines and requirements differ by constituency, so use the official eligibility checker. The Rhodes Trust has suspended the Global Rhodes Scholarships and has said it will focus on its established constituency network, so the Global route is not available.",

    applicationNoteAr: "باب التقديم لمنحة رودس مغلق حاليًا. وتذكر مؤسسة رودس أن التقديم سيُفتح مجددًا في 2027 للالتحاق بجامعة أكسفورد في 2028. يتم التقديم عبر إحدى دوائر رودس الجغرافية (Constituencies)، وتختلف المواعيد والشروط حسب الدائرة، لذلك استخدم أداة التحقق الرسمية من الأهلية. وقد علّقت المؤسسة منح Global Rhodes Scholarships وذكرت أنها ستركز على شبكة الدوائر الجغرافية القائمة، ولذلك فمسار Global غير متاح.",

    featured: false,
    status: "closed",
    lastVerifiedAt: "2026-11-30",

    overviewAr:
      "تُعد منحة رودس منحة دراسات عليا ممولة بالكامل تتيح لأشخاص موهوبين من مختلف أنحاء العالم الدراسة بدوام كامل في جامعة أكسفورد. يقوم الاختيار على الجدارة، بهدف إعداد قادة يخدمون المجتمع وتعزيز التفاهم والسلام الدوليين. يمكن للمتقدم الدراسة في معظم برامج الدراسات العليا بدوام كامل في أي مجال تقريبًا في أكسفورد. يتم التقديم عبر دوائر رودس الجغرافية (Constituencies)، وتختلف شروط الأهلية والمواعيد حسب الدائرة.",

    overviewEn:
      "The Rhodes Scholarship is a fully funded postgraduate award that enables talented people from around the world to study full-time at the University of Oxford. Selection is merit-based, with the aim of developing public-spirited leaders and promoting international understanding and peace. Scholars can apply to study most full-time postgraduate courses in almost any field offered by Oxford. Applications are made through Rhodes constituencies, and eligibility requirements and deadlines differ by constituency.",

    eligibilityAr: [
      "أن يكون المتقدم مؤهلًا للتقديم من خلال إحدى دوائر رودس الجغرافية (Rhodes Constituencies)، مع استيفاء شروط الجنسية أو الإقامة أو الارتباط الجغرافي الخاصة بتلك الدائرة.",
      "ملاحظة مهمة: علّقت مؤسسة رودس منح Global Rhodes Scholarships وذكرت أنها ستركز على شبكة الدوائر الجغرافية القائمة؛ لذلك فمسار Global غير متاح.",
      "بالنسبة للمتقدمين من الدول التي لا تمتلك دائرة رودس مستقلة، يجب التحقق من أهلية جنسيتهم وارتباطهم الجغرافي عبر أداة التحقق الرسمية؛ ولا تعني المنحة أنها متاحة لجميع الجنسيات.",
      "استيفاء الحد الأدنى والأقصى للعمر وتاريخ احتساب العمر المحدد في دليل الدائرة الجغرافية المختارة. تختلف الحدود بين الدوائر.",
      "الحصول على درجة البكالوريوس أو استكمالها في الوقت الذي تحدده قواعد الدائرة ومتطلبات القبول في جامعة أكسفورد.",
      "امتلاك سجل أكاديمي متميز يؤهل المتقدم للقبول في برنامج الدراسات العليا المختار. وتختلف متطلبات المعدل والمؤهل حسب الدائرة والبرنامج.",
      "إظهار التميز الفكري والتحصيل الأكاديمي والقيادة وقوة الشخصية والقدرة على المبادرة والالتزام بخدمة الآخرين وإحداث أثر إيجابي في المجتمع.",
      "استيفاء شروط اللغة الإنجليزية ومتطلبات القبول الأكاديمي الخاصة بالبرنامج المختار في جامعة أكسفورد.",
      "اختيار برنامج دراسات عليا مؤهل للتمويل ضمن قواعد Rhodes Trust، والتحقق من متطلبات القبول الخاصة بالقسم الأكاديمي في أكسفورد.",
      "تقديم الطلب خلال الموعد المحدد للدائرة الجغرافية، مع الالتزام بمتطلبات خطابات التوصية والمقابلات وأي إجراءات ترشيح أو اعتماد جامعي مطلوبة."
    ],

    eligibilityEn: [
      "Be eligible to apply through one of the Rhodes constituencies, meeting the nationality, residency or geographical connection requirements of the relevant constituency.",
      "Important: The Rhodes Trust has suspended the Global Rhodes Scholarships and has said it will focus on its established constituency network, so the Global route is not available.",
      "Applicants from countries without their own Rhodes constituency must check their nationality and geographical eligibility through the official eligibility checker. The scholarship is not automatically available to every nationality.",
      "Meet the minimum and maximum age requirements and the age calculation date specified by the selected constituency. Age limits differ between constituencies.",
      "Hold or complete an undergraduate degree by the date required under the relevant constituency rules and the University of Oxford admission requirements.",
      "Have an outstanding academic record that meets the admission requirements of the selected Oxford postgraduate course. Academic and grade requirements vary by constituency and course.",
      "Demonstrate intellectual excellence, academic achievement, leadership, strong character, initiative and a commitment to serving others and making a positive impact.",
      "Meet the English language proficiency and academic admission requirements of the selected University of Oxford course.",
      "Choose a postgraduate course eligible for Rhodes funding and verify the admission requirements of the relevant Oxford department.",
      "Submit the application by the deadline for the relevant constituency and meet its requirements for references, interviews and any institutional nomination or endorsement procedures."
    ],

    benefitsAr: [
      "تغطية رسوم البرنامج الدراسي في جامعة أكسفورد.",
      "مخصص سنوي (21,060 جنيهًا إسترلينيًا، أي 1,755 جنيهًا شهريًا، للعام الدراسي 2026–27) يتحمل منه الطالب نفقات المعيشة بما فيها السكن.",
      "تغطية رسوم التقديم إلى جامعة أكسفورد بعد الاختيار.",
      "تغطية رسوم تأشيرة الطالب ورسوم الرعاية الصحية (IHS).",
      "تذكرتا سفر بالدرجة الاقتصادية من وإلى المملكة المتحدة، عند بداية الدراسة ونهايتها.",
      "بدل استقرار عند الوصول إلى أكسفورد.",
      "الانضمام إلى مجتمع رودس العالمي والاستفادة من برامج Rhodes House ودعم فريق المنحة."
    ],

    benefitsEn: [
      "University of Oxford course fees.",
      "An annual stipend (£21,060 per year, or £1,755 per month, for 2026–27) from which scholars pay living expenses, including accommodation.",
      "Coverage of the University of Oxford application fee after selection.",
      "Coverage of student visa fees and the Immigration Health Surcharge (IHS).",
      "Two economy-class flights to and from the UK, at the start and end of studies.",
      "A settling-in allowance on arrival in Oxford.",
      "Membership of the global Rhodes community, Rhodes House programming and support from the Scholar Team."
    ],

    documentsAr: [
      "السيرة الذاتية الأكاديمية والمهنية.",
      "كشوف الدرجات وشهادات التخرج.",
      "البيان الشخصي.",
      "خطابات التوصية وفق العدد والمواصفات التي تحددها الدائرة.",
      "النماذج والمستندات الإضافية التي تطلبها دائرتك الجغرافية، بما في ذلك أي اعتماد أو ترشيح جامعي عند اشتراطه.",
      "إثبات استيفاء متطلبات اللغة والقبول في البرنامج المختار بجامعة أكسفورد."
    ],

    documentsEn: [
      "Academic and professional CV.",
      "Transcripts and degree certificates.",
      "Personal statement.",
      "Recommendation letters, in the number and format specified by your constituency.",
      "Any additional forms and documents required by your constituency, including institutional endorsement or nomination where required.",
      "Evidence that you meet the language and admission requirements of the selected Oxford course."
    ],

    stepsAr: [
      "ابدأ باستخدام أداة التحقق الرسمية على موقع Rhodes Trust لتحديد ما إذا كانت جنسيتك أو إقامتك أو ارتباطك الجغرافي يسمح لك بالتقديم من خلال إحدى الدوائر المعتمدة.",
      "تحقق من أن دائرتك الجغرافية تشارك في البرنامج، وانتبه إلى أن مسار Global Rhodes Scholarship غير متاح.",
      "افتح صفحة Information for Candidates الخاصة بدائرتك، واقرأ شروط الجنسية والإقامة والعمر والمؤهل الأكاديمي والمواعيد النهائية. ويُتوقع فتح باب التقديم في 2027 للالتحاق بأكسفورد في 2028.",
      "راجع برامج الدراسات العليا المتاحة في جامعة أكسفورد، وتأكد من أن البرنامج الذي اخترته مؤهل للتمويل وأنك تستوفي شروط القبول الخاصة به.",
      "جهّز السيرة الذاتية وكشوف الدرجات وشهادات التخرج والبيان الشخصي وأي مستندات أخرى تطلبها دائرتك.",
      "اطلب خطابات التوصية من الأشخاص المناسبين وفق العدد والمواصفات التي يحددها دليل الدائرة.",
      "إذا كانت دائرتك تتطلب ترشيحًا أو اعتمادًا من الجامعة، أكمل إجراءات الترشيح الداخلي قبل الموعد المحدد.",
      "قدّم طلب Rhodes Scholarship عبر نظام التقديم الرسمي الخاص بدائرتك قبل انتهاء الموعد النهائي.",
      "تابع رسائل مؤسسة رودس، واستعد لمراحل التقييم والمقابلات إذا تم اختيارك للقائمة المختصرة.",
      "إذا تم اختيارك، استكمل إجراءات القبول الأكاديمي في جامعة أكسفورد والتأشيرة والسفر وفق تعليمات المؤسسة والجامعة."
    ],

    stepsEn: [
      "Start by using the official Rhodes Trust eligibility checker to determine whether your nationality, residency or geographical connection allows you to apply through an eligible constituency.",
      "Confirm that your constituency participates in the program, and note that the Global Rhodes Scholarship route is not available.",
      "Open the Information for Candidates page for your constituency and review its nationality, residency, age, academic and deadline requirements. Applications are expected to reopen in 2027 for entry to Oxford in 2028.",
      "Explore postgraduate courses at the University of Oxford and confirm that your chosen course is eligible for Rhodes funding and that you meet its admission requirements.",
      "Prepare your CV, transcripts, degree certificates, personal statement and any other documents required by your constituency.",
      "Request recommendation letters from appropriate referees according to the number and requirements specified in the constituency guidelines.",
      "If your constituency requires university nomination or endorsement, complete the internal university process before its deadline.",
      "Submit your Rhodes Scholarship application through the official application system for your constituency before the relevant deadline.",
      "Monitor communications from the Rhodes Trust and prepare for assessment stages and interviews if shortlisted.",
      "If selected, complete the University of Oxford academic admission, visa and travel procedures according to the instructions from the Trust and the University."
    ],

    officialSources: [
      "https://www.rhodeshouse.ox.ac.uk/scholarships/applying-for-the-scholarship/",
      "https://www.rhodeshouse.ox.ac.uk/scholarships/the-rhodes-scholarship/",
      "https://www.rhodeshouse.ox.ac.uk/scholarships/applications/",
      "https://www.rhodeshouse.ox.ac.uk/scholarships/apply/global/",
      "https://www.rhodeshouse.ox.ac.uk/files/conditions-of-tenure/"
    ]
  },

{
  // 16. Maastricht University NL-High Potential Scholarship (Netherlands)
  id: 16,
  slug: "maastricht-university-nl-high-potential-scholarship-netherlands",
  title: "Maastricht University NL-High Potential Scholarship",
  titleAr: "منحة التميز العالي في جامعة ماستريخت للدراسات العليا – هولندا (NL-High Potential Scholarship)",
  type: "scholarship",
  categoryEn: "Scholarship",
  categoryAr: "منحة ماجستير",
  countryCode: "NL",
  organization: "Maastricht University Scholarship Fund and the Dutch Ministry of Education, Culture and Science",

  degreeLevel: ["Master"],
  field: ["Participating Master's programmes at Maastricht University"],
  funding: "fully-funded",

  amount: "The scholarship covers tuition fees at cost and provides a living expenses allowance of €20,150 for a 13-month Master's programme or €38,750 for a 25-month programme for the 2027–2028 academic year. It also covers health and liability insurance (€700), Dutch visa application costs, mandatory Pre-Academic Training costs, and International Student Ambassador Programme (ISAP) costs for the first block. Scholarship recipients are allocated mandatory accommodation until 16 July 2028. Students enrolled in two-year programmes must arrange their own accommodation for the second year. Airfare and the accommodation cleaning fee (approximately €75) are not covered. Any programme-specific admission handling fee is also the applicant's responsibility and must be paid by 10 December 2026 if applicable. Amounts may change for future academic years.",

  duration: "13 months for a one-year Master's programme or 25 months for a two-year Master's programme.",

  deadline: "2027-02-01",
  deadlineType: "call",

  programUrl: "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",
  applicationUrl: "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",

  featured: false,
  status: "open",
  lastVerifiedAt: "2026-12-02",

  overviewAr:
    "تقدم جامعة ماستريخت منحة NL-High Potential للطلاب المتفوقين من الدول الواقعة خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية (EU/EEA) وسويسرا وسورينام، والراغبين في دراسة أحد برامج الماجستير المشاركة بدوام كامل خلال العام الدراسي 2027–2028. تجمع المنحة بين High Potential Scholarship الممولة من صندوق منح جامعة ماستريخت وNL Scholarship المدعومة من وزارة التعليم والثقافة والعلوم الهولندية. يشمل التمويل الرسوم الدراسية ومخصص المعيشة والتأمين الصحي وتكاليف التأشيرة والتدريب التمهيدي الإلزامي، وفق الشروط المنشورة. تقدم الجامعة 18 منحة سنويًا، وتذكر أن نحو 2% فقط من المتقدمين يحصلون على المنحة، ما يجعلها شديدة التنافسية. لا تشمل المنحة جميع برامج الماجستير بالجامعة؛ لذلك يجب مراجعة قائمة البرامج المشاركة قبل التقديم.",

  overviewEn:
    "Maastricht University offers the NL-High Potential Scholarship to high-achieving students from countries outside the EU/EEA, Switzerland and Suriname who wish to pursue one of the participating full-time Master's programmes in the 2027–2028 academic year. The award combines the High Potential Scholarship, funded by the Maastricht University Scholarship Fund, with the NL Scholarship, supported by the Dutch Ministry of Education, Culture and Science. It covers tuition fees, living expenses, health and liability insurance, visa costs and mandatory pre-academic training, subject to the published conditions. The university offers 18 scholarships each academic year and reports that approximately 2% of applicants receive an award. Not all Master's programmes are eligible, so applicants must check the official list of participating programmes before applying.",

  eligibilityAr: [
    "أن يحمل المتقدم جنسية دولة تقع خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية (EU/EEA) وسويسرا وسورينام، وأن يستوفي متطلبات الحصول على تأشيرة دخول وتصريح إقامة في هولندا.",
    "ألا يحمل المتقدم جنسية مزدوجة من إحدى دول الاتحاد الأوروبي أو المنطقة الاقتصادية الأوروبية أو سويسرا.",
    "أن يكون قد تقدم للقبول في أحد برامج الماجستير المشاركة بدوام كامل في جامعة ماستريخت للعام الدراسي 2027–2028، وأن يكون قد قدم ملف قبول كاملًا مستوفيًا لجميع شروط البرنامج قبل 10 ديسمبر 2026.",
    "استيفاء جميع شروط القبول الأكاديمية واللغوية المحددة لبرنامج الماجستير المختار.",
    "ألا يكون المتقدم قد سبق له الالتحاق ببرنامج تعليم عالٍ في هولندا بهدف الحصول على درجة علمية. ويُسمح لمن شاركوا سابقًا في برامج التبادل الطلابي بالتقديم.",
    "ألا يزيد عمر المتقدم على 35 عامًا في 1 سبتمبر 2027.",
    "الحصول على معدل تراكمي لا يقل عن 7.5 من 10 وفق نظام الجامعة، مع تقديم كشف درجات رسمي ومستند يشرح نظام الدرجات. وتوضح الجامعة أن ذلك يعادل 75% على الأقل من 100% أو 3 من 4، بحسب نظام التقييم.",
    "الموافقة على أن يكون المتقدم سفيرًا نشطًا لجامعة ماستريخت والمنحة أثناء الدراسة وبعدها، من خلال المشاركة في جلسة تعريفية واحدة على الأقل للطلاب أو الجهات المعنية.",
    "يُسمح بتقديم طلب واحد فقط لمنحة واحدة من منح جامعة ماستريخت، ولا يمكن إضافة المستندات أو استبدالها بعد إرسال الطلب.",
    "إذا كان المتقدم يحمل تصريح إقامة صادرًا من دولة أخرى ضمن منطقة شنغن، فيجب أن يظل التصريح ساريًا حتى 2 سبتمبر 2027 على الأقل. وإذا انتهت صلاحيته قبل ذلك، توضح الجامعة أن التقديم يكون من بلد المتقدم الأصلي عبر إجراءات تأشيرة MVV."
  ],

  eligibilityEn: [
    "Hold the nationality of a country outside the EU/EEA, Switzerland and Suriname, and meet the requirements for obtaining an entry visa and residence permit for the Netherlands.",
    "Not hold dual nationality from an EU/EEA country or Switzerland.",
    "Have applied for admission to a participating full-time Master's programme at Maastricht University for the 2027–2028 academic year and submitted a complete application file meeting all programme admission requirements before 10 December 2026.",
    "Meet all specific academic and language admission requirements of the selected Master's programme.",
    "Have never previously participated in a degree-seeking higher education programme in the Netherlands. Applicants who have completed exchange programmes in the Netherlands are eligible to apply.",
    "Be no older than 35 years of age on 1 September 2027.",
    "Have obtained a GPA of at least 7.5 out of 10 under the university's grading requirements, supported by an official transcript and a document explaining the grading system. Maastricht University states that this is equivalent to at least 75% out of 100% or 3 out of 4, depending on the grading system.",
    "Agree to become an active Maastricht University NL-High Potential and university ambassador during and after the studies by participating in at least one information session for students or other stakeholders.",
    "Submit only one application for one Maastricht University scholarship. Documents cannot be added or replaced after the application has been submitted.",
    "Applicants holding a residence permit from another Schengen country must ensure that it remains valid until at least 2 September 2027. If it expires earlier, the university states that the applicant must apply from their home country through the MVV visa procedure."
  ],

  benefitsAr: [
    "تغطية الرسوم الدراسية لبرنامج الماجستير المشارك وفق التكاليف الفعلية.",
    "مخصص للمعيشة قدره 20,150 يورو لبرنامج مدته 13 شهرًا أو 38,750 يورو لبرنامج مدته 25 شهرًا للعام الدراسي 2027–2028.",
    "تغطية التأمين الصحي وتأمين المسؤولية بقيمة 700 يورو.",
    "تغطية تكاليف طلب تأشيرة الدخول والإجراءات المرتبطة بها وفق التكلفة الفعلية.",
    "تغطية تكاليف التدريب التمهيدي الإلزامي (Pre-Academic Training)، ومدته أسبوعان ويبدأ في الأسبوع الأول من أغسطس 2027.",
    "تغطية تكاليف برنامج سفراء الطلاب الدوليين (ISAP) للمرحلة الأولى فقط.",
    "تخصيص غرفة سكنية إلزامية للمستفيدين حتى 16 يوليو 2028، ويؤدي رفض السكن المخصص إلى إلغاء المنحة.",
    "طلاب برامج الماجستير التي تستمر عامين مسؤولون عن ترتيب سكن السنة الثانية بأنفسهم.",
    "لا تشمل المنحة تذاكر الطيران أو رسوم تنظيف السكن التي تبلغ نحو 75 يورو.",
    "لا تغطي المنحة رسوم التقديم الإضافية (Handling Fee) التي قد يفرضها بعض برامج الماجستير؛ ويتحمل المتقدم سدادها قبل 10 ديسمبر 2026 إذا كان برنامجه يشترطها."
  ],

  benefitsEn: [
    "Coverage of tuition fees for the participating Master's programme at actual cost.",
    "A living expenses allowance of €20,150 for a 13-month programme or €38,750 for a 25-month programme for the 2027–2028 academic year.",
    "Coverage of health and liability insurance costs (€700).",
    "Coverage of Dutch entry visa application costs at actual cost.",
    "Coverage of the mandatory two-week Pre-Academic Training programme, starting in the first week of August 2027.",
    "Coverage of International Student Ambassador Programme (ISAP) costs for the first block only.",
    "Mandatory accommodation allocated to scholarship recipients until 16 July 2028. Refusing the allocated room results in cancellation of the scholarship.",
    "Students enrolled in two-year Master's programmes must arrange their own accommodation for the second year.",
    "Airfare and the accommodation cleaning fee (approximately €75) are not covered.",
    "Programme-specific admission handling fees are not covered. Applicants are responsible for paying any required handling fee by 10 December 2026."
  ],

  documentsAr: [
    "سيرة ذاتية (CV) حديثة لا تتجاوز صفحتين بحجم A4، وتتضمن المؤهلات الدراسية والخبرات العملية والجوائز والإنجازات إن وجدت.",
    "خطاب دافع (Letter of Motivation) باستخدام النموذج الرسمي الذي توفره جامعة ماستريخت.",
    "كشف درجات جامعي رسمي أو مستند صادر من الجامعة السابقة يوضح أحدث معدل تراكمي، على ألا يقل عن 7.5 من 10 وفق متطلبات الجامعة.",
    "مستند رسمي يشرح نظام الدرجات والتقييم المستخدم في الجامعة السابقة، حتى تتمكن الجامعة من تقييم المعدل.",
    "بيان شخصي يوضح الحاجة المالية، وأسباب الاستفادة من المنحة، والظروف الشخصية ذات الصلة.",
    "خطاب توصية من أستاذ أو محاضر سابق أو صاحب عمل، وفق إرشادات الجامعة، على أن يكون مكتوبًا ومؤرخًا في فبراير 2026 أو بعده.",
    "بيانات التواصل الخاصة بالمرجع الأكاديمي أو المهني، بما في ذلك طبيعة علاقته بالمتقدم ورقم هاتف العمل متضمنًا مفتاح الدولة والبريد الإلكتروني المؤسسي أو المهني.",
    "يجب على المتقدم رفع خطاب التوصية بنفسه ضمن الطلب؛ ولا يُقبل أن يرسله المرجع مباشرة. كما لا تُقبل خطابات التوصية الصادرة عن أفراد الأسرة.",
    "يجب تقديم المستندات بالصيغة التي تقبلها الجامعة: DOC أو DOCX أو PDF."
  ],

  documentsEn: [
    "An up-to-date Curriculum Vitae (CV), no longer than two A4 pages, detailing education, work experience, awards and achievements where applicable.",
    "A Letter of Motivation prepared using Maastricht University's official template.",
    "An official university transcript or document from the applicant's home university showing the most recent GPA of at least 7.5 out of 10 under the university's requirements.",
    "An official document explaining the grading system used by the applicant's previous university so that Maastricht University can assess the GPA.",
    "A Personal Statement of Financial Need explaining why the applicant would benefit from the scholarship and describing relevant personal circumstances.",
    "A reference letter from a former professor, lecturer or employer, following the university's guidelines. It must be written and dated February 2026 or later.",
    "The referee's contact details, including their relationship to the applicant, work telephone number with the relevant country calling code, and institutional or work email address.",
    "The applicant must upload the reference letter personally. It must not be submitted directly by the referee. References from family members are not accepted.",
    "Documents must be submitted in one of the formats accepted by the university: DOC, DOCX or PDF."
  ],

  stepsAr: [
    "تحقق من أن جنسيتك تستوفي شروط المنحة، وأنك لا تحمل جنسية مزدوجة من إحدى دول الاتحاد الأوروبي أو المنطقة الاقتصادية الأوروبية أو سويسرا.",
    "راجع القائمة الرسمية لبرامج الماجستير المشاركة للعام الدراسي 2027–2028؛ فالمنحة لا تشمل جميع برامج الماجستير في جامعة ماستريخت.",
    "راجع شروط القبول الأكاديمية واللغوية والعمر ونظام المعدل المطلوب للبرنامج الذي اخترته.",
    "قدّم طلب القبول في برنامج الماجستير المختار عبر منصة Studielink وفق تعليمات البرنامج.",
    "أكمل ملف القبول وجميع متطلبات البرنامج قبل 10 ديسمبر 2026، واحصل على رقم الطالب الجامعي (Student ID) من جامعة ماستريخت بعد تقديم طلبك.",
    "تحقق من صفحة شروط القبول الخاصة ببرنامجك لمعرفة ما إذا كانت هناك رسوم تقديم إضافية (Handling Fee)، وسددها قبل 10 ديسمبر 2026 إذا كانت مطلوبة؛ فالمنحة لا تغطي هذه الرسوم.",
    "جهّز مستندات المنحة: السيرة الذاتية، وخطاب الدافع باستخدام النموذج الرسمي، وكشف الدرجات، ومستند شرح نظام الدرجات، وبيان الحاجة المالية، وخطاب التوصية وبيانات المرجع.",
    "تأكد من أن خطاب التوصية صادر عن أستاذ أو محاضر سابق أو صاحب عمل، ومؤرخ في فبراير 2026 أو بعده، وأنه يلتزم بإرشادات الجامعة.",
    "بعد الحصول على رقم الطالب، سجّل الدخول إلى حساب جامعة ماستريخت واستخدم نموذج طلب المنحة الإلكتروني الرسمي.",
    "ارفع جميع المستندات المطلوبة بصيغة DOC أو DOCX أو PDF، ثم أرسل الطلب قبل 1 فبراير 2027 الساعة 23:59 بتوقيت وسط أوروبا (CET). يُسمح بإرسال الطلب مرة واحدة فقط، ولا يمكن إضافة المستندات أو استبدالها بعد الإرسال.",
    "بحلول الموعد النهائي للمنحة، يجب أن تكون قد استوفيت متطلبات التسجيل، باستثناء الإقامة القانونية ودفع الرسوم الدراسية وتقديم النسخة الورقية من شهادة التخرج.",
    "تراجع إدارة الخدمات الدولية بالجامعة اكتمال الطلبات بعد 1 فبراير 2027، ثم تُرسل الطلبات المكتملة إلى الكليات خلال فبراير.",
    "تختار كل كلية أفضل خمسة متقدمين وترسل ترشيحاتها للمراجعة النهائية خلال مارس 2027. وتُدعى القائمة المختارة إلى مقابلات عبر الإنترنت.",
    "تُبلغ الجامعة المتقدمين بحالة طلباتهم خلال أبريل، ويُحدد الوضع النهائي: قبول أو قائمة انتظار أو رفض، بحلول بداية مايو 2027 على أقصى تقدير.",
    "إذا تم اختيارك، وقّع خطاب المنحة وأعد إرساله إلى الجامعة، ثم اتبع تعليماتها المتعلقة بالتأشيرة والسكن والتدريب التمهيدي الإلزامي الذي يبدأ في الأسبوع الأول من أغسطس 2027."
  ],

  stepsEn: [
    "Check that your nationality meets the scholarship requirements and that you do not hold dual nationality from an EU/EEA country or Switzerland.",
    "Review the official list of participating Master's programmes for the 2027–2028 academic year. The scholarship does not cover every Master's programme at Maastricht University.",
    "Check the academic, language, age and GPA requirements of your chosen programme.",
    "Submit your admission application for the selected Master's programme through Studielink, following the programme's application instructions.",
    "Complete your admission file and meet all programme requirements before 10 December 2026. After applying, obtain your Maastricht University Student ID.",
    "Check your programme's admission requirements page to see whether a handling fee applies. Pay any required fee by 10 December 2026, as the scholarship does not cover it.",
    "Prepare the scholarship documents: CV, motivation letter using the official template, academic transcript, grading-system explanation, financial-need statement, reference letter and referee details.",
    "Make sure the reference letter is written by a former professor, lecturer or employer, dated February 2026 or later, and follows the university's guidelines.",
    "After obtaining your student ID, log in to your Maastricht University account and use the official online scholarship application form.",
    "Upload all required documents in DOC, DOCX or PDF format and submit your application before 1 February 2027 at 23:59 CET. You can submit only once and cannot add or replace documents afterward.",
    "By the scholarship deadline, you must have met all registration requirements except legal residence, tuition payment and submission of the hard copy of your diploma.",
    "The UM International Services Desk checks applications for completeness after 1 February 2027 and sends complete applications to the faculties during February.",
    "Each faculty selects and ranks its top five scholarship applicants for the final review in March 2027. Selected candidates are invited to online interviews.",
    "The university informs applicants of their application status during April. The final status—selected, waitlisted or rejected—is communicated by the beginning of May 2027 at the latest.",
    "If selected, sign and return the scholarship award letter, then follow the university's instructions concerning your visa, accommodation and mandatory Pre-Academic Training, which starts in the first week of August 2027."
  ],

  officialSources: [
    "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",
    "https://www.maastrichtuniversity.nl/file/um-hhpstudieprogrammas-2027-2028pdf",
    "https://www.maastrichtuniversity.nl/support/your-studies-begin/coming-maastricht-university-abroad/scholarships",
    "https://www.maastrichtuniversity.nl/education/master/admissions",
    "https://www.studyinnl.org/finances/nl-scholarship",
     ]
    },
    // 15. Maastricht University NL-High Potential Scholarship (Netherlands)
  {
    id: 15,
    slug: "maastricht-university-nl-high-potential-scholarship-netherlands",
    title: "Maastricht University NL-High Potential Scholarship",
    titleAr: "منحة التميز العالي في جامعة ماستريخت للدراسات العليا – هولندا (NL-High Potential Scholarship)",
    type: "scholarship",
    categoryEn: "Master's Scholarship",
    categoryAr: "منحة ماجستير",
    countryCode: "NL",
    organization: "Maastricht University Scholarship Fund and the Dutch Ministry of Education, Culture and Science",
    organizationAr: "صندوق منح جامعة ماستريخت ووزارة التعليم والثقافة والعلوم الهولندية",

    degreeLevel: ["Master"],
    degreeLevelAr: ["ماجستير"],

    field: ["Participating full-time Master's programmes at Maastricht University"],
    fieldAr: ["برامج الماجستير المشاركة بدوام كامل في جامعة ماستريخت"],

    funding: "fully-funded",
    fundingAr: "تمويل كامل يشمل إعفاءً من الرسوم الدراسية ومخصصًا شهريًا للمعيشة وتأمينًا صحيًا",

    amount: "Each scholarship includes a tuition fee waiver and a monthly stipend. For the 2027–2028 academic year, the published living-expenses allowance is €20,150 for a 13-month programme or €38,750 for a 25-month programme, paid to students by the UM International Services Desk. Health and liability insurance (€700) is arranged and paid by the same desk. The desk also arranges and pays visa application costs, tuition fees and Pre-Academic Training costs, all at cost, and the International Student Ambassador Programme (ISAP) at cost for the first block only. A room is allocated to each scholar until 16 July 2028 as a mandatory part of the scholarship; students on a two-year programme must find their own housing for the second year. Amounts may change in later academic years.",

    amountAr: "تشمل كل منحة إعفاءً من الرسوم الدراسية ومخصصًا شهريًا. وللعام الدراسي 2027–2028، يبلغ مخصص المعيشة المنشور 20,150 يورو للبرنامج الذي يستمر 13 شهرًا أو 38,750 يورو للبرنامج الذي يستمر 25 شهرًا، ويُصرف للطلاب عبر مكتب الخدمات الدولية في الجامعة. ويرتب المكتب نفسه التأمين الصحي وتأمين المسؤولية (700 يورو) ويتحمل تكلفتهما. كما يرتب المكتب ويدفع تكاليف طلب التأشيرة والرسوم الدراسية وتكاليف التدريب التمهيدي (Pre-Academic Training) بحسب التكلفة الفعلية، وتكاليف برنامج سفراء الطلاب الدوليين (ISAP) للمرحلة الأولى فقط. وتُخصَّص لكل مستفيد غرفة سكنية حتى 16 يوليو 2028 كجزء إلزامي من المنحة، ويتعين على طلاب البرامج التي تستمر عامين تدبير سكنهم بأنفسهم في السنة الثانية. وقد تتغير المبالغ في الأعوام الدراسية التالية.",

    duration: "13 months for a one-year Master's programme or 25 months for a two-year Master's programme.",

    durationAr: "13 شهرًا لبرنامج الماجستير الذي يمتد لعام واحد، أو 25 شهرًا لبرنامج الماجستير الذي يمتد لعامين.",

    // Scholarship application deadline (23:59 CET)
    deadline: "2027-02-01",
    // Deadline for a complete admission file for the Master's programme (earlier than the scholarship deadline)
    prerequisiteDeadline: "2026-12-10",
    deadlineType: "call",

    programUrl: "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",
    applicationUrl: "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",

    applicationNoteEn: "There are two separate deadlines. Your complete admission file for a participating Master's programme must be submitted before 10 December 2026. The scholarship application itself is open from 1 October 2026 until 1 February 2027 at 23:59 CET. You need a Maastricht University student number to submit the scholarship form, and by 1 February 2027 you must also have met all registration requirements except legal residence, tuition payment and the hard copy of your diploma. Only the Master's programmes on the official 2027–2028 list are eligible. Applications for 2028–2029 open on 1 October 2027.",

    applicationNoteAr: "هناك موعدان منفصلان. يجب تقديم ملف القبول المكتمل لأحد برامج الماجستير المشاركة قبل 10 ديسمبر 2026. أما طلب المنحة نفسه فيُفتح من 1 أكتوبر 2026 حتى 1 فبراير 2027 الساعة 23:59 بتوقيت وسط أوروبا. تحتاج إلى رقم طالب في جامعة ماستريخت لإرسال نموذج المنحة، وبحلول 1 فبراير 2027 يجب أن تكون قد استوفيت جميع متطلبات التسجيل باستثناء الإقامة القانونية ودفع الرسوم الدراسية والنسخة الورقية من الشهادة. والبرامج المؤهلة هي فقط برامج الماجستير الواردة في القائمة الرسمية لعام 2027–2028. ويُفتح التقديم لعام 2028–2029 في 1 أكتوبر 2027.",

    featured: false,
    status: "open",
    lastVerifiedAt: "2026-12-03",

    overviewAr:
      "تقدم جامعة ماستريخت كل عام 18 منحة كاملة للطلاب الموهوبين من خارج الاتحاد الأوروبي الذين تم قبولهم في أحد برامج الماجستير بالجامعة. وتتكون المنحة من جزأين: منحة High Potential التي يموّلها صندوق منح الجامعة، ومنحة NL Scholarship التي تموّلها وزارة التعليم والثقافة والعلوم الهولندية بالتعاون مع الجامعات الهولندية. وهي موجهة للطلاب الدوليين من خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية الذين يرغبون في دراسة برنامج كامل في هولندا. والمنافسة شديدة، إذ تذكر الجامعة أن نحو 2% فقط من المتقدمين يحصلون على المنحة. وتقيّم الجامعة المتقدمين وفق التميز الأكاديمي والمشاركة في الأنشطة خارج الدراسة والمواطنة الفاعلة والحاجة المالية.",

    overviewEn:
      "Each year Maastricht University awards 18 full scholarships to highly talented students from outside the European Union who have been admitted to one of its Master's programmes. The award combines the High Potential Scholarship, funded by the Maastricht University Scholarship Fund, with the NL Scholarship, financed by the Dutch Ministry of Education, Culture and Science together with Dutch universities. It is aimed at international students from outside the EU/EEA who want to complete a full degree in the Netherlands. Competition is intense: the university says only about 2% of applicants receive the scholarship. The university assesses applicants on academic excellence, extracurricular engagement, active citizenship and financial need.",

    eligibilityAr: [
      "أن تحمل جنسية دولة من خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية وسويسرا وسورينام، وأن تستوفي شروط الحصول على تأشيرة دخول وتصريح إقامة في هولندا.",
      "ألا تحمل جنسية مزدوجة من إحدى دول الاتحاد الأوروبي أو المنطقة الاقتصادية الأوروبية أو من سويسرا.",
      "إذا كان لديك تصريح إقامة من دولة أخرى في منطقة شنغن، فلا يمكنك التقديم إلا إذا كان ساريًا حتى 2 سبتمبر 2027 على الأقل؛ أما إذا كان ينتهي قبل ذلك فيمكنك التقديم من بلدك عبر طلب تأشيرة MVV.",
      "أن تكون قد تقدمت للقبول في أحد برامج الماجستير المشاركة بدوام كامل في جامعة ماستريخت للعام الدراسي 2027–2028، وقدمت ملفًا مكتملًا يستوفي شروط القبول قبل 10 ديسمبر 2026.",
      "أن يكون معدلك التراكمي 7.5 من 10 أو أعلى، مع وثيقة رسمية من جامعتك توضح أحدث معدل ووثيقة تشرح نظام الدرجات لديها.",
      "ألا يزيد عمرك على 35 عامًا في 1 سبتمبر 2027.",
      "ألا تكون قد درست سابقًا برنامجًا للحصول على درجة علمية في التعليم العالي الهولندي، مع قبول من شارك في برنامج تبادل فقط.",
      "أن يكون برنامجك ضمن القائمة الرسمية لبرامج الماجستير المشاركة؛ فالمنحة لا تشمل كل برامج الماجستير.",
      "أن تلتزم بأن تكون سفيرًا نشطًا لجامعة ماستريخت ولبرنامج المنحة أثناء الدراسة وبعدها، وذلك بمشاركة تجربتك في جلسة تعريفية واحدة على الأقل."
    ],

    eligibilityEn: [
      "Hold the nationality of a country outside the EU/EEA, Switzerland and Surinam, and meet the requirements for an entry visa and residence permit in the Netherlands.",
      "Not hold dual nationality from an EU/EEA country or Switzerland.",
      "If you already hold a residence permit from another Schengen country, you may apply only if it remains valid until at least 2 September 2027; if it expires earlier, you can apply only from your home country through an MVV visa application.",
      "Have applied to a participating full-time Master's programme at Maastricht University for 2027–2028 and submitted a complete application file that meets all admission requirements before 10 December 2026.",
      "Have a GPA of at least 7.5 out of 10, supported by an official document from your university showing your most recent GPA and a document explaining its grading system.",
      "Be no older than 35 on 1 September 2027.",
      "Not have previously studied in a degree programme in Dutch higher education; participation in an exchange programme is accepted.",
      "Study a programme on the official list of participating Master's programmes; the scholarship does not cover every Master's programme.",
      "Agree to act as an active ambassador for Maastricht University and the NL-High Potential programme during and after your studies by sharing your experience in at least one information session."
    ],

    benefitsAr: [
      "إعفاء من الرسوم الدراسية لبرنامج الماجستير المشارك.",
      "مخصص شهري للمعيشة: 20,150 يورو لبرنامج مدته 13 شهرًا أو 38,750 يورو لبرنامج مدته 25 شهرًا (للعام الدراسي 2027–2028).",
      "تأمين صحي وتأمين مسؤولية بقيمة 700 يورو يرتبهما مكتب الخدمات الدولية ويتحمل تكلفتهما.",
      "تغطية رسوم طلب التأشيرة والرسوم الدراسية وتكاليف التدريب التمهيدي بحسب التكلفة الفعلية، يرتبها مكتب الخدمات الدولية ويدفعها.",
      "تغطية تكاليف برنامج سفراء الطلاب الدوليين (ISAP) للمرحلة الأولى فقط.",
      "غرفة سكنية إلزامية حتى 16 يوليو 2028؛ ويرتب طلاب البرامج التي تستمر عامين سكن السنة الثانية بأنفسهم."
    ],

    benefitsEn: [
      "A tuition fee waiver for the participating Master's programme.",
      "A monthly living-expenses allowance: €20,150 for a 13-month programme or €38,750 for a 25-month programme (2027–2028).",
      "Health and liability insurance (€700) arranged and paid by the International Services Desk.",
      "Visa application costs, tuition fees and Pre-Academic Training costs, covered at cost and arranged and paid by the International Services Desk.",
      "The International Student Ambassador Programme (ISAP) costs for the first block only.",
      "A mandatory room until 16 July 2028; students on two-year programmes arrange their own housing for the second year."
    ],

    documentsAr: [
      "كشف الدرجات أو وثيقة رسمية من جامعتك توضح أحدث معدل تراكمي لا يقل عن 7.5 من 10.",
      "وثيقة تشرح نظام الدرجات المعتمد في جامعتك.",
      "ملف القبول الكامل لبرنامج الماجستير المختار عبر عملية التقديم الرسمية للجامعة.",
      "رقم الطالب في جامعة ماستريخت لإكمال نموذج المنحة الإلكتروني.",
      "سيرة ذاتية (CV) تذكر فيها أي جوائز حصلت عليها.",
      "خطاب دافع مكتوب بالنموذج الذي توفره الجامعة، ويركز على دافعك للحصول على المنحة.",
      "بيان بالحاجة المالية توضح فيه لماذا ستستفيد من المنحة وظروفك الشخصية ذات الصلة.",
      "خطاب توصية يكتبه مرجع وفق إرشادات الجامعة؛ ترفعه أنت بنفسك ولا يرفعه المرجع، والخطابات التي لا تلتزم بالإرشادات لا تُؤخذ في الاعتبار، وقد تراجع الجامعة المرجع."
    ],

    documentsEn: [
      "Your transcript or an official document from your university showing your most recent GPA of at least 7.5 out of 10.",
      "A document explaining the grading system used by your university.",
      "The complete admission file for your chosen Master's programme, submitted through the university's official application process.",
      "Your Maastricht University student number, needed to complete the online scholarship form.",
      "A CV that mentions any awards or prizes you have received.",
      "A letter of motivation written with the university's template, focused on your motivation for the scholarship.",
      "A personal statement of financial need explaining why you would benefit from the scholarship and describing relevant personal circumstances.",
      "A reference letter written according to the university's guidelines; you must upload it yourself, the referee cannot, letters that do not follow the guidelines are not taken into account, and the university may check the reference."
    ],

    stepsAr: [
      "تأكد من أن جنسيتك تستوفي شروط المنحة وأنك لا تحمل جنسية مزدوجة من الاتحاد الأوروبي أو المنطقة الاقتصادية الأوروبية أو سويسرا.",
      "راجع القائمة الرسمية لبرامج الماجستير المشاركة لعام 2027–2028، واختر برنامجًا مدرجًا فيها.",
      "قدّم طلب القبول لبرنامجك، وأكمل الملف بالكامل وفق شروط القبول قبل 10 ديسمبر 2026.",
      "احصل على رقم الطالب في جامعة ماستريخت، فهو مطلوب لإرسال نموذج المنحة.",
      "جهز سيرتك الذاتية وخطاب الدافع بالنموذج الرسمي ووثيقة المعدل ووثيقة شرح نظام الدرجات وبيان الحاجة المالية، واطلب خطاب التوصية وفق إرشادات الجامعة.",
      "أرسل نموذج المنحة الإلكتروني قبل 1 فبراير 2027 الساعة 23:59 بتوقيت وسط أوروبا.",
      "تأكد من أنك استوفيت بحلول 1 فبراير 2027 جميع متطلبات التسجيل باستثناء الإقامة القانونية ودفع الرسوم الدراسية والنسخة الورقية من الشهادة.",
      "تابع رسائل الجامعة بخصوص نتيجة المنحة، وراجع صفحة المنحة الرسمية لمعرفة مراحل الاختيار."
    ],

    stepsEn: [
      "Confirm that your nationality meets the scholarship rules and that you do not hold dual nationality from an EU/EEA country or Switzerland.",
      "Check the official list of participating Master's programmes for 2027–2028 and choose a programme that appears on it.",
      "Apply for admission to your programme and complete the whole file, meeting the admission requirements, before 10 December 2026.",
      "Obtain your Maastricht University student number, which you need to submit the scholarship form.",
      "Prepare your CV, your letter of motivation on the official template, your GPA document, the grading-system explanation and your statement of financial need, and ask your referee for a letter that follows the university's guidelines.",
      "Submit the online scholarship form before 1 February 2027 at 23:59 CET.",
      "Make sure that by 1 February 2027 you have met all registration requirements except legal residence, tuition payment and the hard copy of your diploma.",
      "Watch for messages from the university about the outcome, and check the official scholarship page for the selection stages."
    ],

    officialSources: [
      "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",
      "https://www.maastrichtuniversity.nl/support/your-studies-begin/coming-maastricht-university-abroad/scholarships",
      "https://www.maastrichtuniversity.nl/education/master/admissions",
      "https://www.studyinnl.org/finances/nl-scholarship"
    ]
  },
     // 17. Asian Development Bank – Japan Scholarship Program (ADB-JSP), The University of Tokyo (Japan)
  {
    id: 17,
    slug: "adb-japan-scholarship-program-university-of-tokyo",
    title: "Asian Development Bank – Japan Scholarship Program (ADB-JSP) at The University of Tokyo",
    titleAr: "منحة بنك التنمية الآسيوي والحكومة اليابانية للدراسات العليا في جامعة طوكيو (ADB-JSP)",
    type: "scholarship",
    categoryEn: "Master's Scholarship",
    categoryAr: "منحة ماجستير",
    countryCode: "JP",
    organization: "Asian Development Bank (ADB) and the Government of Japan – Graduate School of Frontier Sciences, The University of Tokyo",
    organizationAr: "بنك التنمية الآسيوي (ADB) والحكومة اليابانية – كلية العلوم الحدودية (Graduate School of Frontier Sciences) بجامعة طوكيو",

    degreeLevel: ["Master"],
    degreeLevelAr: ["ماجستير"],

    field: [
      "Materials Science",
      "Advanced Energy",
      "Integrated Biosciences",
      "Environmental Studies",
      "International Studies",
      "Sustainability Science"
    ],
    fieldAr: [
      "علوم المواد",
      "الطاقة المتقدمة",
      "العلوم الحيوية المتكاملة",
      "الدراسات البيئية",
      "الدراسات الدولية",
      "علوم الاستدامة"
    ],

    funding: "fully-funded",
    fundingAr: "تمويل كامل للرسوم الدراسية ومخصص شهري يشمل السكن وتأمين طبي وتكاليف سفر",

    amount: "According to the Asian Development Bank, the programme provides full tuition fees, a monthly subsistence allowance that includes housing, books and instructional materials, medical insurance and travel expenses. Scholars doing research may also receive a special grant for thesis preparation. The exact amounts are set by ADB in the scholarship award, so confirm them there. The scholarship covers the scholar only, not dependants.",

    amountAr: "وفق بنك التنمية الآسيوي، يوفر البرنامج الرسوم الدراسية كاملة، ومخصصًا شهريًا للمعيشة يشمل السكن، والكتب والمواد التعليمية، والتأمين الطبي، وتكاليف السفر. وقد يحصل الباحثون على منحة خاصة لإعداد الأطروحة. ويحدد البنك المبالغ الدقيقة في خطاب المنحة، لذلك تأكد منها هناك. وتغطي المنحة الطالب المستفيد فقط، دون المعالين.",

    duration: "The scholarship supports study in a Master's programme at the designated institution. Check the scholarship award for the exact period covered.",

    durationAr: "تدعم المنحة الدراسة في برنامج ماجستير بالمؤسسة المعتمدة. راجع خطاب المنحة لمعرفة المدة المغطاة بدقة.",

    // Deadline for most departments and the Graduate Program in Sustainability Science (autumn 2027 entry)
    deadline: "2026-12-10",
    deadlineType: "call",

    programUrl: "https://www.k.u-tokyo.ac.jp/en/exam/master/foreign_research_students/adb_jsp/",
    applicationUrl: "https://www.k.u-tokyo.ac.jp/en/exam/master/foreign_research_students/adb_jsp/",

    applicationNoteEn: "This record covers entry in the 2027 autumn semester (starting 1 October 2027). Applicants to the Department of Integrated Biosciences must take its separate Entrance Examination Schedule B, whose application period was in November. Applicants to the other departments and to the Graduate Program in Sustainability Science apply by 10 December 2026 following the 2027 admission guidelines. Do not send an application to ADB: ADB accepts applications only through designated institutions, and the university screens applicants and nominates eligible candidates. Preliminary screening results are expected in mid-February 2027, nominations to ADB in mid-March, and ADB's decision around May 2027. Check your nationality against ADB's published list of eligible countries before you start.",

    applicationNoteAr: "يخص هذا السجل الالتحاق بالفصل الخريفي لعام 2027 (الذي يبدأ في 1 أكتوبر 2027). على المتقدمين إلى قسم العلوم الحيوية المتكاملة (Integrated Biosciences) اجتياز اختبار القبول الخاص به (Schedule B) وكانت فترة التقديم له في نوفمبر. أما المتقدمون إلى بقية الأقسام وإلى برنامج Graduate Program in Sustainability Science فيقدمون قبل 10 ديسمبر 2026 وفق دليل القبول لعام 2027. لا ترسل طلبًا إلى بنك التنمية الآسيوي: فالبنك يقبل الطلبات عبر المؤسسات المعتمدة فقط، والجامعة هي التي تفحص المتقدمين وترشح المؤهلين. ومن المتوقع إعلان نتائج الفحص الأولي في منتصف فبراير 2027، والترشيح إلى البنك في منتصف مارس، وقرار البنك نحو مايو 2027. تحقق من أن جنسيتك ضمن قائمة الدول المؤهلة المنشورة لدى البنك قبل أن تبدأ.",

    featured: false,
    status: "open",
    lastVerifiedAt: "2026-12-03",

    overviewAr:
      "برنامج ADB-JSP منحة تموّلها الحكومة اليابانية ويديرها بنك التنمية الآسيوي، وتتيح لمواطني الدول المؤهلة دراسة الماجستير في مؤسسات تعليمية معتمدة. وتقبل كلية العلوم الحدودية (GSFS) في جامعة طوكيو حاملي المنحة في تسعة أقسام وبرنامج واحد، هي: علوم المواد، والطاقة المتقدمة، والعلوم الحيوية المتكاملة، والدراسات البيئية الطبيعية، وتكنولوجيا المحيطات وسياساتها وبيئتها، ونظم البيئة، ودراسات البيئة البشرية والهندسية، ودراسات البيئة الاجتماعية والثقافية، والدراسات الدولية، إضافة إلى برنامج علوم الاستدامة. والمنحة مخصصة للماجستير فقط ولا تشمل الدكتوراه، كما أنها ليست متاحة لكل الجنسيات، إذ يجب أن تكون جنسيتك ضمن القائمة التي ينشرها البنك.",

    overviewEn:
      "The ADB-JSP is a scholarship funded by the Government of Japan and administered by the Asian Development Bank. It lets citizens of eligible countries pursue a Master's degree at designated institutions. The Graduate School of Frontier Sciences (GSFS) at The University of Tokyo accepts ADB-JSP scholars in nine departments and one programme: Materials Science, Advanced Energy, Integrated Biosciences, Natural Environmental Studies, Ocean Technology, Policy, and Environment, Environment Systems, Human and Engineered Environmental Studies, Socio-Cultural Environment Studies, International Studies, and the Graduate Program in Sustainability Science. The scholarship is for Master's study only and does not cover doctoral programmes, and it is open only to citizens of the countries on ADB's published list.",

    eligibilityAr: [
      "أن تكون مواطنًا في إحدى الدول المدرجة في قائمة بنك التنمية الآسيوي، أي دولة نامية عضوًا مقترضة لدى البنك ومؤهلة أيضًا لمنح المساعدة الإنمائية اليابانية.",
      "ألا تحمل جنسية مزدوجة لأي دولة متقدمة.",
      "أن تكون قد حصلت على قبول في برنامج ماجستير معتمد لدى المؤسسة المعتمدة، وهي هنا الأقسام والبرنامج المذكورة لدى كلية GSFS.",
      "أن تحمل درجة البكالوريوس أو ما يعادلها بسجل أكاديمي متميز.",
      "أن تكون لديك خبرة عمل مهنية بدوام كامل لا تقل عن سنتين بعد الحصول على الدرجة الجامعية وقت التقديم، وأن تكون الخبرة مرتبطة بمجال دراستك الجامعية؛ ولا تُحتسب الوظائف أثناء الدراسة الجامعية.",
      "أن تجيد التواصل بالإنجليزية تحدثًا وكتابة بما يسمح بالدراسة.",
      "ألا يزيد عمرك على 35 عامًا وقت التقديم، إلا في حالات استثنائية بموافقة صريحة من الحكومة اليابانية؛ وتذكر كلية GSFS أنها لا ترشح من تجاوزوا هذا السن.",
      "أن تكون بصحة جيدة.",
      "أن تتعهد بالعودة إلى بلدك والعمل فيه سنتين على الأقل بعد إتمام الدراسة للمساهمة في تنميته.",
      "ألا تكون من مديري البنك أو إدارته أو موظفيه أو مستشاريه، ولا من أقاربهم المقربين وفق تعريف البنك، ولا موظفًا في مؤسسة معتمدة للبرنامج.",
      "ألا تكون مقيمًا أو عاملًا في بلد غير بلدك الأصلي.",
      "ألا تكون مسجلًا بالفعل في برنامج دراسات عليا للحصول على درجة علمية.",
      "المنحة للماجستير فقط، ولا تشمل الدكتوراه."
    ],

    eligibilityEn: [
      "Be a national of a country on ADB's published list, meaning a developing member country of ADB that is also eligible for Japanese ODA scholarship support.",
      "Not hold dual citizenship of any developed country.",
      "Gain admission to an approved Master's programme at the designated institution, here the departments and programme listed by GSFS.",
      "Hold a bachelor's degree or equivalent with a superior academic record.",
      "Have at least two years of full-time professional work experience gained after a university degree at the time of application, in a field related to your undergraduate studies; jobs held while studying do not count.",
      "Have enough oral and written English to pursue graduate studies.",
      "Be no more than 35 years old at the time of application, unless waived in exceptional cases with the express endorsement of the Government of Japan; GSFS states that it cannot recommend candidates over 35.",
      "Be in good health.",
      "Agree to return to your home country and work there for at least two years after completing your studies to contribute to its development.",
      "Not be an ADB director, member of management, staff member or consultant, or a close relative of such persons as ADB defines them, and not be a staff member of a designated institution.",
      "Not be living or working in a country other than your home country.",
      "Not already be enrolled in a graduate degree programme.",
      "The scholarship is for Master's study only and does not cover doctoral programmes."
    ],

    benefitsAr: [
      "تغطية الرسوم الدراسية كاملة.",
      "مخصص شهري للمعيشة يشمل السكن.",
      "تغطية الكتب والمواد التعليمية.",
      "تأمين طبي.",
      "تكاليف السفر.",
      "منحة خاصة محتملة لإعداد الأطروحة لمن يعملون في البحث.",
      "في حالات خاصة، قد تُغطى دورات تحضيرية مثل الحاسب أو اللغة.",
      "تغطي المنحة الطالب المستفيد فقط، ولا تشمل المعالين."
    ],

    benefitsEn: [
      "Full tuition fees.",
      "A monthly subsistence allowance that includes housing.",
      "Books and instructional materials.",
      "Medical insurance.",
      "Travel expenses.",
      "A possible special grant for thesis preparation for scholars engaged in research.",
      "In special circumstances, preparatory courses such as computer literacy or language may be covered.",
      "The scholarship covers the scholar only and does not cover dependants."
    ],

    documentsAr: [
      "نموذج التقديم الرسمي لجامعة طوكيو.",
      "نموذج خطة مجال الدراسة والبحث (Study Field and Research Plan) المحدد من الجامعة.",
      "نموذج خطاب التوصية الرسمي الذي تحدده الجامعة.",
      "نموذج معلومات منحة ADB-JSP (Information Sheet) الذي تطلبه الجامعة.",
      "شهادة البكالوريوس وكشوف الدرجات الرسمية.",
      "ما يثبت خبرة العمل المهنية بدوام كامل بعد التخرج لمدة سنتين على الأقل.",
      "أي مستندات أخرى، ومنها إثبات مستوى الإنجليزية، حسب ما يحدده دليل القبول لعام 2027؛ راجعه لمعرفة الصيغ المطلوبة."
    ],

    documentsEn: [
      "The University of Tokyo's official application form.",
      "The Study Field and Research Plan, using the university's designated form.",
      "A recommendation letter, using the university's designated form.",
      "The ADB-JSP information sheet requested by the university.",
      "Your bachelor's degree certificate and official transcripts.",
      "Evidence of at least two years of full-time professional experience gained after graduation.",
      "Any other documents, including evidence of English ability, specified in the 2027 admission guidelines; check them for the required formats."
    ],

    stepsAr: [
      "راجع قائمة الدول المؤهلة على موقع بنك التنمية الآسيوي وتأكد من أن جنسيتك ضمنها وأنك تستوفي بقية الشروط.",
      "راجع الأقسام التسعة والبرنامج الواحد المعتمدة لدى كلية GSFS، واختر ما يناسب خلفيتك وخبرتك.",
      "ابحث عن عضو هيئة تدريس في القسم أو البرنامج تريده مشرفًا أكاديميًا، واتبع إرشادات دليل القبول.",
      "إذا كنت تتقدم إلى قسم العلوم الحيوية المتكاملة، فاتبع اختبار القبول Schedule B الخاص به (كانت فترة تقديمه في نوفمبر)، وتواصل مع المكتب الدولي بالكلية بعد وصول إشعار القبول في أوائل فبراير إن رغبت في الترشيح للمنحة.",
      "إذا كنت تتقدم إلى قسم آخر أو إلى برنامج علوم الاستدامة، فقدّم طلبك وفق دليل القبول لعام 2027 قبل 10 ديسمبر 2026 باستخدام النماذج الرسمية.",
      "لا ترسل طلبك إلى بنك التنمية الآسيوي مباشرة؛ فالبنك يقبل الطلبات عبر المؤسسات المعتمدة فقط.",
      "تتوقع الجامعة إعلان نتائج الفحص الأولي في منتصف فبراير 2027؛ ومن ينجح ويستوفي شروط البنك سيتلقى إرشادات التقدم للمنحة.",
      "ترشح الجامعة المرشحين إلى البنك في منتصف مارس 2027، ثم يجري البنك فحصه الخاص ويتوقع إبلاغ الجامعة بالنتيجة نحو مايو.",
      "إذا تأكدت لك المنحة، تبدأ إجراءات الالتحاق بالفصل الخريفي؛ ثم احصل على التأشيرة وادخل اليابان بحلول نهاية سبتمبر، فالدراسة تبدأ في 1 أكتوبر."
    ],

    stepsEn: [
      "Check ADB's published list of eligible countries to confirm that your nationality is included, and that you meet the other requirements.",
      "Review the nine departments and one programme approved at GSFS and choose the one that fits your background and experience.",
      "Find a faculty member in the department or programme you would like as your academic supervisor, following the guidance in the admission guidelines.",
      "If you are applying to the Department of Integrated Biosciences, take its separate Schedule B entrance examination (its application period was in November) and, once your admission notice arrives in early February, contact the International Liaison Office if you want to be nominated for the scholarship.",
      "If you are applying to another department or to the Graduate Program in Sustainability Science, apply under the 2027 admission guidelines by 10 December 2026 using the official forms.",
      "Do not send your application to ADB directly; ADB accepts applications only through designated institutions.",
      "The university expects to announce preliminary screening results in mid-February 2027; applicants who pass and meet ADB's requirements will be told how to apply for the scholarship.",
      "The university nominates candidates to ADB in mid-March 2027, then ADB runs its own screening and is expected to inform the university around May.",
      "If your scholarship is confirmed, enrolment procedures for the autumn semester begin; obtain your visa and enter Japan by the end of September, as classes start on 1 October."
    ],

    officialSources: [
      "https://www.adb.org/work-with-us/careers/japan-scholarship-program",
      "https://www.adb.org/work-with-us/careers/japan-scholarship-program/faq",
      "https://www.k.u-tokyo.ac.jp/en/exam/master/foreign_research_students/adb_jsp/",
      "https://www.k.u-tokyo.ac.jp/en/exam/master/foreign_research_students/"
    ]
  },
        
];
    
  
    
      
  /*
  
  {
    id: 101, slug: "daad-epos-germany", titleAr: "منحة DAAD EPOS للدراسات التنموية في ألمانيا",
    title: "DAAD EPOS Development-Related Postgraduate Courses", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "DE",
    organization: "German Academic Exchange Service (DAAD)", degreeLevel: "Master / PhD",
    field: "Development-related postgraduate courses", funding: "منحة؛ المزايا تختلف حسب النداء والبرنامج",
    amount: "بدل ومزايا وفق برنامج EPOS المختار؛ راجع النداء", duration: "مدة البرنامج المختار",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos",
    applicationUrl: "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos",
    featured: true,
    overviewAr: "EPOS ليس طلباً واحداً لجامعة واحدة؛ هو مسار DAAD يضم دورات دراسات عليا مرتبطة بالتنمية. يختار المتقدم دورة من القائمة، ثم يتبع طريقة التقديم والموعد اللذين تحددهما الجامعة أو البرنامج.",
    overviewEn: "EPOS is not one universal university application. It is a DAAD route covering selected development-related postgraduate courses. Applicants choose a course from the official list and follow that course's own deadline and submission instructions.",
    eligibilityAr: ["درجة جامعية مناسبة للدورة المختارة.", "خبرة مهنية ذات صلة مطلوبة في كثير من دورات EPOS؛ تحقق من كل دورة.", "لغة الدراسة والحد الأدنى للدرجات يحددهما البرنامج، وليس DAAD بقاعدة واحدة."],
    eligibilityEn: ["A relevant university degree for the selected course.", "Relevant professional experience is required by many EPOS courses; verify the individual course.", "Language and academic thresholds are set by each course, not by one universal DAAD rule."],
    benefitsAr: ["الدعم والبدلات تتغير حسب النداء والبرنامج.", "قد تشمل المزايا بدل معيشة وتأميناً أو بدلات أخرى إذا نص عليها العرض.", "لا تفترض أن كل تكاليف الأسرة أو السفر مشمولة."],
    benefitsEn: ["Support and allowances vary by the call and course.", "A grant, insurance or other allowances may be included only when stated in the award.", "Do not assume family or every travel cost is covered."],
    documentsAr: ["شهادة وكشف درجات.", "سيرة ذاتية وخطاب دافع.", "إثبات اللغة.", "إثبات الخبرة وخطابات التوصية إذا طلبتها الدورة."],
    documentsEn: ["Degree certificate and transcripts.", "CV and motivation letter.", "Accepted language evidence.", "Proof of experience and references when required by the course."],
    stepsAr: ["اختر دورة EPOS من القائمة الرسمية.", "اقرأ دليل الدورة وصفحة الجامعة.", "جهز ملف القبول والمنحة بالطريقة المطلوبة.", "أرسل قبل موعد الدورة واحتفظ بإثبات الإرسال."],
    stepsEn: ["Choose an EPOS course from the official list.", "Read the course guide and university page.", "Prepare the admission and scholarship file in the required format.", "Submit by the course deadline and keep proof of submission."],
  },
  {
    id: 102, slug: "daad-study-scholarship-germany", titleAr: "منحة DAAD للدراسة في ألمانيا",
    title: "DAAD Study Scholarships in Germany", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "DE",
    organization: "German Academic Exchange Service (DAAD)", degreeLevel: "Master / postgraduate",
    field: "Subject-dependent", funding: "منحة تنافسية؛ التفاصيل حسب البرنامج",
    amount: "بدلات وفق إعلان المنحة المختارة", duration: "حسب برنامج DAAD",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.daad.de/en/studying-in-germany/scholarships/daad-scholarships/",
    applicationUrl: "https://www.daad.de/en/studying-in-germany/scholarships/",
    featured: false,
    overviewAr: "قاعدة DAAD تجمع برامج متعددة للطلاب والباحثين، لذلك لا يصح وصفها بمنحة موحدة ذات عمر أو معدل أو بدل ثابت. يبدأ التقديم بتحديد البرنامج الذي يطابق بلدك ومرحلتك وتخصصك.",
    overviewEn: "DAAD is a database of different funding programmes, not one award with one age limit, grade threshold or stipend. Start by identifying the programme matching your country, level and subject.",
    eligibilityAr: ["الأهلية تختلف بحسب برنامج DAAD.", "قد يطلب البرنامج قبولاً أو خطاباً من جامعة ألمانية.", "إثبات اللغة والوثائق والموعد يرد في صفحة البرنامج المحدد."],
    eligibilityEn: ["Eligibility varies by DAAD programme.", "A German university admission or host confirmation may be required.", "Language evidence, documents and deadlines are stated on the specific programme page."],
    benefitsAr: ["بدل المنحة والمصاريف المشمولة يحددهما النداء.", "قد توجد بدلات سفر أو تأمين في بعض البرامج.", "المنحة لا تلغي تلقائياً شروط التأشيرة أو إثبات التمويل."],
    benefitsEn: ["The award value and covered costs are defined by the call.", "Travel or insurance allowances may exist in some programmes.", "A scholarship does not automatically remove visa or financial-proof requirements."],
    documentsAr: ["شهادات وكشوف درجات.", "سيرة وخطاب دافع.", "إثبات اللغة وأي قبول أو خطة بحث مطلوبة.", "توصيات حسب البرنامج."],
    documentsEn: ["Certificates and transcripts.", "CV and motivation letter.", "Language evidence and any required admission or research plan.", "References when required."],
    stepsAr: ["استخدم قاعدة DAAD بالمرشحات الرسمية.", "افتح شروط البرنامج نفسه.", "تحقق من جهة استقبال الطلب.", "أرسل النسخة الحالية من المستندات قبل الموعد."],
    stepsEn: ["Use the official DAAD database filters.", "Open the selected programme's own requirements.", "Confirm who receives the application.", "Submit current documents before that programme's deadline."],
  },
  {
    id: 103, slug: "daad-research-grants-germany", titleAr: "منح DAAD البحثية للدكتوراه والباحثين في ألمانيا",
    title: "DAAD Research Grants in Germany", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "DE",
    organization: "German Academic Exchange Service (DAAD)", degreeLevel: "PhD / research",
    field: "Research subject set by the call", funding: "تمويل بحثي وفق النداء",
    amount: "بدلات وفق برنامج البحث المحدد", duration: "تختلف حسب نوع المنحة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.daad.de/en/study-and-research-in-germany/scholarships",
    applicationUrl: "https://www.daad.de/en/study-and-research-in-germany/scholarships",
    featured: false,
    overviewAr: "منحة البحث ليست قبولاً عاماً في كل جامعة. يحتاج الباحث إلى مشروع واضح ومضيف أكاديمي أو قبول مناسب عندما تشترط الدورة ذلك. التفاصيل الأكاديمية والمدة والتمويل لا تُستنتج من اسم DAAD وحده.",
    overviewEn: "A research grant is not a general admission offer. Applicants need a clear project and, where required, an academic host or admission. Academic conditions, duration and funding cannot be inferred from the DAAD name alone.",
    eligibilityAr: ["مرحلة أكاديمية توافق النداء.", "مشروع بحث قابل للتنفيذ ومنهج ومخرجات واضحة.", "مضيف أو قبول جامعي إذا نص النداء عليه.", "لغة مناسبة للبحث والبرنامج."],
    eligibilityEn: ["An academic stage covered by the call.", "A feasible research proposal with method and outputs.", "A host or admission where required by the call.", "Language ability suitable for the research and programme."],
    benefitsAr: ["بدل بحث أو منحة حسب البرنامج.", "قد تضاف بدلات سفر أو تأمين إذا نص عليها العرض.", "الدعم لا يعني تمويل كل تكاليف المشروع تلقائياً."],
    benefitsEn: ["A research grant or scholarship according to the programme.", "Travel or insurance allowances may be added when stated.", "The award does not automatically fund every project cost."],
    documentsAr: ["خطة بحث.", "سيرة علمية وكشوف درجات.", "خطاب قبول أو موافقة المضيف إن لزم.", "توصيات وإثبات لغة."],
    documentsEn: ["Research proposal.", "Academic CV and transcripts.", "Host acceptance or confirmation where required.", "References and language evidence."],
    stepsAr: ["حدد نوع المنحة البحثية.", "تواصل مع مضيف مناسب بمراسلة مخصصة.", "راجع متطلبات النداء.", "أرسل الخطة والوثائق من القناة الرسمية."],
    stepsEn: ["Identify the relevant research-grant type.", "Contact a suitable host with a tailored message.", "Review the call requirements.", "Submit the proposal and documents through the official channel."],
  },
  {
    id: 104, slug: "germany-eu-blue-card", titleAr: "البطاقة الزرقاء للاتحاد الأوروبي في ألمانيا",
    title: "EU Blue Card Germany", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "DE",
    organization: "German Federal Foreign Office and local foreigners authority", degreeLevel: "Professional",
    field: "Qualified employment", funding: "تمويل ذاتي؛ تصريح عمل وإقامة",
    amount: "حد الراتب يتغير سنوياً وبحسب المهنة؛ راجع الصفحة الرسمية",
    duration: "مدة العقد ضمن حدود التصريح",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.make-it-in-germany.com/en/visa-residence/types/eu-blue-card",
    applicationUrl: "https://digital.diplo.de/navigator/en/visa",
    featured: true,
    overviewAr: "البطاقة الزرقاء تصريح إقامة للعمل المؤهل وليست منحة أو طلب بحث عن عمل مفتوح. يلزم عادةً عرض عمل مؤهل، ومؤهل معترف به أو مسار مكافئ، وحد راتب منشور يتغير كل سنة. الجهة المختصة تفحص الملف والوظيفة الفعلية.",
    overviewEn: "The EU Blue Card is a residence and work route, not a scholarship or an open job-search permit. It generally requires a qualifying job offer, recognised qualification or equivalent route, and a salary threshold that changes annually.",
    eligibilityAr: ["عرض عمل مؤهل بعقد وشروط توافق القواعد الحالية.", "مؤهل جامعي معترف به أو ما يقبله المسار.", "بلوغ حد الراتب السنوي المنشور؛ يختلف لبعض المهن.", "قد تطلب السفارة وثائق إضافية."],
    eligibilityEn: ["A qualifying job offer and contract meeting current rules.", "A recognised university qualification or accepted equivalent route.", "The published annual salary threshold, with different rules for some occupations.", "The consulate may request additional evidence."],
    benefitsAr: ["حق العمل لدى الوظيفة المرتبطة بالتصريح.", "إقامة قابلة للمدة المحددة في القرار.", "قد يفتح المسار إلى إقامة دائمة لاحقاً عند استيفاء شروط منفصلة؛ ليست مضمونة."],
    benefitsEn: ["Permission to work in the job linked to the permit.", "Residence for the period stated in the decision.", "Permanent residence may be possible under separate conditions; it is not guaranteed."],
    documentsAr: ["جواز السفر والعقد.", "المؤهل وإثبات الاعتراف.", "السيرة وخبرة العمل عند الحاجة.", "التأمين وإثبات السكن والنماذج المطلوبة."],
    documentsEn: ["Passport and employment contract.", "Qualification and recognition evidence.", "CV and work evidence where relevant.", "Insurance, accommodation evidence and required forms."],
    stepsAr: ["احصل على عرض عمل مؤهل.", "تحقق من حد الراتب الحالي.", "قدّم عبر السفارة أو سلطة الأجانب المختصة.", "التزم بقيود التصريح قبل تغيير الوظيفة."],
    stepsEn: ["Obtain a qualifying job offer.", "Check the current salary threshold.", "Apply through the consulate or competent foreigners authority.", "Observe permit restrictions before changing employment."],
  },
  {
    id: 105, slug: "germany-opportunity-card", titleAr: "بطاقة الفرص الألمانية للبحث عن عمل",
    title: "Germany Opportunity Card (Chancenkarte)", type: "migration",
    categoryEn: "Immigration Pathway", categoryAr: "مسار هجرة", countryCode: "DE",
    organization: "German Federal Foreign Office and local foreigners authority", degreeLevel: "Professional",
    field: "Job search in Germany", funding: "تمويل ذاتي؛ إقامة بحث عن عمل",
    amount: "إثبات تمويل وفق المبلغ الرسمي الساري وقت الطلب",
    duration: "تصل إلى المدة المحددة في قواعد البطاقة الحالية",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.make-it-in-germany.com/en/visa-residence/opportunity-card",
    applicationUrl: "https://digital.diplo.de/navigator/en/visa",
    featured: false,
    overviewAr: "بطاقة الفرص مسار للبحث عن عمل في ألمانيا بشروط مؤهل أو نقاط وإثبات قدرة مالية. ليست عرض عمل ولا إقامة دائمة، والمدة والعمل المسموح به يحددهما القانون والقرار الحالي.",
    overviewEn: "The Opportunity Card is a German job-search route based on a qualifying route or points and proof of funds. It is not a job offer or permanent residence; duration and permitted work follow the current rules and decision.",
    eligibilityAr: ["مؤهل أو مسار نقاط يطابق الصفحة الرسمية.", "لغة وإثبات قدرة مالية وفق الشروط الحالية.", "جواز ووثائق مؤهلة وترجمات عند الطلب.", "لا يشترط عرض عمل للمسار نفسه، لكن العمل اللاحق يحتاج تصريحاً مناسباً."],
    eligibilityEn: ["A qualification or points route matching the official rules.", "Language and proof of funds under current requirements.", "Passport and qualifying documents with translations where requested.", "The route itself may not require a job offer, but later employment needs the appropriate permit."],
    benefitsAr: ["إتاحة البحث عن عمل داخل ألمانيا ضمن شروط البطاقة.", "قد يسمح بعمل محدود وفق القواعد الحالية.", "الانتقال إلى تصريح عمل يحتاج عرضاً وشروطاً مستقلة."],
    benefitsEn: ["Ability to look for work in Germany under the card's conditions.", "Limited work may be permitted under current rules.", "Changing to a work permit requires a qualifying job and separate conditions."],
    documentsAr: ["المؤهل وإثبات الاعتراف أو التقييم.", "إثبات اللغة والتمويل.", "جواز وتأمين ونماذج التأشيرة.", "إثبات الخبرة عند استخدام مسار النقاط."],
    documentsEn: ["Qualification and recognition or assessment evidence.", "Language and funds evidence.", "Passport, insurance and visa forms.", "Work-experience evidence when using the points route."],
    stepsAr: ["افحص طريق المؤهل أو النقاط.", "جهز التمويل والوثائق.", "قدّم للبعثة أو سلطة الأجانب.", "بعد عرض العمل، افحص التصريح المناسب قبل بدء العمل."],
    stepsEn: ["Check the qualification or points route.", "Prepare funds and documents.", "Apply through the mission or foreigners authority.", "After a job offer, check the correct work permit before starting work."],
  },

  {
    id: 106, slug: "chevening-scholarship", titleAr: "منحة Chevening البريطانية",
    title: "Chevening Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "GB",
    organization: "UK Foreign, Commonwealth & Development Office", degreeLevel: "One-year Master’s",
    field: "Eligible postgraduate subjects", funding: "تمويل وفق شروط جائزة Chevening",
    amount: "رسوم ومخصصات ومزايا وفق الشروط المنشورة للدورة",
    duration: "برنامج ماجستير لمدة سنة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.chevening.org/scholarships/who-can-apply/",
    applicationUrl: "https://www.chevening.org/apply/",
    featured: true,
    overviewAr: "Chevening منحة حكومية لدرجة ماجستير مدتها سنة في المملكة المتحدة. الأهلية تشمل شروطاً للخبرة والعودة والقبول، وتُنشر التفاصيل والمواعيد في كل دورة؛ لا يكفي وصفها بأنها منحة عامة لكل طالب.",
    overviewEn: "Chevening is a UK government scholarship for a one-year master's degree. Eligibility includes experience, return and admission-related conditions, with details and dates published for each cycle.",
    eligibilityAr: ["جنسية من الدول المؤهلة في الدورة.", "خبرة عمل مؤهلة وفق تعريف Chevening.", "التقديم إلى برامج ماجستير مؤهلة وتحقيق قبول غير مشروط ضمن المواعيد المطلوبة.", "الالتزام بشروط البرنامج بعد المنحة."],
    eligibilityEn: ["Citizenship of a country eligible in the cycle.", "Eligible work experience under Chevening's definition.", "Applications to eligible master's courses and required unconditional admission by the stated date.", "Compliance with the programme's post-award conditions."],
    benefitsAr: ["تمويل ومخصصات وفق شروط الجائزة.", "قد تشمل تذكرة سفر ومزايا مرتبطة بالوصول والفعاليات.", "التفاصيل النهائية في خطاب الجائزة، لا في منشور عام."],
    benefitsEn: ["Funding and allowances under the award terms.", "Travel and arrival or event benefits may be included under the award.", "The final package is defined in the award terms."],
    documentsAr: ["جواز وإثبات الجنسية.", "سجل الخبرة وخطابات التوصية.", "طلبات الجامعات وخطاب القبول عند طلبه.", "إجابات المنحة والمستندات الداعمة."],
    documentsEn: ["Passport and citizenship evidence.", "Work history and references.", "University applications and admission evidence when required.", "Scholarship answers and supporting documents."],
    stepsAr: ["اقرأ الأهلية للدورة الحالية.", "اختر برامج ماجستير مؤهلة.", "قدّم عبر بوابة Chevening.", "تابع مراحل الفرز والمقابلة والقبول الجامعي."],
    stepsEn: ["Read the current cycle's eligibility.", "Choose eligible master's courses.", "Apply through the Chevening portal.", "Follow shortlisting, interview and university-admission stages."],
  },
  {
    id: 107, slug: "commonwealth-masters-scholarship", titleAr: "منحة Commonwealth للماجستير",
    title: "Commonwealth Master's Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "GB",
    organization: "Commonwealth Scholarship Commission in the UK", degreeLevel: "Master",
    field: "Development-related subjects in the call", funding: "تمويل وفق مسار Commonwealth المختار",
    amount: "مزايا وبدلات وفق شروط المسار والدورة",
    duration: "حسب برنامج الماجستير",
    deadline: null, deadlineType: "call",
    programUrl: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/",
    applicationUrl: "https://cscuk.fcdo.gov.uk/apply/",
    featured: false,
    overviewAr: "منح Commonwealth مسارات متعددة تديرها لجنة مستقلة، وقد يكون التقديم عبر جهة ترشيح أو بوابة محددة. الدول والموضوعات والوثائق ليست واحدة في كل سنة.",
    overviewEn: "Commonwealth awards include different routes administered by the Commonwealth Scholarship Commission. Nomination bodies, subjects, eligibility and documents vary by scheme and cycle.",
    eligibilityAr: ["جنسية مؤهلة للمسار المحدد.", "درجة مناسبة ومتطلبات قبول الجامعة.", "قدرات أكاديمية وخطة مرتبطة بأهداف التنمية.", "شروط الدخل أو عدم القدرة على تحمل الرسوم إذا طلبها المسار."],
    eligibilityEn: ["Citizenship eligible for the selected scheme.", "A relevant degree and university admission requirements.", "Academic ability and a development-related plan.", "Income or financial-need conditions where required by the scheme."],
    benefitsAr: ["الرسوم والبدلات والسفر وفق إعلان المسار.", "قد توجد أحكام للأسرة أو البحث فقط إذا وردت في الشروط.", "لا تفترض توحيد المزايا بين كل منح Commonwealth."],
    benefitsEn: ["Fees, allowances and travel according to the scheme.", "Family or research provisions apply only where stated.", "Benefits are not identical across all Commonwealth schemes."],
    documentsAr: ["شهادة وكشف درجات.", "خطة دراسية وخطاب دافع.", "قبول أو طلب جامعة وتوصيات.", "مستندات جهة الترشيح."],
    documentsEn: ["Degree and transcripts.", "Study plan and personal statement.", "University admission evidence and references.", "Nomination-body documents."],
    stepsAr: ["حدد المسار والدولة المؤهلة.", "اتبع جهة الترشيح أو البوابة المحددة.", "أرسل الطلب والقبول وفق مواعيد منفصلة إن وجدت.", "تابع نتيجة الترشيح والجامعة."],
    stepsEn: ["Identify the scheme and eligible country.", "Follow the stated nominating body or portal.", "Submit the scholarship and admission elements by their stated dates.", "Track nomination and university decisions."],
  },
  {
    id: 108, slug: "great-scholarships-uk", titleAr: "منح GREAT البريطانية",
    title: "GREAT Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "GB",
    organization: "British Council and participating UK universities", degreeLevel: "Postgraduate",
    field: "University-specific subjects", funding: "مساهمة دراسية؛ تختلف حسب الجامعة",
    amount: "القيمة منشورة لكل جامعة وموسم",
    duration: "عادةً لمسار الدرجة المحدد",
    deadline: null, deadlineType: "call",
    programUrl: "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships",
    applicationUrl: "https://study-uk.britishcouncil.org/scholarships-funding/great-scholarships",
    featured: false,
    overviewAr: "GREAT مجموعة منح مرتبطة بجامعات وبلدان مشاركة، وليست منحة مركزية واحدة. يجب اختيار الدولة والجامعة والبرنامج ثم التقديم بالطريقة التي تحددها الجامعة.",
    overviewEn: "GREAT is a collection of awards linked to participating UK universities and countries, not one central award. Applicants select a university and course and follow that institution's process.",
    eligibilityAr: ["جنسية ضمن البلدان المشاركة في الدورة.", "قبول أو طلب قبول في برنامج دراسات عليا مؤهل.", "تحقيق متطلبات الجامعة والمنحة.", "الاستعداد للمساهمة في أنشطة أو تواصل الجهة إذا طلبت."],
    eligibilityEn: ["Citizenship from a participating country in the cycle.", "Application or admission to an eligible postgraduate course.", "Meeting the university's and award's requirements.", "Willingness to participate in required engagement activities."],
    benefitsAr: ["مساهمة في الرسوم أو دعم محدد، وليس بالضرورة تمويلاً كاملاً.", "القيمة وشروط الصرف يحددها عرض الجامعة.", "تحقق من التكاليف المتبقية قبل القبول."],
    benefitsEn: ["A tuition contribution or defined support, not necessarily full funding.", "The university defines value and payment terms.", "Check remaining costs before accepting."],
    documentsAr: ["طلب الجامعة.", "شهادات وكشوف درجات وإثبات لغة.", "خطاب دافع وأي مقال أو توصية تطلبها الجامعة."],
    documentsEn: ["University application.", "Certificates, transcripts and language evidence.", "Personal statement and any essay or reference required by the university."],
    stepsAr: ["ابحث عن جامعات بلدك في قائمة GREAT.", "افتح صفحة الجامعة والمنحة.", "قدم طلب الجامعة والمنحة كما تحدد الجهة.", "تحقق من التمويل المتبقي والتأشيرة."],
    stepsEn: ["Find participating universities for your country.", "Open the university's award page.", "Submit university and scholarship applications as instructed.", "Check remaining funding and visa requirements."],
  },
  {
    id: 109, slug: "uk-skilled-worker-visa", titleAr: "تأشيرة العامل الماهر في المملكة المتحدة",
    title: "UK Skilled Worker visa", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "GB",
    organization: "UK Visas and Immigration (UKVI)", degreeLevel: "Professional",
    field: "Eligible sponsored occupations", funding: "تمويل ذاتي؛ تصريح عمل برعاية صاحب عمل",
    amount: "الراتب والرسوم تتغير حسب القواعد والمهنة",
    duration: "حسب شهادة الرعاية والطلب",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.gov.uk/skilled-worker-visa",
    applicationUrl: "https://www.gov.uk/skilled-worker-visa/apply",
    featured: true,
    overviewAr: "Skilled Worker هو تصريح عمل يحتاج إلى صاحب عمل بريطاني معتمد وشهادة رعاية ووظيفة مؤهلة. لا يمكن التقديم له كطلب هجرة عام بلا عرض عمل، وحدود الراتب والمهن قابلة للتغيير.",
    overviewEn: "Skilled Worker is a sponsored work route requiring an approved UK employer, a certificate of sponsorship and an eligible job. It is not a general migration application without a job offer.",
    eligibilityAr: ["عرض عمل من راعٍ معتمد.", "رمز مهنة مؤهل وراتب يطابق الحد الحالي أو الاستثناء.", "إثبات الإنجليزية والهوية والقدرة المالية إذا لم يعفك الشرط.", "الالتزام بشروط الوظيفة والراعي."],
    eligibilityEn: ["A job from an approved sponsor.", "An eligible occupation code and salary meeting the current threshold or exception.", "English and identity evidence, plus funds where required.", "Compliance with the sponsored job and employer conditions."],
    benefitsAr: ["العمل في الوظيفة المعتمدة خلال مدة التصريح.", "إمكانية التمديد أو تغيير صاحب العمل بطلب جديد.", "الإقامة الدائمة المحتملة لها شروط منفصلة وليست تلقائية."],
    benefitsEn: ["Work in the sponsored role for the permission granted.", "Extension or employer change may require a new application.", "Settlement has separate conditions and is not automatic."],
    documentsAr: ["جواز وشهادة الرعاية.", "رمز المهنة والراتب والعقد.", "إثبات اللغة والتمويل عند الطلب.", "شهادة جنائية أو فحص طبي إذا طلب المسار."],
    documentsEn: ["Passport and certificate of sponsorship.", "Occupation code, salary and contract.", "English and funds evidence where required.", "Criminal-record or medical evidence where required."],
    stepsAr: ["تحقق من اعتماد صاحب العمل.", "احصل على شهادة الرعاية.", "افحص متطلبات الراتب واللغة.", "قدم من GOV.UK وانتظر القرار قبل بدء العمل."],
    stepsEn: ["Check the employer's sponsor status.", "Obtain the certificate of sponsorship.", "Check salary and English requirements.", "Apply on GOV.UK and wait for the decision before working."],
  },
  {
    id: 110, slug: "uk-graduate-visa", titleAr: "تأشيرة Graduate بعد الدراسة في المملكة المتحدة",
    title: "UK Graduate visa", type: "migration",
    categoryEn: "Immigration Pathway", categoryAr: "مسار هجرة", countryCode: "GB",
    organization: "UK Visas and Immigration (UKVI)", degreeLevel: "Recent UK graduates",
    field: "Work after eligible UK study", funding: "تمويل ذاتي؛ إقامة بعد التخرج",
    amount: "رسوم ومدة حسب القواعد السارية وقت الطلب",
    duration: "تحددها القواعد ونوع المؤهل",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.gov.uk/graduate-visa",
    applicationUrl: "https://www.gov.uk/graduate-visa/apply",
    featured: false,
    overviewAr: "Graduate مسار بعد إكمال مؤهل مؤهل في المملكة المتحدة، وليس منحة أو تصريحاً مفتوحاً لكل خريج. يجب أن تؤكد الجامعة إكمال الدراسة وأن تتقدم قبل انتهاء وضعك الحالي.",
    overviewEn: "Graduate is a post-study route for eligible UK graduates, not a scholarship or a route available to every graduate. The university must report successful completion and the application must meet the current timing rules.",
    eligibilityAr: ["إكمال مؤهل مؤهل لدى جهة راعية.", "وجود وضع طالب مستوفٍ لشروط المسار.", "التقديم من داخل المملكة المتحدة وفق القواعد الحالية.", "لا يلزم عرض عمل لهذا الطلب، لكن العمل اللاحق يخضع للشروط."],
    eligibilityEn: ["Completion of an eligible qualification with a sponsoring provider.", "A student status meeting the route requirements.", "Applying in the UK under the current timing rules.", "A job offer is not required for this application, but later work follows route conditions."],
    benefitsAr: ["إتاحة العمل أو البحث عن عمل وفق شروط التأشيرة.", "قد يمكن الانتقال لاحقاً إلى Skilled Worker إذا استوفيت شروطه.", "لا تعتبر Graduate مساراً مضموناً للإقامة الدائمة."],
    benefitsEn: ["Permission to work or seek work under the visa conditions.", "A later switch to Skilled Worker may be possible if eligible.", "Graduate is not a guaranteed settlement route."],
    documentsAr: ["جواز ووضع الإقامة الحالي.", "رقم طلب أو بيانات الجامعة.", "الصورة والبيانات الحيوية وأي مستند تطلبه UKVI."],
    documentsEn: ["Passport and current immigration status.", "University or application reference details.", "Biometrics and any evidence requested by UKVI."],
    stepsAr: ["تحقق من أهلية المؤهل والجامعة.", "انتظر تأكيد إكمال الدراسة.", "قدم قبل انتهاء الإقامة الحالية.", "اقرأ شروط العمل والانتقال لمسار آخر."],
    stepsEn: ["Check qualification and provider eligibility.", "Wait for completion confirmation.", "Apply before current permission expires.", "Read work conditions and any later route requirements."],
  },

  {
    id: 111, slug: "fulbright-foreign-student", titleAr: "منحة Fulbright للطلاب الدوليين",
    title: "Fulbright Foreign Student Program", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "US",
    organization: "U.S. Department of State / local Fulbright commissions", degreeLevel: "Graduate / research",
    field: "Eligible fields vary by country", funding: "منحة وفق برنامج البلد",
    amount: "المزايا تختلف حسب البلد والدورة",
    duration: "حسب الدرجة أو مشروع البحث",
    deadline: null, deadlineType: "call",
    programUrl: "https://foreign.fulbrightonline.org/about/foreign-student-program",
    applicationUrl: "https://foreign.fulbrightonline.org/apply",
    featured: true,
    overviewAr: "Fulbright Foreign Student يتيح لطلاب دراسات عليا ومهنيين وفنانين من خارج الولايات المتحدة الدراسة أو البحث. اللجنة الثنائية أو السفارة في بلدك هي التي تدير الطلب، لذلك لا تنقل شرطاً من بلد آخر.",
    overviewEn: "The Fulbright Foreign Student Program supports eligible graduate students, young professionals and artists from abroad. A binational commission or U.S. embassy administers applications, so country-specific instructions control.",
    eligibilityAr: ["جنسية وإقامة توافق إعلان بلدك.", "درجة سابقة مناسبة وخطة أكاديمية أو بحثية.", "اختبارات لغة أو اختبارات أخرى إذا طلبتها الجهة.", "شروط خبرة أو مجال قد تختلف حسب البلد."],
    eligibilityEn: ["Citizenship and residence matching the country call.", "A relevant previous degree and academic or research plan.", "Language or other tests where required.", "Experience and field rules may vary by country."],
    benefitsAr: ["دعم مالي ومزايا وفق إعلان بلدك.", "قد تشمل الرعاية والتأمين وبدلات مرتبطة بالدراسة.", "لا تفترض قيمة موحدة لكل الدول."],
    benefitsEn: ["Financial support and benefits under the country call.", "Visa sponsorship, health benefits or allowances may be included.", "There is no single package for every country."],
    documentsAr: ["شهادات وكشوف درجات.", "سيرة وخطة ومقالات البرنامج.", "توصيات وإثبات لغة.", "وثائق إضافية حسب اللجنة المحلية."],
    documentsEn: ["Degrees and transcripts.", "CV, study plan and programme essays.", "References and language evidence.", "Additional documents required locally."],
    stepsAr: ["افتح صفحة بلدك من بوابة Fulbright.", "راجع الأهلية والاختبارات.", "قدم للجنة أو السفارة بالطريقة المحددة.", "تابع المقابلة والقبول الجامعي."],
    stepsEn: ["Open your country page on the Fulbright portal.", "Review eligibility and tests.", "Apply to the commission or embassy as instructed.", "Follow interview and university-admission stages."],
  },
  {
    id: 112, slug: "humphrey-fellowship-usa", titleAr: "زمالة Hubert H. Humphrey الأمريكية",
    title: "Hubert H. Humphrey Fellowship Program", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "US",
    organization: "U.S. Department of State", degreeLevel: "Mid-career professional fellowship",
    field: "Designated public-service fields", funding: "زمالة مهنية غير مؤدية لدرجة",
    amount: "مزايا وفق شروط الزمالة والدورة",
    duration: "عام أكاديمي وفق البرنامج",
    deadline: null, deadlineType: "call",
    programUrl: "https://exchanges.state.gov/non-us/program/hubert-h-humphrey-fellowship-program",
    applicationUrl: "https://exchanges.state.gov/non-us/program/hubert-h-humphrey-fellowship-program",
    featured: false,
    overviewAr: "Humphrey زمالة مهنية للمهنيين في منتصف المسار، وليست منحة ماجستير ولا تمنح درجة جامعية. المجالات والدول وجهة التقديم تحددها التعليمات الرسمية.",
    overviewEn: "Humphrey is a mid-career professional fellowship, not a master's scholarship and not a degree programme. Fields, countries and application channels follow the official instructions.",
    eligibilityAr: ["خبرة مهنية ومسؤولية مناسبة لمرحلة منتصف المسار.", "جنسية من بلد مشارك ومجال ضمن القائمة.", "قدرة على الدراسة والتواصل بالإنجليزية.", "سجل خدمة عامة أو أثر مهني وفق متطلبات البلد."],
    eligibilityEn: ["Mid-career professional experience and responsibility.", "Citizenship from a participating country and a listed field.", "Ability to study and communicate in English.", "Public-service or professional impact under country instructions."],
    benefitsAr: ["دعم وتدريب ومزايا وفق شروط الزمالة.", "لا تمنح الزمالة درجة جامعية.", "قد تتغير التغطية حسب الدورة."],
    benefitsEn: ["Support, training and benefits under the fellowship terms.", "The fellowship does not award a university degree.", "Coverage may change by cycle."],
    documentsAr: ["سيرة مهنية.", "إثبات الخبرة والشهادات.", "بيان مهني وتوصيات.", "إثبات اللغة وأي نموذج محلي."],
    documentsEn: ["Professional CV.", "Experience and degree evidence.", "Professional statement and references.", "Language evidence and local forms."],
    stepsAr: ["تحقق من وجود البرنامج في بلدك.", "راجع المجال والخبرة المطلوبة.", "قدم عبر السفارة أو الجهة المحددة.", "استعد للمقابلة والتحقق."],
    stepsEn: ["Confirm the programme is offered in your country.", "Review field and experience requirements.", "Apply through the embassy or stated channel.", "Prepare for interview and verification."],
  },
  {
    id: 113, slug: "knight-hennessy-scholars", titleAr: "منحة Knight-Hennessy في جامعة Stanford",
    title: "Knight-Hennessy Scholars at Stanford", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "US",
    organization: "Stanford University", degreeLevel: "Graduate",
    field: "Stanford graduate degree programmes", funding: "تمويل دراسات عليا وفق شروط البرنامج",
    amount: "تمويل يحدده عرض Knight-Hennessy",
    duration: "حتى مدة الدرجة المؤهلة وفق الشروط",
    deadline: null, deadlineType: "call",
    programUrl: "https://knight-hennessy.stanford.edu/",
    applicationUrl: "https://knight-hennessy.stanford.edu/admission",
    featured: false,
    overviewAr: "Knight-Hennessy برنامج Stanford للباحثين في درجات عليا مؤهلة. يجب تقديم طلب المنحة وطلب برنامج Stanford الأكاديمي، وقد يختلف الموعد بينهما.",
    overviewEn: "Knight-Hennessy is Stanford's graduate scholars programme for eligible degrees. Applicants must apply to Knight-Hennessy and to the Stanford graduate degree programme, with potentially different deadlines.",
    eligibilityAr: ["التقديم إلى درجة عليا مؤهلة في Stanford.", "تحقيق شروط القسم الأكاديمي.", "سجل أكاديمي ومبادرات أو أثر قابل للإثبات.", "الالتزام بمتطلبات سنة التخرج والدورة."],
    eligibilityEn: ["Application to an eligible Stanford graduate degree.", "Meeting the academic department's requirements.", "Academic record and demonstrated initiative or impact.", "Compliance with the cycle's graduation and timing rules."],
    benefitsAr: ["تمويل وفق العرض الرسمي للباحث.", "المزايا والمدة تتبع الدرجة والقواعد الحالية.", "المنحة لا تستبدل قبول القسم."],
    benefitsEn: ["Funding under the official scholar award.", "Benefits and duration follow the degree and current rules.", "The scholarship does not replace department admission."],
    documentsAr: ["طلب Stanford.", "طلب Knight-Hennessy ومقالاته.", "شهادات وتوصيات وإثباتات إضافية حسب القسم."],
    documentsEn: ["Stanford degree application.", "Knight-Hennessy application and essays.", "Degrees, references and department-specific evidence."],
    stepsAr: ["اختر درجة مؤهلة.", "سجل موعدين منفصلين في التقويم.", "قدم الطلبين الرسميين.", "تابع قرارات القسم والمنحة."],
    stepsEn: ["Choose an eligible degree.", "Record both deadlines separately.", "Submit both official applications.", "Track department and scholarship decisions."],
  },
  {
    id: 114, slug: "us-f1-student-visa", titleAr: "تأشيرة الطالب F-1 للولايات المتحدة",
    title: "U.S. F-1 Student Visa", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "US",
    organization: "U.S. Department of State and SEVP-certified school", degreeLevel: "Academic study",
    field: "Full-time academic programme", funding: "تمويل ذاتي أو منحة؛ ليست منحة بحد ذاتها",
    amount: "رسوم التأشيرة والـSEVIS وفق الجداول الرسمية",
    duration: "مرتبطة بالدراسة والوضع القانوني",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
    applicationUrl: "https://www.ustraveldocs.com/",
    featured: true,
    overviewAr: "F-1 تأشيرة للدراسة الأكاديمية بدوام كامل بعد قبول مؤسسة مؤهلة وإصدار نموذج I-20. لا تعد قبولاً جامعياً ولا منحة، والعمل خارج الحرم يخضع لقواعد منفصلة.",
    overviewEn: "F-1 is an academic student visa issued after admission to an eligible school and an I-20. It is not university admission or a scholarship, and employment is separately regulated.",
    eligibilityAr: ["قبول من مؤسسة معتمدة في SEVP.", "نموذج I-20 وسداد رسوم SEVIS عند انطباقها.", "إثبات القدرة على تمويل الدراسة.", "إثبات نية الدراسة والالتزام بقواعد الوضع."],
    eligibilityEn: ["Admission from a SEVP-certified school.", "I-20 and SEVIS fee where applicable.", "Proof of ability to fund study.", "Evidence of study purpose and status compliance."],
    benefitsAr: ["الدخول للدراسة ضمن المؤسسة والبرنامج.", "العمل المسموح لا يبدأ تلقائياً ولا يشمل كل أنواع العمل.", "التمديد أو التحويل يتطلب الالتزام بإجراءات المدرسة وUSCIS."],
    benefitsEn: ["Entry to study at the stated school and programme.", "Permitted work is restricted and is not automatic.", "Extensions or changes require school and USCIS compliance."],
    documentsAr: ["جواز ونموذج I-20.", "إيصال SEVIS ونموذج الطلب.", "خطاب القبول وإثبات التمويل.", "وثائق المقابلة التي تطلبها السفارة."],
    documentsEn: ["Passport and I-20.", "SEVIS and application receipts.", "Admission letter and financial evidence.", "Interview documents requested by the consulate."],
    stepsAr: ["احصل على قبول.", "استلم I-20.", "قدم نموذج التأشيرة واحجز المقابلة.", "لا تبدأ السفر أو الدراسة خلاف شروط الوضع."],
    stepsEn: ["Obtain admission.", "Receive the I-20.", "Submit the visa form and schedule the interview.", "Do not study or work outside status conditions."],
  },
  {
    id: 115, slug: "us-h1b-specialty-occupation", titleAr: "تأشيرة H-1B للمهن التخصصية في الولايات المتحدة",
    title: "H-1B Specialty Occupations", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "US",
    organization: "U.S. Citizenship and Immigration Services (USCIS)", degreeLevel: "Professional",
    field: "Specialty occupation employment", funding: "برعاية صاحب العمل",
    amount: "رسوم وحدود وأجور وفق قواعد USCIS",
    duration: "وفق الموافقة واللوائح السارية",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations",
    applicationUrl: "https://www.uscis.gov/i-129",
    featured: false,
    overviewAr: "H-1B تصريح عمل برعاية صاحب عمل أمريكي لوظيفة تخصصية تتطلب مؤهلاً مناسباً. بعض الطلبات تمر بإجراء اختيار أو سقف سنوي، لذلك لا يوجد تقديم فردي مضمون بمجرد امتلاك شهادة.",
    overviewEn: "H-1B is employer-sponsored work authorization for a specialty occupation requiring a relevant qualification. Some cases are subject to a selection process or cap, so a degree alone does not guarantee filing or approval.",
    eligibilityAr: ["وظيفة تخصصية وعلاقة واضحة بالمؤهل.", "صاحب عمل مستعد لتقديم الطلب ودفع الالتزامات.", "أجر يطابق المتطلبات السارية.", "إجراءات تسجيل أو استثناء حسب نوع الحالة."],
    eligibilityEn: ["A specialty occupation linked to the qualification.", "An employer willing to petition and meet obligations.", "Pay meeting current requirements.", "Registration or exemption rules depending on the case."],
    benefitsAr: ["العمل لدى صاحب العمل الموافق عليه.", "التمديد أو تغيير الوظيفة يحتاج إجراءً مناسباً.", "الإقامة الدائمة ليست نتيجة تلقائية."],
    benefitsEn: ["Work for the approved employer.", "Extension or employer change requires the appropriate filing.", "Permanent residence is not automatic."],
    documentsAr: ["جواز ومؤهل.", "عرض العمل ووصف الوظيفة.", "مستندات صاحب العمل والطلب.", "إثبات الوضع السابق إن كنت داخل الولايات المتحدة."],
    documentsEn: ["Passport and qualification.", "Job offer and duties.", "Employer and petition documents.", "Prior-status evidence if applying in the U.S."],
    stepsAr: ["ابحث عن صاحب عمل مؤهل.", "تحقق من المهنة والراتب.", "يتولى صاحب العمل إجراءات USCIS.", "لا تبدأ العمل قبل الموافقة والوضع المناسب."],
    stepsEn: ["Find a qualifying employer.", "Check occupation and salary rules.", "The employer handles the USCIS petition.", "Do not start work before approval and valid status."],
  },

  {
    id: 116, slug: "mccall-macbain-scholarship-canada", titleAr: "منحة McCall MacBain في جامعة McGill",
    title: "McCall MacBain Scholarships at McGill", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "CA",
    organization: "McGill University and McCall MacBain Foundation", degreeLevel: "Master / professional",
    field: "Eligible McGill graduate programmes", funding: "منحة كاملة أو دعم جزئي وفق نوع الجائزة",
    amount: "المزايا منشورة لكل نوع جائزة ودورة",
    duration: "مدة البرنامج المؤهل",
    deadline: null, deadlineType: "call",
    programUrl: "https://mccallmacbainscholars.org/",
    applicationUrl: "https://mccallmacbainscholars.org/apply/",
    featured: true,
    overviewAr: "McCall MacBain برنامج زمالة مرتبط بالقبول في برامج مؤهلة في McGill، وله جوائز كاملة وجزئية. يشترط متابعة طلب المنحة وطلب الجامعة وفق تعليمات الدورة.",
    overviewEn: "McCall MacBain is a McGill-linked scholarship programme with full and partial awards for eligible degrees. Applicants must follow both scholarship and university application instructions.",
    eligibilityAr: ["درجة جامعية وتخرج ضمن الفترة المحددة.", "اختيار برنامج McGill مؤهل.", "سجل أكاديمي وقيادة وخدمة أو أثر قابل للإثبات.", "شروط الجنسية والمسار كما يحددها النداء."],
    eligibilityEn: ["A degree and graduation date within the stated window.", "An eligible McGill programme.", "Academic record plus demonstrated leadership, service or impact.", "Citizenship and route conditions in the call."],
    benefitsAr: ["قيمة الجائزة ومدتها حسب نوعها.", "قد تشمل دعماً للرسوم والمعيشة أو دعماً جزئياً.", "القبول الجامعي منفصل عن الاختيار النهائي للمنحة."],
    benefitsEn: ["Award value and duration depend on the award type.", "Full awards may cover tuition and living support; partial awards differ.", "University admission remains separate from scholarship selection."],
    documentsAr: ["طلب المنحة.", "طلب McGill والوثائق الأكاديمية.", "مقالات وتوصيات.", "إثبات اللغة أو الوثائق التي يطلبها البرنامج."],
    documentsEn: ["Scholarship application.", "McGill application and academic records.", "Essays and references.", "Language evidence or programme-specific documents."],
    stepsAr: ["اختر برنامج McGill المؤهل.", "سجل موعدي الجامعة والمنحة.", "قدم عبر البوابة الرسمية.", "تابع المقابلات والقبول."],
    stepsEn: ["Choose an eligible McGill programme.", "Record university and scholarship deadlines.", "Apply through the official portal.", "Follow interviews and admission decisions."],
  },
  {
    id: 117, slug: "ontario-graduate-scholarship", titleAr: "منحة Ontario Graduate Scholarship",
    title: "Ontario Graduate Scholarship (OGS)", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "CA",
    organization: "Ontario universities and Government of Ontario", degreeLevel: "Graduate",
    field: "Participating graduate programmes", funding: "منحة تنافسية؛ القيمة والدورة وفق الجامعة",
    amount: "تحدد الجامعة والنداء القيمة الحالية",
    duration: "وفق قواعد الجامعة والجائزة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.sgs.utoronto.ca/awards/ontario-graduate-scholarship/",
    applicationUrl: "https://www.sgs.utoronto.ca/awards/ontario-graduate-scholarship/",
    featured: false,
    overviewAr: "OGS منحة تدير إجراءاتها الجامعات المشاركة في أونتاريو. لا يوجد نموذج مركزي واحد لكل الجامعات؛ يجب أن تتبع تعليمات الجامعة والكلية والبرنامج.",
    overviewEn: "OGS is administered through participating Ontario universities. There is no single identical application process for every institution; follow the university, faculty and programme instructions.",
    eligibilityAr: ["التسجيل أو التقدم لبرنامج دراسات عليا مشارك.", "المتطلبات الأكاديمية واللغة للجامعة.", "الأهلية الدولية إن سمح بها البرنامج أو الحصة.", "استيفاء شروط الجامعة في الدورة الحالية."],
    eligibilityEn: ["Enrollment or application to a participating graduate programme.", "University academic and language requirements.", "International eligibility where the programme or quota permits it.", "Current university cycle conditions."],
    benefitsAr: ["دعم دراسي تنافسي تحدد تفاصيله الجامعة.", "المدة والتجديد يخضعان لقواعد الجائزة.", "ليس بديلاً عن إثبات تمويل تصريح الدراسة."],
    benefitsEn: ["Competitive graduate funding with university-defined details.", "Duration and renewal follow award rules.", "It is not a substitute for study-permit financial requirements."],
    documentsAr: ["طلب الجامعة.", "كشف الدرجات والسيرة.", "مقالات وتوصيات.", "قبول أو طلب برنامج الدراسات العليا."],
    documentsEn: ["University application.", "Transcripts and CV.", "Statements and references.", "Graduate programme application or admission."],
    stepsAr: ["اختر جامعة مشاركة.", "اقرأ تعليمات الكلية.", "قدم طلب الجامعة والمنحة إن كانا منفصلين.", "تابع نتيجة الكلية."],
    stepsEn: ["Choose a participating university.", "Read faculty instructions.", "Submit university and scholarship applications if separate.", "Track the faculty decision."],
  },
  {
    id: 118, slug: "trudeau-foundation-scholarship", titleAr: "منحة Pierre Elliott Trudeau Foundation",
    title: "Pierre Elliott Trudeau Foundation Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "CA",
    organization: "Pierre Elliott Trudeau Foundation", degreeLevel: "Doctoral",
    field: "Social sciences and humanities themes", funding: "دعم دكتوراه وفق شروط المؤسسة",
    amount: "قيمة وبدلات وفق الدورة الحالية",
    duration: "وفق شروط الزمالة والبرنامج",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.trudeaufoundation.ca/scholarship",
    applicationUrl: "https://www.trudeaufoundation.ca/scholarship",
    featured: false,
    overviewAr: "منحة المؤسسة موجهة لمرشحي الدكتوراه في مجالات وموضوعات تحددها الدورة، مع تركيز على البحث والقيادة والتفاعل العام. راجع شروط الجنسية والجامعة والدورة قبل التقديم.",
    overviewEn: "The Foundation scholarship is for doctoral candidates in themes defined by the cycle, with emphasis on research, leadership and public engagement. Check citizenship, university and cycle rules.",
    eligibilityAr: ["القبول أو التسجيل في دكتوراه مؤهلة في كندا وفق الإعلان.", "بحث مرتبط بأحد الموضوعات المحددة.", "سجل أكاديمي وفكرة بحثية وأثر عام.", "متطلبات الجنسية أو الإقامة كما ينص النداء."],
    eligibilityEn: ["Admission or enrollment in an eligible Canadian doctoral programme.", "Research connected to a stated theme.", "Academic record, research idea and public-impact potential.", "Citizenship or residence conditions in the call."],
    benefitsAr: ["منحة وبدلات بحث أو سفر وفق العرض.", "المدة مرتبطة بمرحلة الدكتوراه وشروط المؤسسة.", "ليست وعداً بتمويل كل مصاريف الجامعة."],
    benefitsEn: ["Scholarship and research or travel allowances under the award.", "Duration is tied to doctoral stage and Foundation terms.", "It is not a promise to cover every university cost."],
    documentsAr: ["خطة بحث.", "سيرة أكاديمية.", "توصيات ومعلومات المشرف.", "إثبات القبول أو التسجيل."],
    documentsEn: ["Research proposal.", "Academic CV.", "References and supervisor information.", "Admission or enrollment evidence."],
    stepsAr: ["راجع موضوعات الدورة.", "تأكد من أهلية الدكتوراه.", "نسق مع القسم والمشرف.", "قدم من بوابة المؤسسة."],
    stepsEn: ["Review the cycle themes.", "Confirm doctoral eligibility.", "Coordinate with the department and supervisor.", "Apply through the Foundation portal."],
  },
  {
    id: 119, slug: "canada-study-permit", titleAr: "تصريح الدراسة الكندي",
    title: "Canada Study Permit", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "CA",
    organization: "Immigration, Refugees and Citizenship Canada (IRCC)", degreeLevel: "Study permit",
    field: "Designated learning institution (DLI)", funding: "تمويل ذاتي أو منحة؛ ليس منحة",
    amount: "رسوم التصريح ومتطلبات التمويل وفق IRCC الحالي",
    duration: "حتى مدة الدراسة المؤهلة وفق القرار",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html",
    applicationUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/apply.html",
    featured: true,
    overviewAr: "تصريح الدراسة ليس قبولاً جامعياً ولا منحة. يحتاج المتقدم إلى قبول من مؤسسة تعليمية مؤهلة، وإثبات تمويل ووثائق أخرى حسب الجنسية والبرنامج، وقد تنطبق خطابات أو استثناءات مختلفة.",
    overviewEn: "A study permit is neither university admission nor a scholarship. It requires admission to an eligible institution, financial evidence and other documents depending on nationality and programme.",
    eligibilityAr: ["خطاب قبول من مؤسسة تعليمية مؤهلة.", "إثبات القدرة على الرسوم والمعيشة والعودة وفق IRCC.", "جواز ووثائق وهوية وفحص أو شهادة عند الطلب.", "خطاب إقليمي PAL/TAL إذا انطبق ولم يوجد استثناء."],
    eligibilityEn: ["Letter of acceptance from an eligible institution.", "Proof of tuition, living funds and return arrangements under IRCC.", "Passport, identity and requested medical or police documents.", "PAL/TAL where applicable and not exempt."],
    benefitsAr: ["الدراسة ضمن المؤسسة والبرنامج في التصريح.", "العمل المسموح يخضع لشروط منفصلة.", "PGWP ليس تلقائياً؛ تحقق من أهلية البرنامج الحالية."],
    benefitsEn: ["Study at the institution and programme on the permit.", "Permitted work has separate conditions.", "PGWP eligibility is not automatic; verify the current programme rules."],
    documentsAr: ["خطاب القبول.", "إثبات التمويل.", "جواز وPAL/TAL عند الحاجة.", "نماذج IRCC والفحص أو البصمات إذا طلبت."],
    documentsEn: ["Letter of acceptance.", "Financial evidence.", "Passport and PAL/TAL where required.", "IRCC forms and medical or biometrics evidence when requested."],
    stepsAr: ["تحقق من المؤسسة والبرنامج.", "احصل على خطاب القبول.", "جهز التمويل والوثائق.", "قدم عبر IRCC وتابع البصمات والقرار."],
    stepsEn: ["Check the institution and programme.", "Obtain the acceptance letter.", "Prepare funds and documents.", "Apply through IRCC and complete biometrics or requests."],
  },
  {
    id: 120, slug: "canada-federal-skilled-worker", titleAr: "برنامج العمال المهرة الفيدرالي ضمن Express Entry",
    title: "Federal Skilled Worker Program (Express Entry)", type: "migration",
    categoryEn: "Immigration Pathway", categoryAr: "مسار هجرة", countryCode: "CA",
    organization: "Immigration, Refugees and Citizenship Canada (IRCC)", degreeLevel: "Skilled professional",
    field: "Eligible skilled occupations", funding: "تمويل ذاتي؛ مسار إقامة دائمة",
    amount: "رسوم الطلب وإثبات الأموال وفق IRCC",
    duration: "عملية اختيار ودعوة؛ لا مدة موحدة مسبقاً",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers.html",
    applicationUrl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/submit-profile.html",
    featured: false,
    overviewAr: "FSWP مسار إقامة دائمة عبر نظام Express Entry. يبدأ بملف ودرجة تنافسية ثم دعوة؛ إنشاء الملف لا يضمن الدعوة أو الموافقة، ولا يحتاج المسار عادةً إلى عرض عمل في كل حالة لكنه يؤثر في النقاط إن وجد.",
    overviewEn: "FSWP is a permanent-residence route through Express Entry. A profile receives a competitive score before an invitation; creating a profile does not guarantee an invitation or approval. A job offer is not always required but can affect the score.",
    eligibilityAr: ["خبرة عمل مؤهلة ومدفوعة وفق تعريف البرنامج.", "اختبار لغة معتمد وتقييم تعليم أجنبي عند الحاجة.", "بلوغ حد الأهلية الخاص بالبرنامج ثم ترتيب CRS.", "إثبات أموال أو استثناء ينطبق، وفحص أمني وطبي."],
    eligibilityEn: ["Qualifying paid work experience under the programme definition.", "Approved language test and educational assessment where needed.", "Meeting programme eligibility and then the CRS ranking requirements.", "Proof of funds unless exempt, plus medical and security checks."],
    benefitsAr: ["مسار لطلب الإقامة الدائمة إذا تمت الدعوة والموافقة.", "يمكن أن يشمل الزوج/الأبناء المؤهلين.", "الإقامة الدائمة ليست مضمونة بمجرد نقاط أولية."],
    benefitsEn: ["A route to permanent residence if invited and approved.", "Eligible spouse or children may be included.", "Permanent residence is not guaranteed by an initial score."],
    documentsAr: ["جواز واختبار لغة.", "تقييم الشهادة وسجل العمل.", "إثبات الأموال والشرطة والفحص الطبي.", "وثائق الحالة العائلية."],
    documentsEn: ["Passport and language test.", "Educational assessment and work records.", "Funds, police and medical documents.", "Civil-status and family documents."],
    stepsAr: ["احسب الأهلية.", "أنشئ ملف Express Entry.", "انتظر دعوة إن بلغ الترتيب المطلوب.", "قدم ملف الإقامة خلال مهلة الدعوة."],
    stepsEn: ["Check eligibility.", "Create an Express Entry profile.", "Wait for an invitation if ranked high enough.", "Submit the residence application within the invitation period."],
  },

  {
    id: 121, slug: "australia-awards-scholarships", titleAr: "منح Australia Awards",
    title: "Australia Awards Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "AU",
    organization: "Australian Government Department of Foreign Affairs and Trade", degreeLevel: "Undergraduate / postgraduate by country",
    field: "Priority fields in eligible countries", funding: "منحة حكومية وفق دليل البلد",
    amount: "المزايا والبدلات في دليل بلد المتقدم",
    duration: "مدة الدرجة المؤهلة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.australiaawards.gov.au/",
    applicationUrl: "https://www.australiaawards.gov.au/",
    featured: true,
    overviewAr: "Australia Awards برنامج حكومي مرتبط بالدول والمجالات ذات الأولوية. الأهلية والمواعيد وما يغطيه التمويل تختلف حسب بلد المتقدم، ولذلك يجب استخدام صفحة البلد ودليلها.",
    overviewEn: "Australia Awards is a government programme tied to eligible countries and priority fields. Eligibility, dates and benefits vary by country, so applicants must use their country page and handbook.",
    eligibilityAr: ["جنسية وإقامة في بلد مؤهل.", "مؤهل وخبرة تناسب المجال ذي الأولوية.", "متطلبات اللغة والعودة والالتزام كما يحدد دليل البلد.", "قبول في مؤسسة أسترالية مؤهلة."],
    eligibilityEn: ["Citizenship and residence in an eligible country.", "Qualifications and experience matching a priority field.", "Language, return and service conditions in the country handbook.", "Admission to an eligible Australian institution."],
    benefitsAr: ["الرسوم والسفر والتأمين وبدل معيشة وفق دليل البلد.", "لا تفترض شمول الأسرة أو كل المصروفات.", "قد تتضمن الشروط التزاماً بالعودة."],
    benefitsEn: ["Tuition, travel, insurance and living support according to the country handbook.", "Family or every cost is not automatically covered.", "Return obligations may apply."],
    documentsAr: ["شهادة وكشف درجات.", "إثبات الخبرة واللغة.", "مقال وخطة تنموية وتوصيات.", "وثائق الهوية والقبول."],
    documentsEn: ["Degree and transcripts.", "Experience and language evidence.", "Development statement and references.", "Identity and admission documents."],
    stepsAr: ["افتح صفحة بلدك.", "راجع دليل الدورة.", "قدم للمنحة والجامعة بالطريقة المحددة.", "تابع الفحوص والقبول."],
    stepsEn: ["Open your country page.", "Read the cycle handbook.", "Apply to the award and university as instructed.", "Complete checks and admission steps."],
  },
  {
    id: 122, slug: "australia-research-training-program", titleAr: "برنامج Research Training Program الأسترالي",
    title: "Australian Research Training Program (RTP)", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "AU",
    organization: "Australian Government and participating universities", degreeLevel: "Research Master / PhD",
    field: "University research programmes", funding: "إعفاء رسوم أو راتب بحث حسب الجامعة",
    amount: "تحدده الجامعة ضمن حدود البرنامج",
    duration: "وفق مدة البحث وشروط الجامعة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.education.gov.au/research-training-program",
    applicationUrl: "https://www.education.gov.au/research-training-program",
    featured: false,
    overviewAr: "RTP إطار تمويل بحثي توزعه الجامعات المشاركة، وليس بوابة منحة مركزية واحدة. كل جامعة تحدد تخصصاتها وآلية القبول والموعد وقيمة الدعم ضمن قواعد البرنامج.",
    overviewEn: "RTP is a research-funding framework allocated through participating universities, not one central application. Each university sets fields, admission process, deadlines and award details within the programme rules.",
    eligibilityAr: ["قبول أو طلب قبول في درجة بحثية.", "مشروع ومشرف مناسب إن طلبت الجامعة.", "التميّز الأكاديمي واللغة وفق القسم.", "الأهلية الدولية بحسب الجامعة والدورة."],
    eligibilityEn: ["Admission or application to a research degree.", "Suitable project and supervisor where required.", "Academic and language criteria set by the department.", "International eligibility set by the university and cycle."],
    benefitsAr: ["إعفاء رسوم و/أو راتب بحث بحسب العرض.", "القيمة والمدة والتجديد في خطاب الجامعة.", "لا يشمل تلقائياً تكاليف المعيشة الإضافية."],
    benefitsEn: ["Fee offset and/or research stipend depending on the offer.", "Value, duration and renewal are stated by the university.", "Extra living costs are not automatically covered."],
    documentsAr: ["مقترح بحث.", "شهادات وكشوف.", "سيرة وتوصيات.", "إثبات لغة وتواصل المشرف إن لزم."],
    documentsEn: ["Research proposal.", "Degrees and transcripts.", "CV and references.", "Language evidence and supervisor contact where required."],
    stepsAr: ["اختر جامعة مشاركة.", "تحقق من قبول الطلاب الدوليين.", "قدم طلب البحث والمنحة.", "اسأل عن الفرق بين RTP وتمويل القسم."],
    stepsEn: ["Choose a participating university.", "Check international eligibility.", "Apply for research admission and funding.", "Clarify the difference between RTP and departmental funding."],
  },
  {
    id: 123, slug: "melbourne-graduate-research-scholarships", titleAr: "منح البحث للدراسات العليا في جامعة Melbourne",
    title: "University of Melbourne Graduate Research Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "AU",
    organization: "The University of Melbourne", degreeLevel: "Research Master / PhD",
    field: "Eligible graduate research degrees", funding: "إعفاء رسوم وبدل وفق عرض الجامعة",
    amount: "المزايا تتغير حسب سنة العرض",
    duration: "حسب مدة الدرجة وشروط الجائزة",
    deadline: null, deadlineType: "call",
    programUrl: "https://study.unimelb.edu.au/find/courses/graduate-research/",
    applicationUrl: "https://study.unimelb.edu.au/how-to-apply/graduate-research",
    featured: false,
    overviewAr: "منح Graduate Research في Melbourne مرتبطة بطلب درجة بحثية، وقد يُنظر تلقائياً في بعض المتقدمين عند استيفاء الشروط. يجب فحص صفحة الدرجة والكلية لأن الإجراء ليس واحداً لكل حالة.",
    overviewEn: "Melbourne graduate research scholarships are linked to a research-degree application, and eligible applicants may be considered through the university process. Check the degree and faculty instructions because processes vary.",
    eligibilityAr: ["طلب أو قبول في درجة بحثية مؤهلة.", "سجل أكاديمي ومقترح مناسب.", "إثبات لغة ومتطلبات الكلية.", "الأهلية الدولية وفق الجائزة الحالية."],
    eligibilityEn: ["Application or admission to an eligible research degree.", "Academic record and suitable proposal.", "Language and faculty requirements.", "International eligibility under the current award."],
    benefitsAr: ["إعفاء رسوم وبدل معيشة إذا نص العرض.", "المدة والتجديد في خطاب المنحة.", "تكاليف السفر والتأشيرة ليست مضمونة."],
    benefitsEn: ["Fee remission and living stipend when stated in the offer.", "Duration and renewal are defined in the award.", "Travel and visa costs are not guaranteed."],
    documentsAr: ["طلب الدرجة البحثية.", "خطة بحث وكشوف درجات.", "سيرة وتوصيات وإثبات لغة."],
    documentsEn: ["Research-degree application.", "Proposal and transcripts.", "CV, references and language evidence."],
    stepsAr: ["اختر مجالاً ومشرفاً.", "راجع طريقة التقديم للدرجة.", "أرسل الطلب والوثائق.", "تابع عرض القبول والمنحة منفصلين."],
    stepsEn: ["Choose a field and potential supervisor.", "Review the research-degree process.", "Submit the application and documents.", "Track admission and scholarship outcomes."],
  },
  {
    id: 124, slug: "australia-student-visa-500", titleAr: "تأشيرة الطالب الأسترالية Subclass 500",
    title: "Australia Student visa (subclass 500)", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "AU",
    organization: "Australian Department of Home Affairs", degreeLevel: "Student visa",
    field: "Registered education provider", funding: "تمويل ذاتي أو منحة؛ ليست منحة",
    amount: "رسوم ومتطلبات مالية وفق الصفحة السارية",
    duration: "مرتبطة بالتسجيل وقرار التأشيرة",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
    applicationUrl: "https://online.immi.gov.au/lusc/login",
    featured: true,
    overviewAr: "Student 500 مسار تأشيرة للدراسة بعد التسجيل لدى مؤسسة مؤهلة. الشروط المالية واللغوية والتأمينية وأدلة الغرض الدراسي تتغير، والصفحة الحكومية هي المرجع.",
    overviewEn: "Student 500 is the study visa route after enrolment with an eligible provider. Financial, language, insurance and genuine-student evidence can change; the Home Affairs page controls.",
    eligibilityAr: ["Confirmation of Enrolment من مؤسسة مؤهلة.", "تأمين صحي للطلاب الدوليين وفق الشرط.", "إثبات هوية وتمويل ولغة أو الغرض الدراسي عند الطلب.", "الالتزام بشروط الدراسة والعمل."],
    eligibilityEn: ["Confirmation of Enrolment from an eligible provider.", "Required overseas student health cover.", "Identity, financial, language or genuine-student evidence where requested.", "Compliance with study and work conditions."],
    benefitsAr: ["الدراسة والعمل ضمن الحدود المقررة.", "مدة التأشيرة وشروط العمل في القرار واللوائح.", "لا تضمن التأشيرة إقامة دائمة بعد الدراسة."],
    benefitsEn: ["Study and work within the stated limits.", "Visa period and work conditions follow the decision and rules.", "The visa does not guarantee permanent residence."],
    documentsAr: ["CoE وجواز.", "إثبات OSHC والتمويل.", "النماذج والأدلة المطلوبة في ImmiAccount.", "فحص أو بصمات عند الطلب."],
    documentsEn: ["CoE and passport.", "OSHC and financial evidence.", "Forms and evidence requested in ImmiAccount.", "Medical or biometrics evidence when requested."],
    stepsAr: ["احصل على CoE.", "افتح ImmiAccount.", "ارفع المستندات وادفع الرسوم المنشورة.", "تابع القرار والتزامات التأشيرة."],
    stepsEn: ["Obtain a CoE.", "Open ImmiAccount.", "Upload documents and pay the published fee.", "Track the decision and visa obligations."],
  },
  {
    id: 125, slug: "australia-temporary-graduate-visa", titleAr: "تأشيرة Temporary Graduate الأسترالية",
    title: "Australia Temporary Graduate visa (subclass 485)", type: "migration",
    categoryEn: "Immigration Pathway", categoryAr: "مسار هجرة", countryCode: "AU",
    organization: "Australian Department of Home Affairs", degreeLevel: "Recent Australian graduates",
    field: "Eligible Australian study", funding: "تمويل ذاتي؛ تصريح مؤقت بعد الدراسة",
    amount: "رسوم وشروط حسب المسار الساري",
    duration: "تختلف حسب stream والمؤهل والقواعد الحالية",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485",
    applicationUrl: "https://online.immi.gov.au/lusc/login",
    featured: false,
    overviewAr: "تأشيرة 485 مسار مؤقت للخريجين الذين استوفوا دراسة أسترالية وشروط stream المناسب. تغيّرت streams والفترات في السنوات الأخيرة، لذلك لا نثبت مدة عامة أو طريقاً مضموناً للإقامة.",
    overviewEn: "Subclass 485 is a temporary graduate route for applicants meeting Australian study and stream requirements. Streams and periods have changed, so no universal duration or guaranteed residence outcome should be assumed.",
    eligibilityAr: ["مؤهل ودراسة أسترالية توافق stream.", "العمر واللغة والوقت منذ التخرج حسب القواعد الحالية.", "وثائق الصحة والشخصية والتأمين عند الطلب.", "استيفاء أي شروط تخصص أو منطقة."],
    eligibilityEn: ["Qualification and Australian study matching the stream.", "Age, language and post-study timing under current rules.", "Health, character and insurance evidence where required.", "Any stream-specific or regional conditions."],
    benefitsAr: ["حق مؤقت للعمل وفق stream.", "يمكن البحث عن مسار آخر، لكن لا توجد إقامة دائمة تلقائية.", "المدة تعتمد على الأهلية والقانون وقت الطلب."],
    benefitsEn: ["Temporary work rights under the stream.", "A separate route may be explored, but permanent residence is not automatic.", "Duration depends on eligibility and law at application time."],
    documentsAr: ["جواز وبيانات الدراسة.", "الشهادة وإثبات اللغة.", "الفحوص والتأمين والنماذج.", "وثائق الحالة الحالية."],
    documentsEn: ["Passport and study records.", "Qualification and language evidence.", "Checks, insurance and forms.", "Current-status documents."],
    stepsAr: ["حدد stream المناسب.", "تحقق من مهلة التقديم.", "قدم من ImmiAccount.", "التزم بشروط العمل إلى حين انتهاء التصريح."],
    stepsEn: ["Identify the correct stream.", "Check the application window.", "Apply through ImmiAccount.", "Follow work conditions until permission ends."],
  },

  {
    id: 126, slug: "eiffel-excellence-scholarship", titleAr: "منحة Eiffel للتميز في فرنسا",
    title: "France Excellence Eiffel Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "FR",
    organization: "French Ministry for Europe and Foreign Affairs / Campus France", degreeLevel: "Master / PhD",
    field: "Fields listed in the annual call", funding: "بدلات وخدمات وفق النداء",
    amount: "المبلغ يتغير حسب المستوى والدورة",
    duration: "حسب مستوى الدراسة وشروط الجائزة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence",
    applicationUrl: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence",
    featured: true,
    overviewAr: "Eiffel منحة فرنسية للماجستير والدكتوراه في مجالات محددة. لا يقدم الطالب عادةً الطلب مباشرة؛ المؤسسة الفرنسية هي التي ترشح الملف، ويجب تحقيق قبول الجامعة وإجراءات الترشيح.",
    overviewEn: "Eiffel is a French scholarship for master's and doctoral study in listed fields. Applicants normally work through a French institution, which submits the nomination; university admission and nomination are distinct.",
    eligibilityAr: ["جنسية غير فرنسية وفق النداء.", "مرحلة ومجال وعمر يوافق الإعلان السنوي.", "قبول أو ترشيح من مؤسسة فرنسية.", "لغة ومتطلبات الجامعة المستضيفة."],
    eligibilityEn: ["Non-French nationality under the call.", "Level, field and age conditions in the annual call.", "Nomination by a French institution.", "Host-university language and admission requirements."],
    benefitsAr: ["بدل ومزايا وفق مستوى الدراسة والنداء.", "لا تغطي بالضرورة الرسوم الجامعية كاملة؛ افحص العرض.", "التأشيرة والسكن لهما إجراءات منفصلة."],
    benefitsEn: ["Allowance and benefits under the level and call.", "Tuition is not necessarily fully covered; check the award.", "Visa and accommodation have separate procedures."],
    documentsAr: ["شهادات وكشوف.", "سيرة وخطاب دافع.", "خطة أو مشروع بحث للدكتوراه.", "قبول أو تواصل الجامعة والترشيح."],
    documentsEn: ["Degrees and transcripts.", "CV and motivation letter.", "Research plan for doctoral applicants.", "University admission or nomination documents."],
    stepsAr: ["اختر برنامجاً فرنسياً.", "تواصل مع مكتب المنح في الجامعة.", "اتبع ترشيح المؤسسة.", "راجع France-Visas بعد القبول."],
    stepsEn: ["Choose a French programme.", "Contact the university's scholarship office.", "Follow institutional nomination.", "Review France-Visas after admission."],
  },
  {
    id: 127, slug: "paris-saclay-international-scholarship", titleAr: "منحة Paris-Saclay للماجستير الدولي",
    title: "Université Paris-Saclay International Master's Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "FR",
    organization: "Université Paris-Saclay", degreeLevel: "Master",
    field: "Eligible Paris-Saclay master's programmes", funding: "منحة جامعية تنافسية",
    amount: "تحدد الجامعة القيمة والشروط في الدورة",
    duration: "وفق مدة الماجستير وشروط الجائزة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.universite-paris-saclay.fr/en/admissions/scholarships-and-financial-support/international-masters-scholarships",
    applicationUrl: "https://www.universite-paris-saclay.fr/en/admission/masters-applications-and-enrolment",
    featured: false,
    overviewAr: "هذه منحة جامعية مرتبطة ببرامج ماجستير مؤهلة في Paris-Saclay. يجب أن يمر المتقدم بإجراء القبول أو الترشيح الذي توضحه الجامعة؛ لا يكفي التقديم على أي برنامج فرنسي.",
    overviewEn: "This is a university scholarship linked to eligible Paris-Saclay master's programmes. Applicants must follow the university's admission or nomination process; applying to any French course is not enough.",
    eligibilityAr: ["قبول أو طلب قبول في برنامج مؤهل.", "سجل أكاديمي قوي ومتطلبات البرنامج.", "أهلية دولية وشروط الدورة.", "لغة الدراسة وفق البرنامج."],
    eligibilityEn: ["Admission or application to an eligible programme.", "Strong record and programme requirements.", "International eligibility and cycle conditions.", "Language requirements of the programme."],
    benefitsAr: ["قيمة ومدة وفق العرض الحالي.", "لا تفترض تغطية كل الرسوم أو السكن.", "القبول والمنحة قراران منفصلان."],
    benefitsEn: ["Value and duration under the current award.", "Do not assume all tuition or housing is covered.", "Admission and scholarship are separate decisions."],
    documentsAr: ["طلب الماجستير.", "شهادات وكشف درجات.", "سيرة وخطاب دافع وإثبات لغة.", "توصيات إذا طلبها البرنامج."],
    documentsEn: ["Master's application.", "Degrees and transcripts.", "CV, motivation letter and language evidence.", "References when required."],
    stepsAr: ["اختر برنامجاً مؤهلاً.", "راجع هل الترشيح تلقائي أم منفصل.", "قدم في الموعدين.", "تأكد من الميزانية بعد المنحة."],
    stepsEn: ["Choose an eligible programme.", "Check whether nomination is automatic or separate.", "Submit by both deadlines.", "Confirm the budget after the award."],
  },
  {
    id: 128, slug: "france-student-long-stay-visa", titleAr: "تأشيرة الإقامة الطويلة للدراسة في فرنسا",
    title: "France long-stay student visa (VLS-TS)", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "FR",
    organization: "France-Visas and French consular authorities", degreeLevel: "Student residence",
    field: "Recognised French study", funding: "تمويل ذاتي أو منحة؛ ليست منحة",
    amount: "رسوم وشروط حسب بلد التقديم",
    duration: "حسب الدراسة والقرار",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://france-visas.gouv.fr/en/web/france-visas/long-stay-visa",
    applicationUrl: "https://france-visas.gouv.fr/en/web/france-visas/",
    featured: true,
    overviewAr: "VLS-TS étudiant إجراء إقامة للدراسة بعد القبول، وليس برنامجاً للعثور على منحة. قد يبدأ المسار عبر Campus France في بعض البلدان ثم طلب France-Visas والقنصلية.",
    overviewEn: "VLS-TS étudiant is a student residence process after admission, not a scholarship search route. Some countries require a Campus France step before the France-Visas and consular application.",
    eligibilityAr: ["قبول دراسي موثق.", "جواز وتأمين وإثبات تمويل وسكن وفق بلد التقديم.", "إتمام Campus France إذا انطبق.", "الالتزام بالتسجيل والتصديق بعد الوصول."],
    eligibilityEn: ["Documented admission.", "Passport, insurance, funds and accommodation evidence according to country rules.", "Campus France procedure where applicable.", "Registration and validation after arrival where required."],
    benefitsAr: ["إقامة للدراسة خلال المدة الممنوحة.", "العمل المسموح وشروطه محددة قانونياً.", "لا يضمن الإقامة الدائمة أو العمل بعد التخرج."],
    benefitsEn: ["Residence for study during the granted period.", "Permitted work follows legal limits.", "It does not guarantee permanent residence or post-study work."],
    documentsAr: ["خطاب القبول.", "جواز ونماذج الطلب.", "إثبات التمويل والسكن والتأمين.", "وثائق Campus France عند الحاجة."],
    documentsEn: ["Admission letter.", "Passport and application forms.", "Funds, housing and insurance evidence.", "Campus France documents where required."],
    stepsAr: ["احصل على القبول.", "تحقق من إجراء بلدك.", "قدم عبر France-Visas والقنصلية.", "استكمل التسجيل بعد الوصول."],
    stepsEn: ["Obtain admission.", "Check your country's procedure.", "Apply through France-Visas and the consulate.", "Complete post-arrival validation."],
  },
  {
    id: 129, slug: "france-talent-passport", titleAr: "بطاقة المواهب الفرنسية للمهنيين والباحثين",
    title: "France Talent Passport", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "FR",
    organization: "French administration / Service-Public", degreeLevel: "Professional / researcher",
    field: "Qualified work, research or innovation", funding: "تمويل ذاتي؛ إقامة مرتبطة بالنشاط",
    amount: "الراتب والرسوم حسب الفئة والقواعد الحالية",
    duration: "وفق العقد أو المشروع والفئة",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.service-public.fr/particuliers/vosdroits/F16922?lang=en",
    applicationUrl: "https://france-visas.gouv.fr/en/web/france-visas/",
    featured: false,
    overviewAr: "Talent Passport ليس مساراً واحداً؛ يشمل فئات للباحث أو الموظف المؤهل أو المستثمر أو المبتكر. الفئة تحدد العقد والراتب والمستندات والحقوق، فلا تستخدم وصفاً عاماً.",
    overviewEn: "Talent Passport is a group of routes for researchers, qualified employees, investors and innovators. The category controls contract, salary, documents and rights, so the specific route must be identified.",
    eligibilityAr: ["نشاط يطابق فئة المواهب.", "عقد أو اتفاق استقبال أو مشروع وإثباتات مالية حسب الفئة.", "مؤهل وراتب أو تمويل يوافق القاعدة الحالية.", "متطلبات الأسرة والتأمين إن انطبقت."],
    eligibilityEn: ["Activity matching a Talent Passport category.", "Contract, hosting agreement or project and financial evidence as applicable.", "Qualification and salary or funding meeting current rules.", "Family and insurance requirements where applicable."],
    benefitsAr: ["إقامة وعمل أو بحث ضمن الفئة.", "التجديد مرتبط باستمرار الشروط.", "لا تعني الإقامة الدائمة تلقائياً."],
    benefitsEn: ["Residence and work or research rights within the category.", "Renewal depends on continuing conditions.", "It does not automatically grant permanent residence."],
    documentsAr: ["عقد أو اتفاق استقبال.", "المؤهل والسيرة.", "إثبات الراتب أو المشروع والتأمين.", "جواز ونماذج التأشيرة."],
    documentsEn: ["Contract or hosting agreement.", "Qualification and CV.", "Salary or project and insurance evidence.", "Passport and visa forms."],
    stepsAr: ["حدد الفئة المناسبة.", "اجمع مستند الجهة الفرنسية.", "قدم عبر France-Visas.", "تابع طلب الإقامة والتجديد."],
    stepsEn: ["Identify the correct category.", "Obtain the French host or employer documents.", "Apply through France-Visas.", "Track residence and renewal obligations."],
  },

  {
    id: 130, slug: "swedish-institute-global-professionals", titleAr: "منحة المعهد السويدي للمهنيين العالميين",
    title: "SI Scholarship for Global Professionals", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "SE",
    organization: "Swedish Institute", degreeLevel: "Master",
    field: "Eligible master's programmes", funding: "منحة حكومية سويدية وفق الدورة",
    amount: "المزايا في شروط الدورة الحالية",
    duration: "مدة برنامج الماجستير المؤهل",
    deadline: null, deadlineType: "call",
    programUrl: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals",
    applicationUrl: "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals",
    featured: true,
    overviewAr: "منحة SI للمهنيين العالميين مرتبطة بجنسيات وبرامج ماجستير مؤهلة، وتتطلب عادةً خبرة وقيادة موثقة وفق النداء. طلب الجامعة وطلب المنحة مساران يجب تتبعهما معاً.",
    overviewEn: "The SI Scholarship for Global Professionals is tied to eligible nationalities and master's programmes and normally requires documented work experience and leadership under the call.",
    eligibilityAr: ["جنسية ضمن القائمة الحالية.", "طلب برنامج ماجستير مؤهل في السويد.", "خبرة مهنية وقيادة كما يعرفهما النداء.", "متطلبات القبول واللغة الخاصة بالجامعة."],
    eligibilityEn: ["Nationality on the current list.", "Application to an eligible Swedish master's programme.", "Professional experience and leadership as defined by the call.", "University admission and language requirements."],
    benefitsAr: ["منحة ومزايا وفق إعلان SI.", "لا تفترض شمول الرسوم أو كل تكاليف السفر إلا إذا نص العرض.", "اختيار SI لا يساوي قبول الجامعة."],
    benefitsEn: ["Scholarship benefits under the SI call.", "Do not assume all fees or travel costs are covered unless stated.", "SI selection is separate from university admission."],
    documentsAr: ["طلب الجامعة.", "إثبات الخبرة والقيادة.", "السيرة والمقالات والتوصيات.", "شهادات وإثبات لغة."],
    documentsEn: ["University application.", "Work and leadership evidence.", "CV, essays and references.", "Degrees and language evidence."],
    stepsAr: ["تحقق من الجنسية والبرنامج.", "قدم للجامعة.", "قدم طلب SI في نافذته المنفصلة.", "تابع القرارين."],
    stepsEn: ["Check nationality and programme eligibility.", "Apply to the university.", "Submit the separate SI application.", "Track both decisions."],
  },
  {
    id: 131, slug: "kth-scholarship-sweden", titleAr: "منحة KTH للطلاب الدوليين",
    title: "KTH Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "SE",
    organization: "KTH Royal Institute of Technology", degreeLevel: "Master",
    field: "Eligible KTH master's programmes", funding: "إعفاء رسوم وفق شروط KTH",
    amount: "تغطية الرسوم كما يحدد العرض؛ المعيشة ليست تلقائياً مشمولة",
    duration: "مدة البرنامج وفق شروط التجديد",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.kth.se/en/studies/master/scholarships/kth-scholarship-1.10966",
    applicationUrl: "https://www.kth.se/en/studies/master/how-to-apply",
    featured: false,
    overviewAr: "KTH Scholarship منحة جامعية لبرامج ماجستير مؤهلة، وغالباً تركز على الإعفاء من الرسوم لا على بدل معيشة شامل. يجب إكمال طلب البرنامج وفق الموعد قبل تقييم المنحة.",
    overviewEn: "KTH Scholarship is a university award for eligible master's programmes, primarily focused on tuition remission rather than a universal living stipend. The programme application must be completed as instructed.",
    eligibilityAr: ["متقدم لبرنامج ماجستير مؤهل.", "استيفاء شروط القبول الأكاديمي.", "ترتيب KTH للبرنامج وإجراءات الدورة.", "إثبات اللغة والوثائق المطلوبة."],
    eligibilityEn: ["Applicant to an eligible master's programme.", "Meeting academic admission requirements.", "KTH ranking and cycle conditions.", "Language and required documents."],
    benefitsAr: ["إعفاء رسوم وفق العرض.", "السكن والمعيشة والتأمين خارج التغطية إلا إذا نصت الجهة.", "التجديد يتبع شروط الأداء."],
    benefitsEn: ["Tuition remission under the award.", "Housing, living and insurance are not covered unless stated.", "Renewal follows performance conditions."],
    documentsAr: ["طلب KTH.", "شهادة وكشف درجات.", "إثبات لغة وسيرة وخطاب دافع.", "أي وثائق للبرنامج."],
    documentsEn: ["KTH application.", "Degree and transcripts.", "Language evidence, CV and motivation letter.", "Programme-specific documents."],
    stepsAr: ["اختر برنامجاً مؤهلاً.", "قدم طلب القبول.", "قدم طلب المنحة إن كان منفصلاً.", "خطط لباقي المعيشة والتأشيرة."],
    stepsEn: ["Choose an eligible programme.", "Submit the admission application.", "Submit the separate scholarship form if required.", "Plan remaining living and permit costs."],
  },
  {
    id: 132, slug: "lund-university-global-scholarship", titleAr: "منحة Lund University Global",
    title: "Lund University Global Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "SE",
    organization: "Lund University", degreeLevel: "Bachelor / Master",
    field: "Eligible Lund programmes", funding: "منحة رسوم جزئية أو كاملة حسب القرار",
    amount: "القيمة تختلف حسب البرنامج والقرار",
    duration: "وفق مدة البرنامج وشروط المنحة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards",
    applicationUrl: "https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards",
    featured: false,
    overviewAr: "منحة Lund University Global مرتبطة ببرامج الجامعة للطلاب من خارج الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية وفق قواعد الدورة. قيمة الإعفاء ليست بالضرورة 100% لكل متقدم.",
    overviewEn: "Lund University Global Scholarship is linked to eligible programmes and non-EU/EEA fee-paying applicants under the cycle rules. The award may be partial or full and is not universal.",
    eligibilityAr: ["التقدم لبرنامج مؤهل ودفع الرسوم عادةً.", "سجل أكاديمي قوي وملف دافع.", "جنسية ووضع رسوم يوافقان الشروط.", "قبول الجامعة منفصل عن المنحة."],
    eligibilityEn: ["Application to an eligible programme and fee-paying status where required.", "Strong academic record and motivation.", "Nationality and fee status meeting the rules.", "Admission is separate from the scholarship."],
    benefitsAr: ["إعفاء جزئي أو كامل من الرسوم حسب العرض.", "لا يشمل المعيشة تلقائياً.", "قد لا يجدد إذا تغير البرنامج أو الأداء."],
    benefitsEn: ["Partial or full tuition remission according to the award.", "Living costs are not automatically covered.", "Renewal may not apply after programme or performance changes."],
    documentsAr: ["طلب البرنامج.", "شهادات وكشوف.", "خطاب دافع وسيرة.", "إثبات لغة."],
    documentsEn: ["Programme application.", "Degrees and transcripts.", "Motivation letter and CV.", "Language evidence."],
    stepsAr: ["اختر البرنامج.", "قدم طلب القبول.", "قدم طلب المنحة في النافذة المحددة.", "احسب المعيشة والتأمين."],
    stepsEn: ["Choose the programme.", "Apply for admission.", "Submit the scholarship form in the stated window.", "Budget for living and insurance."],
  },
  {
    id: 133, slug: "sweden-study-permit", titleAr: "تصريح الإقامة للدراسة في السويد",
    title: "Sweden Residence Permit for Studies", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "SE",
    organization: "Swedish Migration Agency", degreeLevel: "Student residence",
    field: "Full-time higher education", funding: "تمويل ذاتي أو منحة؛ ليس منحة",
    amount: "رسم وإثبات معيشة وفق المبلغ الساري",
    duration: "مدة الدراسة الممنوحة",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.migrationsverket.se/en/you-want-to-apply/study/higher-education.html",
    applicationUrl: "https://www.migrationsverket.se/en/you-want-to-apply/study/higher-education.html",
    featured: true,
    overviewAr: "تصريح الدراسة السويدي يتطلب قبولاً نهائياً ودراسة بدوام كامل وإثبات القدرة على المعيشة، مع متطلبات تختلف حسب الحالة. لا يمثل منحة ولا يضمن إقامة بعد الدراسة.",
    overviewEn: "The Swedish study residence permit requires final admission, full-time study and proof of maintenance, with case-specific conditions. It is not a scholarship and does not guarantee post-study residence.",
    eligibilityAr: ["قبول نهائي في تعليم عالٍ بدوام كامل.", "إثبات التمويل والتأمين عند انطباقه.", "جواز ووثائق الهوية.", "تقديم الطلب قبل السفر غالباً وفق تعليمات الوكالة."],
    eligibilityEn: ["Final admission to full-time higher education.", "Maintenance and insurance evidence where applicable.", "Passport and identity documents.", "Apply before travel when instructed by the agency."],
    benefitsAr: ["الإقامة للدراسة خلال المدة الممنوحة.", "العمل والتمديد وفق القواعد.", "أي مسار عمل لاحق يحتاج شروطاً مستقلة."],
    benefitsEn: ["Residence for the granted study period.", "Work and extension follow the rules.", "Any later work route has separate requirements."],
    documentsAr: ["قرار القبول.", "جواز وإثبات التمويل.", "تأمين أو رسوم عند الطلب.", "بصمات وصورة بطاقة الإقامة."],
    documentsEn: ["Admission decision.", "Passport and funds evidence.", "Insurance or fees where requested.", "Biometrics and residence-card photo."],
    stepsAr: ["احصل على القبول.", "جهز إثبات التمويل.", "قدم من وكالة الهجرة.", "تابع البصمات والقرار."],
    stepsEn: ["Obtain admission.", "Prepare maintenance evidence.", "Apply to the Migration Agency.", "Complete biometrics and track the decision."],
  },
  {
    id: 134, slug: "sweden-eu-blue-card", titleAr: "البطاقة الزرقاء للاتحاد الأوروبي في السويد",
    title: "Sweden EU Blue Card", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "SE",
    organization: "Swedish Migration Agency", degreeLevel: "Professional",
    field: "Highly qualified employment", funding: "تصريح عمل برعاية صاحب عمل",
    amount: "حد الراتب وشروط العقد وفق القاعدة الحالية",
    duration: "حسب العقد والقرار",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.migrationsverket.se/en/you-want-to-apply/work/employee-or-self-employed/eu-blue-cards.html",
    applicationUrl: "https://www.migrationsverket.se/en/you-want-to-apply/work/employee-or-self-employed/eu-blue-cards.html",
    featured: false,
    overviewAr: "بطاقة العمل للمتخصصين ذوي المؤهلات في السويد تتطلب عرض عمل وراتباً يطابق الحد الساري وتأميناً وشروطاً أخرى. التقييم يتم على الوظيفة والعقد الفعليين.",
    overviewEn: "Sweden's EU Blue Card route for highly qualified workers requires a job offer, salary meeting the current threshold, insurance and other conditions. The assessment concerns the real job and contract.",
    eligibilityAr: ["عرض عمل مؤهل.", "مؤهل عالٍ أو خبرة تقبلها القواعد.", "راتب وشروط عمل توافق الحد الحالي.", "تأمين وجواز ووثائق صاحب العمل."],
    eligibilityEn: ["A qualifying job offer.", "Higher qualification or experience accepted by the rules.", "Salary and employment terms meeting the current threshold.", "Insurance, passport and employer evidence."],
    benefitsAr: ["العمل في الوظيفة المصرح بها.", "التجديد أو تغيير العمل وفق إجراء جديد.", "الإقامة الدائمة ليست تلقائية."],
    benefitsEn: ["Work in the authorised role.", "Renewal or job change follows a new procedure.", "Permanent residence is not automatic."],
    documentsAr: ["عقد العمل.", "المؤهل والسيرة.", "إثبات الراتب والتأمين.", "نماذج الهجرة والهوية."],
    documentsEn: ["Employment contract.", "Qualification and CV.", "Salary and insurance evidence.", "Migration forms and identity."],
    stepsAr: ["تحقق من صاحب العمل.", "طابق الوظيفة والراتب.", "قدم إلكترونياً وفق التعليمات.", "انتظر القرار قبل بدء العمل."],
    stepsEn: ["Check the employer.", "Match role and salary to the rules.", "Apply online as instructed.", "Wait for the decision before starting work."],
  },

  {
    id: 135, slug: "nl-scholarship", titleAr: "منحة NL Scholarship في هولندا",
    title: "NL Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "NL",
    organization: "Dutch Ministry of Education and participating institutions", degreeLevel: "Bachelor / Master",
    field: "Participating programmes", funding: "منحة جزئية وفق الجهة",
    amount: "القيمة كما تعلن المؤسسة المشاركة",
    duration: "وفق الدورة والبرنامج",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.studyinnl.org/finances/nl-scholarship",
    applicationUrl: "https://www.studyinnl.org/finances/nl-scholarship",
    featured: true,
    overviewAr: "NL Scholarship مجموعة منح للطلاب من خارج المنطقة الاقتصادية الأوروبية لدى مؤسسات مشاركة. المؤسسة تحدد البرنامج والموعد وطريقة التقديم والقيمة؛ ليست منحة حكومية موحدة لكل الجامعات.",
    overviewEn: "NL Scholarship is a group of awards for students outside the European Economic Area at participating institutions. The institution sets the programme, deadline, application route and value.",
    eligibilityAr: ["جنسية خارج المنطقة الاقتصادية الأوروبية وفق الدورة.", "طلب برنامج مؤهل لدى مؤسسة مشاركة.", "شروط القبول الأكاديمي واللغة.", "متطلبات إضافية تحددها المؤسسة."],
    eligibilityEn: ["Non-EEA nationality under the cycle.", "Application to an eligible programme at a participating institution.", "Academic and language requirements.", "Additional institution-specific criteria."],
    benefitsAr: ["مساهمة مالية وفق المؤسسة.", "غالباً ليست تمويلاً كاملاً؛ احسب الرسوم والمعيشة المتبقية.", "التجديد أو الصرف حسب العرض."],
    benefitsEn: ["Financial contribution set by the institution.", "It is not necessarily full funding; budget remaining costs.", "Payment or renewal follows the award."],
    documentsAr: ["طلب المؤسسة.", "شهادة وكشف درجات.", "لغة وسيرة وخطاب دافع.", "وثائق المنحة الخاصة."],
    documentsEn: ["Institution application.", "Degree and transcripts.", "Language evidence, CV and motivation letter.", "Award-specific documents."],
    stepsAr: ["اختر مؤسسة مشاركة.", "اقرأ صفحة البرنامج والمنحة.", "قدم الطلبين إن كانا منفصلين.", "تحقق من الباقي المالي."],
    stepsEn: ["Choose a participating institution.", "Read the programme and award pages.", "Submit both applications if separate.", "Confirm the remaining budget."],
  },
  {
    id: 136, slug: "maastricht-high-potential-scholarship", titleAr: "منحة Maastricht University High Potential",
    title: "Maastricht University Holland-High Potential Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "NL",
    organization: "Maastricht University", degreeLevel: "Master",
    field: "Participating master's programmes", funding: "منحة كاملة وفق شروط الجامعة",
    amount: "القيمة والمزايا في النداء الحالي",
    duration: "مدة الماجستير المؤهل",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",
    applicationUrl: "https://www.maastrichtuniversity.nl/studeren/toelating-inschrijving/financing-your-studies/scholarships/maastricht-university-nl-high",
    featured: false,
    overviewAr: "منحة Maastricht University Holland-High Potential مرتبطة ببرامج ماجستير محددة وبشروط جنسية وأكاديمية. يجب استكمال طلب البرنامج ثم اتباع مسار المنحة في بوابة الجامعة.",
    overviewEn: "Maastricht University's Holland-High Potential Scholarship is tied to selected master's programmes and nationality and academic conditions. Complete the programme application and then follow the university's scholarship route.",
    eligibilityAr: ["جنسية غير EU/EEA وفق النداء.", "التقديم لبرنامج ماجستير مشارك.", "سجل أكاديمي قوي ومتطلبات اللغة.", "عدم الجمع مع تمويل يتعارض مع شروط الجائزة."],
    eligibilityEn: ["Non-EU/EEA nationality under the call.", "Application to a participating master's programme.", "Strong academic record and language requirements.", "No conflicting funding where prohibited."],
    benefitsAr: ["تمويل وفق عرض الجامعة، وقد يشمل عناصر مرتبطة بالرسوم والمعيشة.", "القيمة النهائية في خطاب الجائزة.", "القبول والمنحة ليسا قراراً واحداً."],
    benefitsEn: ["University-defined support that may include tuition and living elements.", "Final value is in the award letter.", "Admission and scholarship are separate decisions."],
    documentsAr: ["طلب الماجستير.", "كشوف وشهادة.", "CV وخطاب دافع وإثبات لغة.", "وثائق المنحة في البوابة."],
    documentsEn: ["Master's application.", "Degree and transcripts.", "CV, motivation letter and language evidence.", "Scholarship documents in the portal."],
    stepsAr: ["تحقق من البرنامج المشارك.", "قدم طلب القبول.", "أكمل نموذج المنحة قبل موعده.", "تابع قرار الجامعة والتأشيرة."],
    stepsEn: ["Check the participating programme.", "Submit admission.", "Complete the scholarship form by its deadline.", "Track admission and visa planning."],
  },
  {
    id: 137, slug: "tudelft-justus-louise-scholarship", titleAr: "منحة Justus & Louise van Effen في TU Delft",
    title: "TU Delft Justus & Louise van Effen Excellence Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "NL",
    organization: "Delft University of Technology", degreeLevel: "Master",
    field: "TU Delft MSc programmes", funding: "منحة تميز وفق شروط TU Delft",
    amount: "المزايا والقيمة وفق النداء",
    duration: "مدة برنامج الماجستير وفق الشروط",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/scholarships/justus-louise-van-effen-excellence-scholarships",
    applicationUrl: "https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/scholarships",
    featured: false,
    overviewAr: "منحة TU Delft مرتبطة بطلب ماجستير دولي وبمعايير تميز أكاديمي. اقرأ تعليمات البرنامج والجامعة لأن نموذج المنحة والموعد قد يختلفان عن طلب القبول.",
    overviewEn: "TU Delft's scholarship is linked to an international master's application and academic excellence criteria. Read both programme and university instructions because scholarship and admission submissions may differ.",
    eligibilityAr: ["طلب برنامج MSc مؤهل.", "مؤهل أكاديمي يوافق متطلبات البرنامج.", "إثبات لغة ووثائق كاملة.", "معايير تميز إضافية في نداء المنحة."],
    eligibilityEn: ["Application to an eligible MSc programme.", "Academic qualification meeting programme requirements.", "Language evidence and complete documents.", "Additional excellence criteria in the award call."],
    benefitsAr: ["منحة وفق العرض الرسمي.", "قد تتضمن الرسوم ومزايا أخرى، ولا تفترض شمول المعيشة.", "الاستمرار مشروط بشروط الجامعة."],
    benefitsEn: ["Award support under the official offer.", "Tuition and other benefits may be included; do not assume living coverage.", "Continuation is conditional."],
    documentsAr: ["طلب MSc.", "كشف درجات وشهادات.", "CV وخطاب دافع وإثبات لغة.", "مرفق المنحة إن طلب."],
    documentsEn: ["MSc application.", "Transcripts and certificates.", "CV, motivation letter and language evidence.", "Scholarship attachment if required."],
    stepsAr: ["اختر MSc مؤهلاً.", "قدم قبل موعد القبول.", "ارفع مستند المنحة بالطريقة المحددة.", "تحقق من باقي تكاليف الانتقال."],
    stepsEn: ["Choose an eligible MSc.", "Apply before the admission deadline.", "Submit the scholarship document as instructed.", "Budget remaining relocation costs."],
  },
  {
    id: 138, slug: "netherlands-orientation-year", titleAr: "تصريح سنة التوجيه في هولندا",
    title: "Netherlands Orientation Year Residence Permit", type: "migration",
    categoryEn: "Immigration Pathway", categoryAr: "مسار هجرة", countryCode: "NL",
    organization: "Immigration and Naturalisation Service (IND)", degreeLevel: "Recent graduates",
    field: "Job search after qualifying study", funding: "تمويل ذاتي؛ إقامة بحث عن عمل",
    amount: "رسوم وشروط وفق IND الحالي",
    duration: "سنة وفق التصريح",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year",
    applicationUrl: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year",
    featured: true,
    overviewAr: "تصريح سنة التوجيه يسمح لفئات مؤهلة بالبحث عن عمل أو بدء نشاط في هولندا بعد الدراسة أو البحث. الأهلية مرتبطة بالمؤهل والمدة والجهة، وليس بكل خريج أجنبي.",
    overviewEn: "The orientation-year permit lets eligible graduates and researchers look for work or start activities in the Netherlands. Eligibility depends on qualification, timing and institution, not every foreign graduate.",
    eligibilityAr: ["مؤهل أو بحث يطابق فئات IND.", "التقديم ضمن المدة المحددة بعد التخرج.", "جواز ووثائق المؤهل والتأمين عند الطلب.", "لا يحتاج عرض عمل للمسار نفسه."],
    eligibilityEn: ["Qualification or research matching an IND category.", "Application within the stated post-study period.", "Passport and qualification or insurance evidence where requested.", "A job offer is not required for this route itself."],
    benefitsAr: ["حق البحث عن عمل خلال سنة التصريح.", "يمكن الانتقال إلى تصريح عمل عند وجود وظيفة مؤهلة.", "لا يضمن وظيفة أو إقامة دائمة."],
    benefitsEn: ["Ability to seek work during the permit year.", "A qualifying job may support a switch to another permit.", "No job or permanent residence is guaranteed."],
    documentsAr: ["جواز.", "الشهادة أو إثبات المؤهل.", "إثبات تاريخ التخرج والجهة.", "النماذج والرسوم."],
    documentsEn: ["Passport.", "Degree or qualification evidence.", "Graduation date and institution evidence.", "Forms and fee."],
    stepsAr: ["افحص فئة الأهلية.", "قدم خلال المهلة.", "ابحث عن عمل وفق الشروط.", "قدم للتصريح التالي قبل الانتهاء."],
    stepsEn: ["Check the eligibility category.", "Apply within the window.", "Seek work under the conditions.", "Apply for the next permit before expiry."],
  },
  {
    id: 139, slug: "netherlands-highly-skilled-migrant", titleAr: "تصريح Highly Skilled Migrant في هولندا",
    title: "Netherlands Highly Skilled Migrant Permit", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "NL",
    organization: "Immigration and Naturalisation Service (IND)", degreeLevel: "Professional",
    field: "Recognised-sponsor employment", funding: "برعاية صاحب عمل",
    amount: "حد الراتب يتغير حسب العمر والسنة والفئة",
    duration: "حسب العقد والتصريح",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant",
    applicationUrl: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant",
    featured: false,
    overviewAr: "مسار Highly Skilled Migrant يحتاج إلى صاحب عمل معترف به وراتب يطابق الجدول الساري. لا يكفي عرض من شركة غير مسجلة، والحدود تتغير حسب الفئة والسنة.",
    overviewEn: "The Highly Skilled Migrant route requires an IND-recognised sponsor and salary meeting the current table. An offer from a non-recognised employer is not sufficient, and thresholds vary by category and year.",
    eligibilityAr: ["صاحب عمل معترف به.", "عقد عمل وراتب يطابق الحد الساري.", "جواز ووثائق الهوية.", "الالتزام بإبلاغ IND عند تغيير العمل."],
    eligibilityEn: ["An IND-recognised sponsor.", "Employment contract and salary meeting the current threshold.", "Passport and identity documents.", "Compliance with IND notification rules when employment changes."],
    benefitsAr: ["إقامة وعمل لدى الراعي.", "التجديد مرتبط باستمرار الوظيفة والشروط.", "الإقامة الدائمة لها شروط مستقلة."],
    benefitsEn: ["Residence and work for the sponsor.", "Renewal depends on continuing employment and conditions.", "Permanent residence has separate requirements."],
    documentsAr: ["عقد العمل.", "بيانات الراعي والراتب.", "جواز ونماذج IND.", "تأمين ووثائق إضافية عند الطلب."],
    documentsEn: ["Employment contract.", "Sponsor and salary details.", "Passport and IND forms.", "Insurance and additional evidence when requested."],
    stepsAr: ["تحقق من سجل الراعي.", "طابق الراتب والفئة.", "يتقدم الراعي أو تتبع تعليماته.", "التزم بالتصريح عند تغيير العمل."],
    stepsEn: ["Check the sponsor register.", "Match salary and category.", "The sponsor applies or directs the process.", "Follow permit rules when changing employment."],
  },
  {
    id: 140, slug: "netherlands-student-admission", titleAr: "القبول الجامعي في هولندا للطلاب الدوليين",
    title: "Study in the Netherlands: University Admission Route", type: "scholarship",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "NL",
    organization: "Dutch higher education institutions", degreeLevel: "Bachelor / Master",
    field: "Institution-specific programmes", funding: "تمويل ذاتي أو منحة مستقلة",
    amount: "الرسوم تحددها المؤسسة والجنسية والبرنامج",
    duration: "مدة الدرجة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.studyinnl.org/dutch-education/studies",
    applicationUrl: "https://www.studyinnl.org/dutch-education/studies",
    featured: false,
    overviewAr: "هذا سجل قبول جامعي لا منحة. يوضح Study in NL طريقة البحث، لكن القرار النهائي والوثائق والموعد لدى الجامعة. التمويل يجب أن تبحث عنه منفصلاً.",
    overviewEn: "This is an admission route, not a scholarship. Study in NL helps search programmes, while the university controls admission, documents and deadlines. Funding must be checked separately.",
    eligibilityAr: ["مؤهل يطابق البرنامج.", "إثبات لغة ومتطلبات أكاديمية.", "وثائق وترجمة وفق الجامعة.", "القدرة على الرسوم والمعيشة أو منحة مستقلة."],
    eligibilityEn: ["Qualification matching the programme.", "Language and academic evidence.", "Documents and translations required by the university.", "Funds for fees and living costs or separate funding."],
    benefitsAr: ["قبول جامعي عند نجاح التقييم.", "يمكن للجامعة الراعية بدء إجراء الإقامة إذا انطبق.", "لا يتضمن تمويلاً تلقائياً."],
    benefitsEn: ["University admission if assessed successfully.", "The university may support the residence process where applicable.", "No automatic funding is included."],
    documentsAr: ["شهادة وكشف.", "إثبات لغة.", "سيرة أو portfolio إن طلب.", "جواز وإثبات مالي للتأشيرة."],
    documentsEn: ["Degree and transcripts.", "Language evidence.", "CV or portfolio where required.", "Passport and financial evidence for residence."],
    stepsAr: ["ابحث عن البرنامج.", "افتح صفحة الجامعة.", "قدم عبر Studielink أو البوابة المحددة.", "خطط للتأشيرة والسكن."],
    stepsEn: ["Search for a programme.", "Open the university page.", "Apply through Studielink or the stated portal.", "Plan residence and housing."],
  },

  {
    id: 141, slug: "mext-scholarship-japan", titleAr: "منحة الحكومة اليابانية MEXT",
    title: "Japanese Government (MEXT) Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "JP",
    organization: "Ministry of Education, Culture, Sports, Science and Technology (MEXT)", degreeLevel: "Undergraduate / graduate / research",
    field: "Category-dependent", funding: "منحة حكومية وفق الفئة",
    amount: "بدلات وإعفاءات وفق الدليل السنوي",
    duration: "حسب الفئة والبرنامج",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    applicationUrl: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    featured: true,
    overviewAr: "MEXT مجموعة فئات وليست طلباً موحداً؛ أشهر القنوات ترشيح السفارة أو ترشيح الجامعة. المرحلة والاختبارات واللغة والموعد تختلف، لذلك يجب قراءة دليل الفئة.",
    overviewEn: "MEXT contains several categories rather than one universal application. Common routes are embassy recommendation and university recommendation; level, tests, language and dates vary by category.",
    eligibilityAr: ["فئة عمر ومرحلة وجنسية توافق الدليل.", "مؤهل وسجل دراسي مناسب.", "اختبارات أو مقابلة حسب المسار.", "خطة بحث ومضيف في مسارات الدراسات العليا عند الطلب."],
    eligibilityEn: ["Age, level and nationality matching the guideline.", "Relevant qualification and academic record.", "Tests or interview according to the route.", "Research plan and host where required for graduate routes."],
    benefitsAr: ["إعفاء أو بدل وتذكرة وفق الدليل.", "القيمة والمدة تتغير حسب الفئة.", "الترشيح لا يساوي القبول النهائي."],
    benefitsEn: ["Tuition support, allowance and travel according to the guideline.", "Value and duration vary by category.", "Nomination is not final admission."],
    documentsAr: ["نماذج الفئة.", "شهادات وكشوف.", "خطة بحث أو خطاب دافع.", "إثبات اللغة والتوصيات."],
    documentsEn: ["Category forms.", "Degrees and transcripts.", "Research plan or motivation statement.", "Language evidence and references."],
    stepsAr: ["حدد السفارة أو الجامعة.", "اقرأ دليل الفئة.", "اجتز الفحص أو الاختبار.", "تابع الترشيح والقبول."],
    stepsEn: ["Identify embassy or university route.", "Read the category guideline.", "Complete screening or tests.", "Track nomination and admission."],
  },
  {
    id: 142, slug: "jasso-honors-scholarship-japan", titleAr: "منحة JASSO للطلاب الدوليين المتفوقين",
    title: "JASSO Honors Scholarship for Privately Financed International Students", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "JP",
    organization: "Japan Student Services Organization (JASSO)", degreeLevel: "Higher education",
    field: "Participating Japanese institutions", funding: "دعم للطلاب المقبولين وفق الترشيح",
    amount: "البدل والمدة في القواعد الحالية",
    duration: "وفق الجائزة والترشيح",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.jasso.go.jp/en/ryugaku/scholarship_j/shoreihi/index.html",
    applicationUrl: "https://www.jasso.go.jp/en/ryugaku/scholarship_j/shoreihi/index.html",
    featured: false,
    overviewAr: "JASSO Honors غالباً يمر عبر ترشيح مؤسسة تعليمية للطلاب المقبولين أو المسجلين، وليس طلباً عالمياً مفتوحاً لكل متقدم من الخارج. اسأل الجامعة عن الترشيح والأهلية.",
    overviewEn: "JASSO Honors is generally routed through institutional recommendation for eligible enrolled or admitted students, not one open global application. Ask the institution about nomination and eligibility.",
    eligibilityAr: ["قبول أو تسجيل في مؤسسة مشاركة.", "أداء أكاديمي واحتياج وفق قواعد JASSO.", "إقامة ووضع دراسي يوافقان الشروط.", "عدم الجمع مع دعم متعارض."],
    eligibilityEn: ["Admission or enrollment at a participating institution.", "Academic performance and other JASSO conditions.", "Residence and student status meeting the rules.", "No conflicting support where prohibited."],
    benefitsAr: ["بدل وفق القواعد الحالية.", "الترشيح والمدة بيد المؤسسة.", "ليس تمويلاً كاملاً للرسوم بالضرورة."],
    benefitsEn: ["Allowance under current rules.", "Institution controls nomination and period.", "It is not necessarily full tuition funding."],
    documentsAr: ["قبول أو تسجيل.", "كشف درجات.", "وثائق الدخل أو الوضع إن طلبت.", "نماذج الجامعة."],
    documentsEn: ["Admission or enrollment evidence.", "Academic record.", "Income or status documents where requested.", "University forms."],
    stepsAr: ["احصل على قبول.", "اسأل مكتب الطلبة الدوليين عن JASSO.", "قدم مستندات الترشيح.", "تابع قرار الجامعة."],
    stepsEn: ["Obtain admission.", "Ask the international office about JASSO.", "Submit nomination documents.", "Track the institutional decision."],
  },
  {
    id: 143, slug: "utokyo-peak-admission", titleAr: "قبول برنامج PEAK في جامعة طوكيو",
    title: "University of Tokyo PEAK Undergraduate Admission", type: "scholarship",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "JP",
    organization: "The University of Tokyo", degreeLevel: "Bachelor",
    field: "English-taught liberal arts programmes", funding: "قبول جامعي؛ التمويل منفصل",
    amount: "الرسوم والمنح وفق الجامعة",
    duration: "برنامج بكالوريوس",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.u-tokyo.ac.jp/adm/inbound/en/programs-admissions.html",
    applicationUrl: "https://www.u-tokyo.ac.jp/adm/inbound/en/programs-admissions.html",
    featured: false,
    overviewAr: "PEAK مسار قبول بكالوريوس باللغة الإنجليزية في جامعة طوكيو، وليس منحة بحد ذاته. يفحص المتقدم شروط البرنامج والوثائق والموعد، ثم يبحث عن التمويل الجامعي أو الخارجي منفصلاً.",
    overviewEn: "PEAK is an English-taught undergraduate admission route at the University of Tokyo, not a scholarship itself. Admission documents and deadlines are separate from funding searches.",
    eligibilityAr: ["تعليم ثانوي يوافق شروط PEAK.", "إثبات لغة ووثائق أكاديمية.", "متطلبات الاختبارات أو المقالات للدورة.", "إثبات القدرة المالية أو منحة مستقلة."],
    eligibilityEn: ["Secondary education meeting PEAK rules.", "Language and academic evidence.", "Cycle-specific tests or essays.", "Financial proof or separate funding."],
    benefitsAr: ["القبول في البرنامج عند النجاح.", "المنح والتخفيضات ليست تلقائية.", "التأشيرة وإثبات التمويل منفصلان."],
    benefitsEn: ["Admission if successfully selected.", "Scholarships or reductions are not automatic.", "Visa and financial proof are separate."],
    documentsAr: ["الشهادات وكشوف الدرجات.", "اختبار اللغة.", "مقالات وتوصيات وهوية.", "وثائق مالية عند الطلب."],
    documentsEn: ["Certificates and transcripts.", "Language test.", "Essays, references and identity.", "Financial documents where requested."],
    stepsAr: ["اقرأ دليل PEAK.", "جهز الاختبارات والمقالات.", "قدم في البوابة.", "افحص المنح والتأشيرة بعد القبول."],
    stepsEn: ["Read the PEAK guide.", "Prepare tests and essays.", "Apply through the portal.", "Check funding and visa after admission."],
  },
  {
    id: 144, slug: "japan-student-visa", titleAr: "تأشيرة الطالب اليابانية",
    title: "Japan Student Visa", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "JP",
    organization: "Ministry of Foreign Affairs / Immigration Services Agency of Japan", degreeLevel: "Student residence",
    field: "Japanese educational institution", funding: "تمويل ذاتي أو منحة؛ ليست منحة",
    amount: "رسوم وإثبات مالي وفق القنصلية",
    duration: "حسب شهادة الإقامة والبرنامج",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.mofa.go.jp/j_info/visit/visa/long/visa6.html",
    applicationUrl: "https://www.mofa.go.jp/j_info/visit/visa/index.html",
    featured: true,
    overviewAr: "تأشيرة الطالب اليابانية تتطلب قبولاً وشهادة أهلية إقامة غالباً عبر المؤسسة، ثم طلباً قنصلياً. لا تمثل منحة ولا تسمح بعمل غير مصرح به.",
    overviewEn: "Japan's student visa follows admission and usually a Certificate of Eligibility arranged through the institution, followed by a consular application. It is not a scholarship and work requires permission.",
    eligibilityAr: ["قبول من مؤسسة تعليمية معترف بها.", "شهادة الأهلية عند انطباق الإجراء.", "إثبات مالي وتأمين وهوية.", "التزام بالدراسة وساعات العمل المسموح بها."],
    eligibilityEn: ["Admission from a recognised educational institution.", "Certificate of Eligibility where required.", "Financial, insurance and identity evidence.", "Compliance with study and permitted-work rules."],
    benefitsAr: ["إقامة للدراسة خلال المدة.", "العمل الجزئي يحتاج إذناً وشروطاً.", "التمديد مرتبط بالتسجيل والتقدم الدراسي."],
    benefitsEn: ["Residence for study during the granted period.", "Part-time work requires permission and limits.", "Extension depends on enrolment and academic progress."],
    documentsAr: ["خطاب القبول وCOE.", "جواز ونموذج التأشيرة.", "إثبات المال والسكن والتأمين.", "صور ووثائق القنصلية."],
    documentsEn: ["Admission and COE.", "Passport and visa form.", "Funds, accommodation and insurance evidence.", "Photos and consular documents."],
    stepsAr: ["احصل على القبول.", "نسق COE مع المؤسسة.", "قدم للقنصلية.", "سجل واطلب إذن العمل إن احتجت."],
    stepsEn: ["Obtain admission.", "Coordinate COE with the institution.", "Apply at the consulate.", "Register and request work permission if needed."],
  },
  {
    id: 145, slug: "japan-j-skip", titleAr: "مسار J-Skip للمهنيين ذوي الكفاءة العالية في اليابان",
    title: "Japan J-Skip Highly Skilled Professional Route", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "JP",
    organization: "Immigration Services Agency of Japan", degreeLevel: "Highly skilled professional",
    field: "Advanced academic, technical or business activity", funding: "برعاية نشاط أو صاحب عمل",
    amount: "النقاط والراتب والشروط وفق القاعدة الحالية",
    duration: "وفق وضع الإقامة الممنوح",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.moj.go.jp/isa/applications/resources/nyuukokukanri07_00248.html",
    applicationUrl: "https://www.moj.go.jp/isa/applications/procedures/16-1.html",
    featured: false,
    overviewAr: "J-Skip مسار للمهنيين ذوي الكفاءة العالية ضمن فئات عمل محددة، ويرتبط بمؤهل أو خبرة وراتب وفق القواعد الحالية. يجب تحديد فئة النشاط قبل تقييم الأهلية.",
    overviewEn: "J-Skip is a route for highly skilled professionals in defined activity categories, linked to qualification or experience and salary conditions. Identify the activity category before assessing eligibility.",
    eligibilityAr: ["نشاط أكاديمي أو تقني أو إداري مؤهل.", "مؤهل أو خبرة وراتب يوافقان القاعدة.", "عقد أو جهة مستقبلة في اليابان.", "وثائق الهوية والتمويل والتأمين."],
    eligibilityEn: ["Eligible academic, technical or management activity.", "Qualification or experience and salary meeting current rules.", "Japanese contract or receiving organisation.", "Identity, funds and insurance evidence."],
    benefitsAr: ["إقامة وعمل ضمن النشاط.", "مزايا إقامة قد تختلف عن المسارات الأخرى.", "الإقامة الدائمة ليست تلقائية."],
    benefitsEn: ["Residence and work in the approved activity.", "Residence benefits may differ from other routes.", "Permanent residence is not automatic."],
    documentsAr: ["العقد والوصف الوظيفي.", "المؤهل والخبرة والراتب.", "جواز ونماذج وCOE عند الحاجة.", "تأمين ووثائق الأسرة إن انطبق."],
    documentsEn: ["Contract and role description.", "Qualification, experience and salary evidence.", "Passport, forms and COE where required.", "Insurance and family documents where applicable."],
    stepsAr: ["حدد النشاط والفئة.", "اجمع إثبات الراتب والخبرة.", "تقدم الجهة أو وكيلها للطلب.", "التزم بقيود الإقامة عند تغيير العمل."],
    stepsEn: ["Identify the activity category.", "Collect salary and experience evidence.", "The organisation or representative files as instructed.", "Observe residence rules when changing work."],
  },

  {
    id: 146, slug: "gks-korea-scholarship", titleAr: "منحة الحكومة الكورية GKS",
    title: "Global Korea Scholarship (GKS)", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "KR",
    organization: "National Institute for International Education (NIIED)", degreeLevel: "Undergraduate / graduate",
    field: "Participating Korean universities and fields", funding: "منحة حكومية وفق الدليل",
    amount: "بدلات ومزايا وفق إرشادات السنة",
    duration: "حسب المرحلة وبرنامج اللغة والدرجة",
    deadline: null, deadlineType: "call",
    programUrl: "https://www.niied.go.kr/web/niied/contents/niiedEng/eng_gksDegree",
    applicationUrl: "https://www.studyinkorea.go.kr/",
    featured: true,
    overviewAr: "GKS برنامج حكومي له مسار سفارة ومسار جامعة وفئات للدرجات المختلفة. قائمة الدول والجامعات والوثائق والمواعيد تتغير؛ الدليل الحالي لـNIIED هو المرجع.",
    overviewEn: "GKS is a government programme with embassy and university tracks and different degree categories. Country lists, universities, documents and dates change; the current NIIED guideline controls.",
    eligibilityAr: ["جنسية مؤهلة في الدورة.", "درجة وعمر وسجل دراسي وفق الفئة.", "اختبارات أو لغة ووثائق حسب المسار.", "عدم وجود قيود دراسية سابقة كما ينص الدليل."],
    eligibilityEn: ["Nationality eligible in the cycle.", "Degree, age and academic record under the category.", "Tests, language and documents as required.", "No disqualifying prior-study condition under the guideline."],
    benefitsAr: ["بدل ورسوم وتذكرة أو تدريب حسب الدليل.", "القيمة والمدة لا تعممان بين الفئات.", "الترشيح لا يضمن قبول الجامعة النهائي."],
    benefitsEn: ["Allowance, tuition, travel or training according to the guideline.", "Value and duration differ by category.", "Nomination does not guarantee final university admission."],
    documentsAr: ["شهادات وكشوف.", "مقالات وتوصيات.", "إثبات الجنسية واللغة.", "نماذج السفارة أو الجامعة."],
    documentsEn: ["Degrees and transcripts.", "Essays and references.", "Citizenship and language evidence.", "Embassy or university forms."],
    stepsAr: ["اختر مسار السفارة أو الجامعة.", "اقرأ دليل GKS الحالي.", "قدم للجهة المحددة.", "تابع الترشيح والقبول."],
    stepsEn: ["Choose embassy or university track.", "Read the current GKS guideline.", "Apply to the stated body.", "Track nomination and admission."],
  },
  {
    id: 147, slug: "kaist-international-scholarship", titleAr: "منحة KAIST للطلاب الدوليين",
    title: "KAIST International Student Scholarship", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "KR",
    organization: "KAIST", degreeLevel: "Bachelor / graduate",
    field: "KAIST programmes", funding: "منحة جامعية وفق المرحلة والعرض",
    amount: "الرسوم والبدلات وفق صفحة المرحلة",
    duration: "حسب الدرجة وشروط الاستمرار",
    deadline: null, deadlineType: "call",
    programUrl: "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist",
    applicationUrl: "https://admission.kaist.ac.kr/intl-undergraduate/",
    featured: false,
    overviewAr: "KAIST يقدم دعماً للطلاب الدوليين وفق المرحلة وبرنامج القبول. الشروط والبدلات وطريقة التقييم تختلف بين البكالوريوس والدراسات العليا؛ لا تنقل شروط صفحة إلى أخرى.",
    overviewEn: "KAIST offers international-student support according to degree level and admission programme. Criteria, benefits and evaluation differ between undergraduate and graduate routes.",
    eligibilityAr: ["طلب برنامج KAIST مؤهل.", "مؤهل وسجل أكاديمي ولغة وفق المرحلة.", "استيفاء شروط القبول والمواعيد.", "الاستمرار مرتبط بالأداء واللوائح."],
    eligibilityEn: ["Application to an eligible KAIST programme.", "Degree, academic record and language conditions for the level.", "Admission requirements and deadlines.", "Continuation depends on performance and rules."],
    benefitsAr: ["إعفاء أو بدل وفق العرض.", "المنحة لا تعني أن كل تكاليف السفر والمعيشة مشمولة.", "راجع شروط التجديد."],
    benefitsEn: ["Tuition support or allowance under the offer.", "Travel and all living costs are not automatically covered.", "Check renewal conditions."],
    documentsAr: ["طلب القبول.", "شهادات وكشوف وإثبات لغة.", "مقالات وتوصيات أو portfolio.", "وثائق الهوية."],
    documentsEn: ["Admission application.", "Degrees, transcripts and language evidence.", "Essays, references or portfolio.", "Identity documents."],
    stepsAr: ["حدد مرحلة التقديم.", "اقرأ دليل KAIST.", "قدم للبرنامج والمنحة ضمن الطلب.", "تابع القرار وشروط التسجيل."],
    stepsEn: ["Identify the admission level.", "Read the KAIST guide.", "Apply for admission and support within the stated process.", "Track the decision and enrolment conditions."],
  },
  {
    id: 148, slug: "postech-international-scholarship", titleAr: "منح POSTECH للطلاب الدوليين",
    title: "POSTECH International Student Scholarships", type: "scholarship",
    categoryEn: "Scholarship", categoryAr: "منحة", countryCode: "KR",
    organization: "Pohang University of Science and Technology (POSTECH)", degreeLevel: "Graduate",
    field: "Science and engineering research", funding: "تمويل جامعي/بحثي وفق البرنامج",
    amount: "المزايا في عرض القسم أو الجامعة",
    duration: "حسب الدرجة والتمويل",
    deadline: null, deadlineType: "call",
    programUrl: "https://adm-iu.postech.ac.kr/user/admission/guide/international.do",
    applicationUrl: "https://adm-iu.postech.ac.kr/user/admission/guide/international.do",
    featured: false,
    overviewAr: "تمويل POSTECH مرتبط بقبول الدراسات العليا والقسم والمشرف أو الجهة الممولة. اطلب تفاصيل العرض كتابةً؛ اسم الجامعة وحده لا يثبت قيمة المنحة.",
    overviewEn: "POSTECH graduate funding is linked to admission, department and supervisor or funding source. Request award terms in writing; the university name alone does not establish a stipend.",
    eligibilityAr: ["مؤهل لبرنامج دراسات عليا.", "خلفية بحثية أو أكاديمية مناسبة.", "لغة ووثائق القسم.", "قبول المشرف أو التمويل إن اشترط."],
    eligibilityEn: ["Eligibility for a graduate programme.", "Relevant academic or research background.", "Department language and document requirements.", "Supervisor or funding approval where required."],
    benefitsAr: ["إعفاء أو راتب بحث وفق العرض.", "التمويل والمدة والتجديد يحددها القسم.", "السفر والتأمين غير مضمونين."],
    benefitsEn: ["Tuition support or research stipend according to the offer.", "Department sets duration and renewal.", "Travel and insurance are not guaranteed."],
    documentsAr: ["CV وخطة بحث.", "شهادات وكشوف.", "إثبات لغة وتوصيات.", "مراسلات المشرف إن طلبت."],
    documentsEn: ["CV and research plan.", "Degrees and transcripts.", "Language evidence and references.", "Supervisor correspondence where required."],
    stepsAr: ["اختر مختبراً وبرنامجاً.", "تواصل مع المشرف ببحث مخصص.", "قدم للقبول.", "تحقق من شروط التمويل في خطاب العرض."],
    stepsEn: ["Choose a lab and programme.", "Contact the supervisor with a tailored research note.", "Apply for admission.", "Confirm funding terms in the offer."],
  },
  {
    id: 149, slug: "korea-d2-student-visa", titleAr: "تأشيرة الطالب D-2 في كوريا الجنوبية",
    title: "South Korea D-2 Student Visa", type: "migration",
    categoryEn: "University Admission", categoryAr: "قبول جامعي", countryCode: "KR",
    organization: "Korean immigration authorities and the Korean Visa Portal", degreeLevel: "Student residence",
    field: "Degree study in Korea", funding: "تمويل ذاتي أو منحة؛ ليست منحة",
    amount: "رسوم ووثائق وفق السفارة ونوع D-2",
    duration: "حسب التسجيل والقرار",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.studyinkorea.go.kr/en/plan/visaAndStay.do",
    applicationUrl: "https://www.visa.go.kr/",
    featured: true,
    overviewAr: "D-2 فئة تأشيرات للدراسة الجامعية في كوريا، وتختلف الفئة الفرعية بحسب المستوى. يحتاج الطالب إلى قبول ووثائق مالية وصحية وإجراء السفارة أو بوابة التأشيرة.",
    overviewEn: "D-2 covers Korean degree-study visa categories, with subcategory depending on level. Students need admission, financial and other evidence and must follow embassy or visa-portal instructions.",
    eligibilityAr: ["قبول من مؤسسة كورية.", "إثبات تمويل وهوية.", "وثائق التسجيل والفحص أو التأمين إذا طلبت.", "الالتزام بالتسجيل والعمل المسموح."],
    eligibilityEn: ["Admission from a Korean institution.", "Financial and identity evidence.", "Enrolment, medical or insurance documents where required.", "Compliance with enrolment and permitted work."],
    benefitsAr: ["إقامة للدراسة في البرنامج.", "العمل الجزئي يحتاج شروطاً وإبلاغاً.", "التمديد مرتبط بالتسجيل والتقدم."],
    benefitsEn: ["Residence to study in the programme.", "Part-time work requires conditions and reporting.", "Extension depends on enrolment and progress."],
    documentsAr: ["خطاب القبول.", "جواز ونماذج التأشيرة.", "إثبات التمويل والسكن.", "وثائق الجامعة والسفارة."],
    documentsEn: ["Admission letter.", "Passport and visa forms.", "Funds and accommodation evidence.", "University and embassy documents."],
    stepsAr: ["احصل على القبول.", "حدد فئة D-2.", "قدم عبر السفارة أو البوابة.", "استكمل التسجيل بعد الوصول."],
    stepsEn: ["Obtain admission.", "Identify the D-2 subcategory.", "Apply through the embassy or portal.", "Complete registration after arrival."],
  },
  {
    id: 150, slug: "korea-e7-work-visa", titleAr: "تأشيرة E-7 للعمل المتخصص في كوريا الجنوبية",
    title: "South Korea E-7 Specially Designated Activities", type: "migration",
    categoryEn: "Work Permit", categoryAr: "تصريح عمل", countryCode: "KR",
    organization: "Korean immigration authorities / HiKorea", degreeLevel: "Professional",
    field: "Designated skilled occupations", funding: "برعاية صاحب عمل",
    amount: "الراتب والمهنة والشروط حسب الفئة الحالية",
    duration: "حسب عقد العمل وقرار الإقامة",
    deadline: null, deadlineType: "rolling",
    programUrl: "https://www.hikorea.go.kr/Main.pt",
    applicationUrl: "https://www.hikorea.go.kr/",
    featured: false,
    overviewAr: "E-7 مجموعة فئات عمل للمهن المتخصصة، وليست تأشيرة واحدة لكل وظيفة. يحتاج المسار عادةً إلى صاحب عمل وعقد ومؤهل أو خبرة توافق الفئة، وتختلف المستندات والراتب.",
    overviewEn: "E-7 covers several skilled-work categories rather than one visa for every job. The route generally involves an employer, contract and qualification or experience matching the category.",
    eligibilityAr: ["مهنة ضمن قائمة E-7 الحالية.", "عرض وعقد من صاحب عمل مؤهل.", "مؤهل أو خبرة وراتب يوافق الفئة.", "موافقة الهجرة ووثائق الشركة."],
    eligibilityEn: ["Occupation on the current E-7 list.", "Offer and contract from a qualifying employer.", "Qualification or experience and salary matching the category.", "Immigration approval and company documents."],
    benefitsAr: ["العمل لدى صاحب العمل والفئة الموافق عليها.", "تغيير الوظيفة يحتاج إذناً أو طلباً مناسباً.", "الإقامة الدائمة ليست تلقائية."],
    benefitsEn: ["Work for the employer and category approved.", "Changing employment may require permission or a new filing.", "Permanent residence is not automatic."],
    documentsAr: ["العقد ووصف الوظيفة.", "المؤهل والخبرة.", "جواز ونماذج وصور.", "سجل الشركة ووثائق الهجرة."],
    documentsEn: ["Contract and job description.", "Qualification and experience.", "Passport, forms and photos.", "Company and immigration documents."],
    stepsAr: ["حدد فئة E-7.", "تحقق من المهنة والراتب.", "ينسق صاحب العمل الطلب.", "لا تبدأ العمل قبل الموافقة."],
    stepsEn: ["Identify the E-7 category.", "Check occupation and salary.", "Coordinate the filing with the employer.", "Do not start work before approval."],
  },
  */
  


const countryByCode = new Map(countries.map((country) => [country.code, country]));

export const opportunities: LocalOpportunity[] = specs.map((spec) => {
  const country = countryByCode.get(spec.countryCode)!;
  return {
    ...spec,
    countryName: country.name,
    countryNameAr: country.nameAr,
    flag: country.flag,
    category: { ar: spec.categoryAr, en: spec.categoryEn },
    overview: { ar: spec.overviewAr, en: spec.overviewEn },
    financialBenefits: { ar: spec.benefitsAr, en: spec.benefitsEn },
    eligibilityCriteria: { ar: spec.eligibilityAr, en: spec.eligibilityEn },
    requiredDocuments: { ar: spec.documentsAr, en: spec.documentsEn },
    applicationSteps: { ar: spec.stepsAr, en: spec.stepsEn },
  };
});

export const localCountries = countries.map((country) => ({
  ...country,
  opportunityCount: opportunities.filter((item) => item.countryCode === country.code).length,
  scholarshipCount: opportunities.filter((item) => item.countryCode === country.code && item.type === "scholarship").length,
  migrationCount: opportunities.filter((item) => item.countryCode === country.code && item.type === "migration").length,
}));

export function getLocalOpportunity(id: number) {
  return opportunities.find((opportunity) => opportunity.id === id);
}

export function getLocalCountry(code: string) {
  const country = localCountries.find((item) => item.code === code.toUpperCase());
  if (!country) return undefined;
  return {
    ...country,
    description: `دليل رسمي للمنح والقبول ومسارات العمل في ${country.nameAr}.`,
    opportunities: opportunities.filter((item) => item.countryCode === country.code),
  };
}
