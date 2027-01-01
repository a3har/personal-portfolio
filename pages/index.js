import Container from "@/components/Container"
import Link from "next/link"
import BlogPost from "@/components/BlogPost"
import ProjectCard from "@/components/ProjectCard"
import {
  CheckoutArt,
  InsuranceArt,
  RecommendationsArt,
} from "@/components/projects/CardArt"
import Timeline from "@/components/Timeline"
import Contact from "@/components/Contact"

import { LIGHT_COLORS } from "@/lib/constants"

import { shuffleArray } from "@/lib/shuffleArray"
import { useEffect, useState } from "react"
import { RainbowHighlight } from "@/ui/RainbowHighlight"

import { RoughNotation, RoughNotationGroup } from "react-rough-notation"
import { useIsFontReady } from "@/lib/useIsFontReady"
import { LinkPreview } from "@/components/LinkPreview"
import { StaticLinkPreview } from "@/components/StaticLinkPreview"
import * as AppConfig from "constants/app"
import Icons from "@/components/Icons"
import LivingAvatar from "@/components/LivingAvatar"

const [PURPLE, PINK, , YELLOW] = LIGHT_COLORS

export default function Home() {
  const [colors, setColors] = useState([])

  const isFontReady = useIsFontReady()

  useEffect(() => {
    setColors(shuffleArray(LIGHT_COLORS))
  }, [])
  return (
    <Container
      title={AppConfig.TITLE}
      description={AppConfig.DESCRIPTION}
    >
      <div className="flex flex-col items-start justify-center max-w-2xl mx-auto mb-16">
        <div className="flex flex-row justify-center w-full mb-8">
          <LivingAvatar className="w-56" />
        </div>
        <RoughNotationGroup show={isFontReady}>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
            <span className="pr-3">Hey, I’m</span>
            <RainbowHighlight color={colors[0]}>
              <span className="dark:text-black">{AppConfig.NAME}</span>
            </RainbowHighlight>{" "}
          </h1>

          <h2 className="mt-4 mb-16 font-light leading-loose tracking-wide text-gray-600 dark:text-gray-400">
            <span className="pr-1">
              I’m a craftsman building{" "}
              <Link href="/projects" className="underline">
                fun experiences
              </Link>{" "}
              for the web. I work at
            </span>
            <a className="pr-1 font-bold" href="https://outmarket.ai">
              Outmarket AI
            </a>
            <span className="pr-2">as a</span>
            <RainbowHighlight color={colors[1]}>
              <span className="-ml-1 dark:text-black">
                Senior Software Engineer.
              </span>
            </RainbowHighlight>
            <span className="pl-1">
              You've discovered my place on the internet
            </span>
          </h2>
        </RoughNotationGroup>
        <h3 className="mt-8 mb-4 text-2xl font-bold tracking-tight text-black md:text-4xl dark:text-white">
          Projects
        </h3>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          <ProjectCard
            wide
            title="Outmarket AI"
            description="Helps insurance agencies get through their paperwork faster, from the first quote to the final policy."
            href="/projects#outmarket-ai"
            Icon={Icons.Outmarket}
            Art={InsuranceArt}
            color={PURPLE}
            tags={["Next.js", "React", "Postgres", "LLM"]}
          />
          <ProjectCard
            title="Checkout Sections"
            description="A Shopify app that adds offers and rules to the checkout."
            href="/projects#checkout-sections"
            Icon={Icons.Checkout}
            Art={CheckoutArt}
            color={YELLOW}
            tags={["React", "Node", "Shopify"]}
            sunset
          />
          <ProjectCard
            title="Glood"
            description="A Shopify app that suggests what shoppers are likely to want next."
            href="/projects#glood"
            Icon={Icons.Glood}
            Art={RecommendationsArt}
            color={PINK}
            tags={["React", "Django", "Shopify"]}
          />
        </div>

        <Link
          href="/projects"
          className="px-4 py-3 mx-auto my-4 text-sm font-medium text-gray-900 underline rounded-md dark:text-gray-100"
        >
          See all projects
        </Link>
        <Timeline />
        <Contact />
      </div>
    </Container>
  )
}
