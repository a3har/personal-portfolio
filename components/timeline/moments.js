import Icons from "@/components/Icons"

const A = ({ href, children }) => (
  <a
    className="relative z-10 border-b-2 border-yellow-500 hover:bg-yellow-100 dark:hover:bg-yellow-900"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
)

/**
 * Newest first. Each moment takes:
 *   type    "work" or "life", used by the filter
 *   title   text or JSX
 *   Icon    a logo from components/Icons, or `emoji` when there is no logo
 *   text    one paragraph, or `points` for a list
 *   photo   { src, alt }. Put the file in public/timeline and set
 *           src to "/timeline/<file>". While src is missing, a placeholder
 *           shows in development and preview builds, and nothing shows live.
 */
export const YEARS = [
  {
    year: 2026,
    summary:
      "Outmarket hits an inflection point with explosive growth, raising Series A and then a Series B four months later.",
    moments: [
      {
        type: "work",
        emoji: "🚀",
        title: (
          <>
            Helped launch{" "}
            <A href="https://outmarket.ai/blog/meet-outmarket-lite-an-ai-jump-start-for-any-agency">
              Outmarket Lite
            </A>
          </>
        ),
        text:
          "Opened up a fully self-serve version of the app so agencies can sign up directly from the website, when getting started used to be a manual effort. Nobody else in this space does that.",
      },
      {
        type: "work",
        Icon: Icons.Outmarket,
        title: (
          <>
            <A href="https://outmarket.ai">Outmarket AI</A> raises{" "}
            <A href="https://outmarket.ai/blog/outmarket-raises-34.5-million-series-b-four-months-after-our-series-a">
              $34.5M in Series B
            </A>{" "}
            led by SignalFire
          </>
        ),
        points: [
          "Four months after Series A, agencies adopted Outmarket fast enough that we raised again to build with them.",
          "More than 300 agencies and 10,000 users, including more than a quarter of the top 100 US brokers.",
        ],
      },
      {
        type: "work",
        Icon: Icons.Outmarket,
        title: (
          <>
            <A href="https://outmarket.ai">Outmarket AI</A> raises{" "}
            <A href="https://outmarket.ai/blog/why-we-bet-on-insurance-and-why-the-industry-bet-on-us">
              $17M in Series A
            </A>{" "}
            to accelerate product development
          </>
        ),
        points: [
          "Over 250 insurance agencies start trusting us with running some of their most critical day to day workflows",
          "Expanded our reach through developing multiple partner channels across the insurance ecosystem.",
        ],
      },
    ],
  },
  {
    year: 2025,
    summary:
      "A year of major platform bets at Outmarket and the best personal milestone yet.",
    moments: [
      {
        type: "life",
        emoji: "👶",
        title: "Welcomed my son, Idris",
        text: "Became a dad, the most meaningful milestone of the year.",
        photo: { alt: "Azhar with Idris" },
      },
      {
        type: "work",
        emoji: "🏗️",
        title: "Built self-serve product infrastructure",
        points: [
          "Led the shift from a manually serviced product to self-serve onboarding for clients.",
          "Architected scalable billing systems, user management, and internal tooling to support a growing single-tenant architecture.",
        ],
      },
      {
        type: "work",
        emoji: "🤖",
        title: "Built AI workflow automation tools",
        text:
          "Built tools that simplify complex, industry-specific processes for insurance professionals.",
      },
    ],
  },
  {
    year: 2024,
    moments: [
      {
        type: "work",
        Icon: Icons.Outmarket,
        title: (
          <>
            Joined <A href="https://outmarket.ai">Outmarket AI</A>
          </>
        ),
        points: [
          <>
            Hired as engineer #3 at Outmarket, led by industry veterans{" "}
            <A href="https://www.linkedin.com/in/vishalsankhla/">
              Vishal Sankhla
            </A>{" "}
            and{" "}
            <A href="https://www.linkedin.com/in/anshujain/?skipRedirect=true">
              Anshu Jain
            </A>
          </>,
          "Co-led all UI development at Outmarket, owning design quality and frontend architecture as the product and team scaled.",
          "Started developing cross-platform applications using Flutter for the first time.",
        ],
      },
      {
        type: "work",
        emoji: "⚛️",
        title: "Migrated frontend from Flutter to React",
      },
    ],
  },
  {
    year: 2023,
    summary:
      "A year of experimentations at work, getting married to the love of my life, and discovering how AI changed how I work.",
    moments: [
      {
        type: "life",
        emoji: "💍",
        title: "Tied the knot and got married to the love of my life.",
        photo: { alt: "Our wedding day" },
      },
      {
        type: "work",
        Icon: Icons.Zella,
        title: <A href="https://zella.ai/">Zella AI: The AI Gateway</A>,
        points: [
          "Led the development of a robust AI gateway tool.",
          "Ensured seamless AI integrations and operations.",
        ],
      },
      {
        type: "work",
        Icon: Icons.Checkout,
        title: (
          <>
            Shopify Plugin:{" "}
            <A href="https://apps.shopify.com/future-ai-custom-discounts">
              Checkout Sections & Upsell AI
            </A>
          </>
        ),
        points: [
          "Developed a customizable, AI-powered Shopify plugin.",
          "Enhanced checkout experience to boost merchant's AoV.",
          "Introduced advanced discount options to protect revenue.",
        ],
      },
      {
        type: "work",
        emoji: "🤖",
        title: "Workplace Assistant",
        points: [
          "Created a workplace assistant that makes use of LLMs.",
          "Streamlined communication between colleagues by providing AI-driven responses.",
        ],
      },
      {
        type: "work",
        emoji: "📊",
        title: "PM Insight Tool",
        points: [
          "Developed an insight tool for project managers.",
          "Identified potential new features and current customer pain points.",
        ],
      },
      {
        type: "work",
        emoji: "💬",
        title: "Chat with Files",
        points: [
          "Developed an interactive tool for digital files like PDFs.",
          "Enhanced user interaction and engagement.",
        ],
      },
      {
        type: "work",
        emoji: "📦",
        title: "Shopify Plugin: Inventory Planning & Forecasting",
        points: [
          "Developed an AI-powered Shopify plugin for inventory planning.",
          "Enabled forecasting of replenishments based on Shopify inventory data.",
        ],
      },
    ],
  },
  {
    year: 2022,
    moments: [
      {
        type: "work",
        emoji: "🧑‍🔬",
        title: "Promoted to Senior Engineer",
        points: [
          "Increasing AoV for Shopify merchants through checkout funnels.",
          "Successfully interviewed and hired 2 high-performing Software Engineers.",
        ],
      },
      {
        type: "work",
        emoji: "📱",
        title: (
          <>
            Took ownership of{" "}
            <A href="https://apps.shopify.com/otis-pwa-push-notifications">
              PWA Mobile App & Notifications
            </A>
          </>
        ),
        points: ["Brought back PWA functionality", "Revamped onboarding"],
      },
      {
        type: "work",
        Icon: Icons.Glood,
        title: (
          <>
            Added dashboard support for A/B Testing for{" "}
            <A href="https://apps.shopify.com/recommendation-kit">
              Personalized Recommendations
            </A>
          </>
        ),
      },
    ],
  },
  {
    year: 2021,
    moments: [
      {
        type: "work",
        emoji: "💸",
        title: (
          <>
            Developed a dashboard for{" "}
            <A href="https://apps.shopify.com/checkout-upsell-promotions">
              Checkout Upsell & Promotions
            </A>
          </>
        ),
        text:
          "Worked on a brand new product for Glood.AI by creating a dashboard for it using React, TailwindCSS and other tools.",
      },
      {
        type: "work",
        Icon: Icons.Glood,
        title: (
          <>
            Joined <A href="https://glood.ai">Glood.AI</A>
          </>
        ),
        points: [
          "Joined a blazing fast paced startup as engineer #1",
          <>
            Worked on the flagship product{" "}
            <A href="https://apps.shopify.com/recommendation-kit">
              Personalized Recommendations
            </A>
          </>,
          "Catered to customer support to gather feedback and then implemented features / fixed bugs for the same.",
          "Wore multiple hats and got to work with experienced veterans",
        ],
      },
    ],
  },
  {
    year: 2020,
    moments: [
      {
        type: "work",
        emoji: "🎉",
        title: (
          <>
            Joined <A href="https://www.cognizant.com">Cognizant</A>
          </>
        ),
        points: [
          "Worked on cloud technologies like AWS IoT Greengrass",
          "Developed a Career Portal using DotNet Core MVC, AWS ElasticBeanstalk and S3.",
        ],
      },
      {
        type: "life",
        emoji: "👨🏼‍🎓",
        title: "Graduated with multiple job offers",
        text:
          "Had 3 offers in hand from Indias top MNCs. Decided to join Cognizant as a Programmer Analyst Trainee",
        photo: { alt: "Graduation day" },
      },
      {
        type: "work",
        Icon: Icons.GreNinja,
        title: "Joined Verboculary as an intern",
        points: [
          <>
            Developed reusable components in Angular, Ionic and Typescript for{" "}
            <A href="https://play.google.com/store/apps/details?id=com.GREninja.GRE.vocabulary">
              GRE Ninja
            </A>
          </>,
          "Designing and Prototyping of screens in Figma",
          "Dockerization and Setting up CI / CD pipeline",
        ],
      },
    ],
  },
  {
    year: 2019,
    moments: [
      {
        type: "life",
        emoji: "🙋🏼‍♂️",
        title: "Elected as Treasurer for CSI",
        points: [
          "Conducted IDEA Pitching, Technical Workshops, Poster Designing and other events as part of the EXEC-COM for Computer Society of India (CSI Student Branch).",
          "Spearheaded Coder of the Month",
          "Won second place for Code Debugging at the CSI STATE STUDENT CONVENTION",
        ],
      },
      {
        type: "work",
        emoji: "🧑🏼‍💻",
        title: "Got hands dirty with Machine Learning",
        text: (
          <>
            Developed a{" "}
            <A href="https://github.com/a3har/Lab_report_detector">model</A> to
            detect the important parts of a printed lab report. Initially used
            Yolo v4 to train the annotated images but then tried Detectron and
            found better results.
          </>
        ),
      },
      {
        type: "work",
        Icon: Icons.MedicalReport,
        title: "Developed medical record documentation system",
        text: (
          <>
            Created a <A href="https://github.com/a3har/MRDS">system</A> to
            digitize paper lab reports and extract structured data as part of my
            final year project at the university. Used AWS Textract and Regular
            Expression to achieve it and created a web service using Django
          </>
        ),
      },
      {
        type: "work",
        emoji: "🎊",
        title: (
          <>
            Reached finals on{" "}
            <A href="https://portal.coepvlab.ac.in/InTechOlympiad/welcome">
              Intech Olympiad
            </A>{" "}
            2019
          </>
        ),
        text: (
          <>
            Hustled to be among the 16 finalists from around 20,000 participants
            nation wide. Developed an{" "}
            <A href="https://github.com/a3har/online_marketplace">
              Online Marketplace for two-wheeler reselling
            </A>{" "}
            using WordPress and Django as part of the hackathon.
          </>
        ),
      },
    ],
  },
  {
    year: 2016,
    moments: [
      {
        type: "work",
        emoji: "🌐",
        title: "Developed interest in Web Development",
        text:
          "Started noticing the power of HTML and CSS in developing real world applications. Messed around a little with WordPress and Django. Developed a hostel management system to automate hand written registers that had to be maintained manually",
      },
      {
        type: "life",
        emoji: "📜",
        title: "Joined University",
        text:
          "Moved to India to study Computer Science formally in Rajagiri School of Engineering and Technology.",
      },
    ],
  },
  {
    year: 2015,
    moments: [
      {
        type: "work",
        emoji: "📓",
        title: "Developed an online diary",
        text:
          "Developed a feature packed online diary using just C++ as part of the 12th Grade CS Project. It had an address book, a TO-DO list, Tic Tac Toe and much more.",
      },
      {
        type: "life",
        emoji: "🤘🏼",
        title: "Plays on Stage Live",
        text:
          "It felt absolutely insane when an introverted kid like me decided to take this step and got to play with an amazing set of musicians.",
        photo: { alt: "Playing live on stage" },
      },
    ],
  },
  {
    year: 2014,
    moments: [
      {
        type: "life",
        emoji: "📱",
        title: "Got my first smartphone",
        text:
          "I got a Samsung Galaxy Note 3 right after it launched. I finally felt like one of the cool kids.",
      },
      {
        type: "life",
        emoji: "🎸",
        title: "Bought My First Guitar",
        text:
          "I saved up some cash and bought my first acoustic guitar. I use this even to this day.",
        photo: { alt: "My first acoustic guitar" },
      },
    ],
  },
  {
    year: 2011,
    moments: [
      {
        type: "work",
        emoji: "🖥️",
        title: "I Learn Visual Basic",
        text:
          "This step made me feel more like a programmer since I could make programs with GUI. I made a simple address book application.",
      },
    ],
  },
  {
    year: 2009,
    moments: [
      {
        type: "work",
        emoji: "🖥️",
        title: "I Learn C++",
        text:
          "Dad thought it would be a good idea for me (6th Grade) to listen to my elder brother's C++ classes. He was right.",
      },
      {
        type: "life",
        emoji: "🌏",
        title: "Our House Gets An Internet Connection",
        text:
          "The entire family (5) had a 2 GB/ month connection. Spent most of my time on Farmville (Facebook game) planting crops.",
      },
    ],
  },
  {
    year: 2004,
    moments: [
      {
        type: "life",
        emoji: "📖",
        title: "Joined School",
        text:
          "A place where I have a love / hate relationship. Hated the teachers, Loved the people. Friends I made at the starting remain the same to this day",
      },
    ],
  },
  {
    year: 1999,
    moments: [
      {
        type: "life",
        emoji: "🍼",
        title: "An Engineer was Born in Bahrain",
        photo: { alt: "Baby photo from Bahrain" },
      },
    ],
  },
]
