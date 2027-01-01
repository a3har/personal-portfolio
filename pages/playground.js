import Container from "@/components/Container"
import Toy from "@/components/playground/Toy"
import CheckoutToy from "@/components/playground/CheckoutToy"
import LabReportToy from "@/components/playground/LabReportToy"
import PolicyToy from "@/components/playground/PolicyToy"
import GuitarToy from "@/components/playground/GuitarToy"
import { LIGHT_COLORS } from "@/lib/constants"
import { NAME } from "constants/app"

const [PURPLE, PINK, RED, YELLOW] = LIGHT_COLORS

export default function Playground() {
  return (
    <Container
      title={`Playground – ${NAME}`}
      description="Small things to click, drag and strum, each based on something I've built or love."
    >
      <div className="flex flex-col items-start justify-center w-full max-w-2xl mx-auto mb-16">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
          Playground
        </h1>
        <p className="mb-16 leading-7 text-gray-600 dark:text-gray-400">
          I say I build fun experiences for the web, so here are four you can
          try. Three come from things I’ve built and one from my living room.
        </p>

        <Toy
          title="Fill the cart"
          color={YELLOW}
          intro="I build checkout upsells for Shopify stores. Add a few extras and watch what happens to the order."
          link={{
            href: "https://apps.shopify.com/future-ai-custom-discounts",
            label: "See the real app",
          }}
        >
          <CheckoutToy />
        </Toy>

        <Toy
          title="Read a lab report"
          color={PINK}
          intro="At university I trained a model to find the useful parts of a printed lab report. Drag the red line down the page to see the idea."
          link={{
            href: "https://github.com/a3har/Lab_report_detector",
            label: "See the code",
          }}
        >
          <LabReportToy />
        </Toy>

        <Toy
          title="Ask the small print"
          color={PURPLE}
          intro="At Outmarket AI we help insurance teams get answers out of long documents. Pick something that went wrong at this café and see where the answer is hiding."
          link={{ href: "https://outmarket.ai", label: "See Outmarket AI" }}
        >
          <PolicyToy />
        </Toy>

        <Toy
          title="Strum something"
          color={RED}
          intro="I bought my first acoustic guitar in 2014 and still play it. Pick a chord, then drag down across the strings."
        >
          <GuitarToy />
        </Toy>
      </div>
    </Container>
  )
}
