/**
 * Copy for the corporate site redesign (Canva "WA+CRAFTコーポレートサイト"), in
 * Japanese (`default`) and English (`en`). The home page shows every block as one
 * long page; each header menu page reuses the blocks that belong to it.
 * Images live under /public/assets/img/about.
 */

const IMG = "/assets/img/about";

const COMPANY = {
  name: "Wa+Craft Co., Ltd.",
  address: "15 Ngo Thi Si Street, Ngu Hanh Son Ward, Da Nang City, Vietnam",
  registration: "0402324942",
  capital: "500,000,000 VND",
  phoneJp: "+81 70 9103 1967",
  phoneVn: "+84 91 723 1967",
  email: "nomoto-t@wacraft-jp.com",
};

const ja = {
  nav: {
    recruitment: "人材紹介・採用支援",
    consulting: "コンサルティング",
    "sales-crm": "営業・CRM支援",
    works: "事例",
    about: "会社案内",
    blog: "ブログ",
    contact: "お問い合わせ",
    lang: "English",
  },
  hero: {
    eyebrow: "WA+CRAFT · DA NANG, VIETNAM",
    title: ["人と事業の可能性を、", "日本とベトナムから。"],
    lead:
      "ベトナム人材の採用支援から、営業の仕組みづくり、CRM・業務改善まで。WA+CRAFTは、お客様の課題を共に整理し、必要な人と仕組みを組み合わせて、実行を支えます。",
    tags: ["中心事業 01 · ベトナム人材紹介・採用支援", "中心事業 02 · 事業・業務コンサルティング"],
    ctas: [
      { label: "人材採用について相談する", page: "recruitment" },
      { label: "事業・業務について相談する", page: "consulting" },
    ],
    image: `${IMG}/hahoangmedia-39 (1).jpg`,
    caption: "拠点のあるベトナム・ダナン（イメージ）",
  },
  statement: {
    eyebrow: "私たちの想い",
    title: "人と企業の未来を、ともにつくる。",
    paragraphs: [
      "日本企業が直面する人材不足と、変化する事業環境。そして、学んだ知識や意欲を活かし、より良い将来を築こうとするベトナムの若者たち。",
      "私たちは、双方の可能性をつなぎ、企業の成長と、一人ひとりのキャリアがともに育つ機会をつくります。",
      "技術の進歩は、言葉の壁をこれまで以上に低くし、伝えたい想いや知識が、国境を越えて届く未来を開いていく。私たちは、そう信じています。",
    ],
    link: { label: "私たちの考え方", page: "about" },
  },
  challenges: {
    eyebrow: "YOUR CHALLENGES",
    title: "こんなお困りごとはありませんか？",
    items: [
      { text: "日本人だけでは、必要な人材を十分に採用できない。", label: "人材紹介・採用支援へ", page: "recruitment" },
      { text: "外国人材を採用したいが、何から準備すればよいかわからない。", label: "人材紹介・採用支援へ", page: "recruitment" },
      { text: "見込み顧客を増やしたいが、営業の手が足りない。", label: "営業・プロモーション支援へ", page: "sales-crm" },
      { text: "顧客情報や案件の進捗が担当者ごとに分かれている。", label: "CRM・業務改善支援へ", page: "sales-crm" },
      { text: "AIや外部人材を活用したいが、何から始めればよいかわからない。", label: "事業・業務コンサルティングへ", page: "consulting" },
      { text: "業務が属人化していて、引き継ぎや拡大が難しい。", label: "事業・業務コンサルティングへ", page: "consulting" },
    ],
  },
  recruitment: {
    eyebrow: "CORE BUSINESS 01 / 人材紹介・採用支援",
    title: "企業の未来と、働く人の未来を、ともに考える採用を。",
    lead:
      "私たちは、企業が求める人材像と、候補者が描く将来の双方を理解することを大切にしています。仕事内容、職場環境、働き方、入社後に期待される役割を丁寧に共有し、納得のある採用につなげます。日本語力や専門知識に加え、仕事への向き合い方、学ぶ姿勢、日本で働くことへの理解にも目を向け、企業と人材が長く成長できる関係を目指します。",
    image: `${IMG}/tuydung.jpg`,
    caption: "候補者との面談・相互理解（イメージ）",
    cards: [
      {
        title: "紹介対象として想定する人材",
        list: [
          "日本語や理工系などを学ぶ大学卒業予定者・卒業者",
          "日本での就業経験があるベトナム人材",
          "現在日本で働いているベトナム人材",
        ],
      },
      {
        title: "主な支援内容",
        list: [
          "採用目的と求人要件の整理",
          "候補者の希望・経験・将来像の確認",
          "仕事内容・職場環境・期待する役割の事前共有",
          "選考や相互理解の支援",
          "受入準備に関する相談",
        ],
      },
    ],
    note: {
      title: "教育への取り組み",
      text: "日本語や専門分野での学び、日本での就業理解、仕事への向き合い方、継続して学ぶ姿勢を大切にした教育プログラムを準備しています。",
    },
    cta: "採用について相談する",
  },
  consulting: {
    eyebrow: "CORE BUSINESS 02 / 事業・業務コンサルティング",
    title: "課題を整理し、実行できる計画へ。",
    lead:
      "人材、営業、日々の業務は互いにつながっています。WA+CRAFTは、お客様の現状と目指す姿を確認し、優先して取り組む課題と実行方法を整理します。計画づくりで終わらせず、導入・運用まで一緒に進めます。",
    image: `${IMG}/kdoanh.png`,
    caption: "現状と目指す姿を、現場の言葉で整理（イメージ）",
    cards: [
      {
        title: "主な相談テーマ",
        list: [
          "営業活動の立ち上げと改善",
          "顧客管理と案件管理",
          "業務の属人化の解消",
          "社内人材と外部人材の役割整理",
          "AI・ITツールの活用",
          "日々の業務フローの見直し",
        ],
      },
      {
        blocks: [
          {
            title: "提供内容の例",
            text: "課題整理、営業計画、業務フロー、CRMの運用ルールなど。具体的な支援範囲は、ご相談内容に合わせて個別に決めます。",
          },
          {
            title: "支援の流れ",
            text: "現状の確認 → 課題と優先順位の整理 → 実行計画の作成 → 導入・運用支援 → 振り返りと改善",
          },
        ],
      },
    ],
    cta: "事業・業務について相談する",
  },
  sales: {
    eyebrow: "EXECUTION SERVICE 01 / 営業・プロモーション支援",
    title: "見込み顧客との出会いから、商談につながる関係づくりまで。",
    lead: "リード獲得のための調査やアプローチと、SNSなどの情報発信を連動させ、継続的な顧客対応につなげます。",
    image: `${IMG}/about-8.webp`,
    caption: "日々の営業・対応を仕組みで支える（イメージ）",
    steps: [
      { tag: "01 / FIND", title: "顧客を見つける", text: "市場・企業調査、ターゲット設定、営業リスト作成、初期アプローチを支援します。" },
      { tag: "02 / BUILD TRUST", title: "興味と信頼を育てる", text: "営業資料、Webサイト・LP、SNS運用、記事・動画制作、プロモーションを支援します。" },
      { tag: "03 / FOLLOW THROUGH", title: "商談と継続対応につなぐ", text: "問い合わせ対応、日程調整、顧客フォロー、CRMでの情報管理を支援します。" },
    ],
    related: {
      label: "関連する実行サービス：",
      text: "Web支援、SNS運用、動画制作、EC運営支援、BPO。必要な手段を課題に合わせて組み合わせます。",
      link: "実行サービスの詳細を見る",
    },
  },
  crm: {
    eyebrow: "EXECUTION SERVICE 02 / CRM・業務改善支援",
    title: "顧客と案件の情報を、チームで使える仕組みに。",
    lead:
      "顧客情報や案件の進捗が担当者ごとに分かれていると、対応漏れや引継ぎの負担につながります。WA+CRAFTは、現場の業務に合わせたCRMの導入・運用支援を通じて、情報共有と継続的な顧客対応を支えます。単なる入力代行ではなく、業務に合う仕組みをつくり、運用を支えます。",
    image: `${IMG}/crm.jpg`,
    list: [
      "業務フローと管理項目の整理",
      "CRMの導入・運用支援、顧客情報と案件進捗の共有",
      "運用ルールづくり",
      "データ整理と定型業務・BPOの支援",
      "AIや自動化を活用した業務改善",
    ],
    cta: "営業・CRMについて相談する",
  },
  works: {
    eyebrow: "WORK / 取り組み・導入事例",
    title: "現場の業務に合わせた取り組み",
    items: [
      {
        client: "ダナンの不動産仲介会社",
        title: "不動産仲介業務に合わせたCRMサービスの提供を開始。",
        text: "顧客情報や案件の進捗をチームで共有するため、不動産仲介の現場に合わせたCRMサービスを提供しています。業務の進め方を確認し、日々の運用に組み込むところまで支援します。",
        image: `${IMG}/where-is-ai-used-1024x683.jpeg`,
      },
    ],
    more: "そのほかの取り組みは、順次ご紹介します。",
  },
  philosophy: {
    eyebrow: "私たちの考え方",
    title: "言葉を越えて、可能性をつなぐ。",
    paragraphs: [
      "AIをはじめとする技術の進歩によって、言葉の違いによる行き違いや、伝えきれなかった想いが減り、人と企業が国境を越えて協働できる機会は、さらに広がっていくと私たちは考えています。",
      "伝えきれなかった考えが伝わり、出会えなかった才能が出会う。その可能性を、企業と働く人の新たな挑戦につなげていきます。",
      "大切にするのは、互いの文化や価値観を尊重し、仕事への期待と将来への想いを丁寧に理解すること。採用の先にある活躍と成長を見据え、必要な学びと仕組みづくりを支えます。",
      "私たちは、AIを日々の仕事に活用するとともに、AIが社会や仕事にもたらす変化を捉え、人材・営業・業務の課題に応じた解決策を考え、実行します。",
    ],
    closing: ["日本とベトナムの人々が、ともに可能性を広げられる未来へ。", "WA+CRAFTは、誠実な仕事の積み重ねで貢献します。"],
    values: [
      { title: "相互理解", text: "文化や価値観を尊重し、企業と働く人の期待や想いを丁寧に理解します。" },
      { title: "ともに成長", text: "企業の事業成長と、一人ひとりの学びやキャリアにつながる選択を大切にします。" },
      { title: "変化への対応", text: "技術や社会の変化を捉え、必要な知識を学び、より良い方法を考え続けます。" },
      { title: "誠実な実行", text: "現場を理解し、一つひとつの仕事に責任を持って、提案から実行・改善まで取り組みます。" },
    ],
  },
  company: {
    eyebrow: "ABOUT US",
    title: "会社案内",
    image: `${IMG}/hahoangmedia-29 (1).jpg`,
    caption: "お客様との打ち合わせ風景（イメージ）",
    message: {
      heading: "代表メッセージ",
      name: "野本 享彦",
      role: "代表",
      paragraphs: [
        "ベトナム・ダナンでの経験と、不動産業務への理解を踏まえ、企業が抱える課題を現場の言葉で捉えることを大切にしています。",
        "日本企業とベトナム人材の間に立ち、双方の期待や働き方を丁寧に確かめながら、納得して進められる関係をつくっていきたいと考えています。事業の相談にも、実行の段階まで責任を持って向き合います。",
      ],
    },
    tableTitle: "会社概要",
    rows: [
      ["会社名", "Wa+Craft 有限会社"],
      ["所在地", COMPANY.address],
      ["代表者", "野本 享彦"],
      ["企業登録番号", `${COMPANY.registration}（ダナン市計画投資局）`],
      ["資本金", COMPANY.capital],
      ["連絡先", `日本：${COMPANY.phoneJp}／ベトナム：${COMPANY.phoneVn}`],
      ["メール", COMPANY.email],
      ["事業内容", "ベトナム人材紹介・採用支援、事業・業務コンサルティング、営業・プロモーション支援、CRM・業務改善支援"],
    ],
  },
  process: {
    eyebrow: "PROCESS",
    title: "ご相談から支援開始まで",
    lead: "ご相談内容を伺い、支援内容や役割をすり合わせながら進めます。",
    steps: ["お問い合わせ", "初回ヒアリング", "支援内容・役割・費用の提案", "合意・契約", "支援開始", "振り返りと改善"],
  },
  contact: {
    eyebrow: "CONTACT",
    title: ["まずは、今のお困りごとを", "お聞かせください。"],
    text: "採用したい人材がまだ明確でない場合や、どの業務から改善すべきか迷っている場合も、ご相談ください。お話を伺い、課題と進め方を一緒に整理します。",
    button: "お問い合わせフォームへ",
    or: "メールでのご相談",
  },
  pages: {
    recruitment: { eyebrow: "RECRUITMENT", title: "人材紹介・採用支援" },
    consulting: { eyebrow: "CONSULTING", title: "事業・業務コンサルティング" },
    "sales-crm": { eyebrow: "SALES & CRM", title: "営業・CRM支援" },
    works: { eyebrow: "WORKS", title: "事例" },
    about: { eyebrow: "ABOUT US", title: "会社案内" },
  },
};

const en = {
  nav: {
    recruitment: "Recruitment",
    consulting: "Consulting",
    "sales-crm": "Sales & CRM",
    works: "Works",
    about: "About",
    blog: "Blog",
    contact: "Contact",
    lang: "日本語",
  },
  hero: {
    eyebrow: "WA+CRAFT · DA NANG, VIETNAM",
    title: ["Unlocking the potential", "of people and business,", "from Japan and Vietnam."],
    lead:
      "From recruiting Vietnamese talent to building sales systems, CRM and process improvement, WA+CRAFT works through your challenges with you, then brings together the people and systems needed to get things done.",
    tags: ["Core business 01 · Vietnamese talent & recruitment", "Core business 02 · Business & operations consulting"],
    ctas: [
      { label: "Talk to us about hiring", page: "recruitment" },
      { label: "Talk to us about your business", page: "consulting" },
    ],
    image: `${IMG}/hahoangmedia-39 (1).jpg`,
    caption: "Da Nang, Vietnam, where we are based (image)",
  },
  statement: {
    eyebrow: "OUR PURPOSE",
    title: "Building the future of people and companies, together.",
    paragraphs: [
      "Japanese companies face talent shortages and a changing business environment. Meanwhile, young Vietnamese people want to put what they have learned to work and build a better future.",
      "We connect the potential on both sides, creating opportunities for companies to grow and for each person's career to grow with them.",
      "Technology keeps lowering the language barrier, opening a future where ideas and knowledge reach across borders. That is what we believe.",
    ],
    link: { label: "Our philosophy", page: "about" },
  },
  challenges: {
    eyebrow: "YOUR CHALLENGES",
    title: "Do any of these sound familiar?",
    items: [
      { text: "We cannot hire enough of the people we need in Japan alone.", label: "Recruitment support", page: "recruitment" },
      { text: "We want to hire international talent but don't know where to start.", label: "Recruitment support", page: "recruitment" },
      { text: "We want more prospects, but our sales team is stretched thin.", label: "Sales & promotion support", page: "sales-crm" },
      { text: "Customer data and deal progress are scattered across individual staff.", label: "CRM & process improvement", page: "sales-crm" },
      { text: "We want to use AI or outside talent, but don't know how to begin.", label: "Business & operations consulting", page: "consulting" },
      { text: "Work depends on specific people, making handovers and growth hard.", label: "Business & operations consulting", page: "consulting" },
    ],
  },
  recruitment: {
    eyebrow: "CORE BUSINESS 01 / RECRUITMENT",
    title: "Hiring that considers the future of the company and the person.",
    lead:
      "We work to understand both the profile a company is looking for and the future a candidate has in mind. By sharing the job, the workplace, ways of working and the role expected after joining, we lead to hires both sides are confident in. Beyond Japanese ability and expertise, we look at attitude to work, willingness to learn and understanding of working in Japan, aiming for relationships in which company and employee grow together for the long term.",
    image: `${IMG}/tuydung.jpg`,
    caption: "Interviews and mutual understanding with candidates (image)",
    cards: [
      {
        title: "Candidates we introduce",
        list: [
          "Graduates and soon-to-be graduates studying Japanese, science or engineering",
          "Vietnamese professionals with work experience in Japan",
          "Vietnamese professionals currently working in Japan",
        ],
      },
      {
        title: "What we support",
        list: [
          "Clarifying hiring goals and job requirements",
          "Understanding candidates' wishes, experience and goals",
          "Sharing the job, workplace and expected role in advance",
          "Supporting selection and mutual understanding",
          "Advice on preparing to welcome new hires",
        ],
      },
    ],
    note: {
      title: "Education initiative",
      text: "We are preparing a training program focused on Japanese and specialist study, understanding of work in Japan, professional attitude and continuous learning.",
    },
    cta: "Talk to us about hiring",
  },
  consulting: {
    eyebrow: "CORE BUSINESS 02 / BUSINESS & OPERATIONS CONSULTING",
    title: "From scattered challenges to a plan you can carry out.",
    lead:
      "People, sales and daily operations are all connected. WA+CRAFT reviews where you are now and where you want to be, then sets out which challenges to tackle first and how. We don't stop at the plan: we stay with you through rollout and operation.",
    image: `${IMG}/kdoanh.png`,
    caption: "Mapping the current state and goals in everyday language (image)",
    cards: [
      {
        title: "Typical topics",
        list: [
          "Launching and improving sales activity",
          "Customer and deal management",
          "Reducing dependence on specific staff",
          "Defining roles for in-house and external talent",
          "Using AI and IT tools",
          "Reviewing daily workflows",
        ],
      },
      {
        blocks: [
          {
            title: "What we deliver",
            text: "Issue mapping, sales plans, workflows, CRM operating rules and more. The exact scope is agreed case by case to fit your needs.",
          },
          {
            title: "How we work",
            text: "Review the current state → Prioritise the challenges → Build an action plan → Support rollout and operation → Review and improve",
          },
        ],
      },
    ],
    cta: "Talk to us about your business",
  },
  sales: {
    eyebrow: "EXECUTION SERVICE 01 / SALES & PROMOTION",
    title: "From first contact with prospects to relationships that lead to deals.",
    lead: "We combine research and outreach for lead generation with social media and other content, turning them into ongoing customer engagement.",
    image: `${IMG}/about-8.webp`,
    caption: "Supporting daily sales and follow-up with clear systems (image)",
    steps: [
      { tag: "01 / FIND", title: "Find customers", text: "Market and company research, targeting, prospect lists and first outreach." },
      { tag: "02 / BUILD TRUST", title: "Build interest and trust", text: "Sales materials, websites and landing pages, social media, articles, video and promotion." },
      { tag: "03 / FOLLOW THROUGH", title: "Turn it into deals", text: "Inquiry handling, scheduling, customer follow-up and CRM data management." },
    ],
    related: {
      label: "Related execution services:",
      text: "Web support, social media, video production, e-commerce operations and BPO, combined to fit the challenge.",
      link: "See execution services in detail",
    },
  },
  crm: {
    eyebrow: "EXECUTION SERVICE 02 / CRM & PROCESS IMPROVEMENT",
    title: "Turning customer and deal data into a system the whole team can use.",
    lead:
      "When customer information and deal progress sit with individual staff, follow-ups get missed and handovers become a burden. WA+CRAFT supports CRM rollout and operation tailored to how your team actually works, so information is shared and customers are looked after consistently. We don't just enter data: we build a system that fits your work and help you run it.",
    image: `${IMG}/crm.jpg`,
    list: [
      "Mapping workflows and the data to manage",
      "CRM rollout and operation; sharing customer data and deal progress",
      "Defining operating rules",
      "Data cleanup, routine tasks and BPO support",
      "Process improvement with AI and automation",
    ],
    cta: "Talk to us about sales & CRM",
  },
  works: {
    eyebrow: "WORK / PROJECTS & CASE STUDIES",
    title: "Work shaped around real operations",
    items: [
      {
        client: "Real estate agency, Da Nang",
        title: "Launched a CRM service tailored to real estate brokerage.",
        text: "To help the team share customer information and deal progress, we provide a CRM service built around how a real estate agency works, from reviewing their process to embedding it in daily operations.",
        image: `${IMG}/where-is-ai-used-1024x683.jpeg`,
      },
    ],
    more: "More projects will be added here.",
  },
  philosophy: {
    eyebrow: "OUR PHILOSOPHY",
    title: "Connecting potential beyond language.",
    paragraphs: [
      "With AI and other advances, misunderstandings caused by language and ideas that never got across are fading, and we believe the chances for people and companies to work together across borders will keep growing.",
      "Ideas that once went unspoken get through, and talent that would never have met finds each other. We turn that potential into new challenges for companies and the people who work in them.",
      "What matters to us is respecting each other's culture and values, and carefully understanding expectations for the work and hopes for the future. Looking beyond the hire to success and growth, we support the learning and systems needed.",
      "We use AI in our daily work, follow the changes it brings to society and work, and design and carry out solutions for challenges in people, sales and operations.",
    ],
    closing: ["Toward a future where people in Japan and Vietnam grow their potential together.", "WA+CRAFT contributes through honest work, done well, day after day."],
    values: [
      { title: "Mutual understanding", text: "We respect culture and values, and carefully understand the expectations of companies and the people who work for them." },
      { title: "Growing together", text: "We value choices that lead to business growth and to each person's learning and career." },
      { title: "Adapting to change", text: "We follow changes in technology and society, learn what is needed and keep looking for better ways." },
      { title: "Honest execution", text: "We understand the front line and take responsibility for every task, from proposal to execution and improvement." },
    ],
  },
  company: {
    eyebrow: "ABOUT US",
    title: "Company",
    image: `${IMG}/hahoangmedia-29 (1).jpg`,
    caption: "Meeting with a client (image)",
    message: {
      heading: "Message from our representative",
      name: "T. Nomoto",
      role: "Representative",
      paragraphs: [
        "Drawing on my experience in Da Nang, Vietnam, and an understanding of the real estate business, I put weight on describing the challenges companies face in the language of the front line.",
        "Standing between Japanese companies and Vietnamese talent, I want to build relationships both sides can move forward with confidence, carefully checking each side's expectations and ways of working. When we take on a business challenge, we stay responsible all the way through to execution.",
      ],
    },
    tableTitle: "Company overview",
    rows: [
      ["Company name", COMPANY.name],
      ["Address", COMPANY.address],
      ["Representative", "T. Nomoto"],
      ["Registration no.", `${COMPANY.registration} (Da Nang Department of Planning and Investment)`],
      ["Charter capital", COMPANY.capital],
      ["Phone", `Japan: ${COMPANY.phoneJp} / Vietnam: ${COMPANY.phoneVn}`],
      ["Email", COMPANY.email],
      ["Business", "Vietnamese talent introduction and recruitment support, business and operations consulting, sales and promotion support, CRM and process improvement"],
    ],
  },
  process: {
    eyebrow: "PROCESS",
    title: "From first inquiry to getting started",
    lead: "We listen to your needs and agree on scope and roles together as we go.",
    steps: ["Inquiry", "First consultation", "Proposal: scope, roles and fees", "Agreement and contract", "Support begins", "Review and improve"],
  },
  contact: {
    eyebrow: "CONTACT",
    title: ["Start by telling us", "what you're facing."],
    text: "Even if you're not yet sure who you want to hire, or which part of your operations to improve first, get in touch. We'll listen and work out the challenges and next steps with you.",
    button: "Go to the contact form",
    or: "Or email us",
  },
  pages: {
    recruitment: { eyebrow: "RECRUITMENT", title: "Vietnamese Talent & Recruitment" },
    consulting: { eyebrow: "CONSULTING", title: "Business & Operations Consulting" },
    "sales-crm": { eyebrow: "SALES & CRM", title: "Sales & CRM Support" },
    works: { eyebrow: "WORKS", title: "Works" },
    about: { eyebrow: "ABOUT US", title: "About WA+CRAFT" },
  },
};

export const COMPANY_EMAIL = COMPANY.email;

export function corporateCopy(locale = "default") {
  return locale === "en" ? en : ja;
}
