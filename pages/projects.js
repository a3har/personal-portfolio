import Container from "@/components/Container"
import Icons from "@/components/Icons"
import ProjectDemo from "@/components/projects/ProjectDemo"
import PolicyDemo from "@/components/projects/PolicyDemo"
import CheckoutDemo from "@/components/projects/CheckoutDemo"
import RecommendationsDemo from "@/components/projects/RecommendationsDemo"
import GatewayDemo from "@/components/projects/GatewayDemo"
import PropertyDemo from "@/components/projects/PropertyDemo"
import LabReportDemo from "@/components/projects/LabReportDemo"
import FlashcardDemo from "@/components/projects/FlashcardDemo"
import MenuDemo from "@/components/projects/MenuDemo"
import { LIGHT_COLORS } from "@/lib/constants"
import { NAME } from "constants/app"

const [PURPLE, PINK, RED, YELLOW] = LIGHT_COLORS

export default function projects() {
  return (
    <Container
      title={`Projects – ${NAME}`}
      description="Projects I've built and designed, each with a small piece you can try."
      image="/avatar.jpg"
    >
      <div className="flex flex-col items-start justify-center w-full max-w-2xl mx-auto mb-16">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
          Projects
        </h1>
        <h2 className="mb-16 leading-7 text-gray-600 dark:text-gray-400">
          Work projects and hobby projects, each with a small piece you can try
          right here. These are little demos with made-up data, not the real
          products.
        </h2>

        <ProjectDemo
          title="Outmarket AI: AI for Insurance"
          Icon={Icons.Outmarket}
          tags={["Next.js", "React", "Postgres", "LLM", "AI"]}
          color={PURPLE}
          intro="We help insurance teams get answers out of long documents. Pick something that went wrong at this café and see where the answer is hiding."
          link={{ href: "https://outmarket.ai/", label: "Visit Outmarket AI" }}
        >
          <PolicyDemo />
        </ProjectDemo>

        <ProjectDemo
          title="Checkout Sections & Upsell AI"
          Icon={Icons.Checkout}
          tags={["React", "Node", "Shopify"]}
          color={YELLOW}
          intro="A Shopify app that adds offers and rules to the checkout. Add a few extras and watch what happens to the order."
          link={{
            href: "https://apps.shopify.com/future-ai-custom-discounts",
            label: "See the app",
          }}
        >
          <CheckoutDemo />
        </ProjectDemo>

        <ProjectDemo
          title="Glood Product Recommendations"
          Icon={Icons.Glood}
          tags={["React", "Django", "Shopify"]}
          color={PINK}
          intro="A Shopify app that suggests products shoppers are likely to want next. Follow the suggestions and see where you end up."
          link={{
            href: "https://apps.shopify.com/recommendation-kit",
            label: "See the app",
          }}
        >
          <RecommendationsDemo />
        </ProjectDemo>

        <ProjectDemo
          title="Zella AI: The AI Gateway"
          Icon={Icons.Zella}
          tags={["Next", "Node", "LLM", "AI"]}
          color={RED}
          intro="One way to talk to many AI models. Choose a company, send a message and watch where it goes."
          link={{ href: "https://zella.ai/", label: "Visit Zella AI" }}
        >
          <GatewayDemo />
        </ProjectDemo>

        <ProjectDemo
          title="Rent Rover"
          Icon={Icons.RentRover}
          tags={["React", "Frontend", "UI Design"]}
          color={PURPLE}
          intro="A dashboard design that helps landlords keep track of tenants and rent. Tap the windows and try to light up the whole building."
          link={{
            href:
              "https://www.figma.com/file/S9W24aZWF3jKfU2yx6MMWU/RentRover?type=design&node-id=0%3A1&mode=design&t=CHmTJ6zwZZcFBIOW-1",
            label: "See the design",
          }}
        >
          <PropertyDemo />
        </ProjectDemo>

        <ProjectDemo
          title="Lab Report Crawler"
          Icon={Icons.MedicalReport}
          tags={["Machine Learning", "Detectron", "Colab"]}
          color={PINK}
          intro="A model I trained to find the useful parts of a printed lab report. Drag the red line down the page to see the idea."
          link={{
            href: "https://github.com/a3har/Lab_report_detector",
            label: "See the code",
          }}
        >
          <LabReportDemo />
        </ProjectDemo>

        <div className="grid w-full grid-cols-1 sm:grid-cols-2 sm:gap-8">
          <ProjectDemo
            title="GRE Ninja"
            Icon={Icons.GreNinja}
            tags={["Angular", "Firebase", "Ionic"]}
            color={YELLOW}
            intro="Learn GRE words with flashcards, pictures and podcasts."
            link={{
              href:
                "https://play.google.com/store/apps/details?id=com.GREninja.GRE.vocabulary",
              label: "See the app",
            }}
          >
            <FlashcardDemo />
          </ProjectDemo>

          <ProjectDemo
            title="Food Menu"
            Icon={Icons.Pizza}
            tags={["Figma", "UI Design"]}
            color={RED}
            intro="A design for reading a restaurant’s menu before you walk in."
            link={{
              href:
                "https://www.figma.com/file/dSFqCEq0OQ4s1KmPunV8jk/Food-Menu?node-id=0%3A1",
              label: "See the design",
            }}
          >
            <MenuDemo />
          </ProjectDemo>
        </div>

        <a
          href="https://github.com/a3har"
          className="flex flex-row items-center justify-center px-4 py-2 mx-auto text-gray-800 border rounded-md dark:text-gray-300"
        >
          See all at{" "}
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="ml-2"
              fill="currentColor"
              stroke="currentColor"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </span>
        </a>
      </div>
    </Container>
  )
}
