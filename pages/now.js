import { useEffect, useState } from "react";
import { format, parseISO } from "date-fns";
import { RoughNotationGroup } from "react-rough-notation";

import Container from "@/components/Container";
import Listening from "@/components/Listening";
import { LIGHT_COLORS } from "@/lib/constants";
import { shuffleArray } from "@/lib/shuffleArray";
import { useIsFontReady } from "@/lib/useIsFontReady";
import { RainbowHighlight } from "@/ui/RainbowHighlight";
import { NAME } from "constants/app";
import { building, learning, updatedOn } from "data/now";

const Section = ({ title, children }) => (
  <section className="w-full mb-16">
    <h2 className="mb-4 text-2xl font-bold tracking-tight text-black md:text-4xl dark:text-white">
      {title}
    </h2>
    {children}
  </section>
);

const Entry = ({ title, href, text, placeholder }) => (
  <li
    className={
      placeholder
        ? "p-4 mb-6 border border-dashed border-gray-400 rounded dark:border-gray-600"
        : "mb-6"
    }
  >
    <h3 className="text-lg font-bold tracking-tight text-gray-900 dark:text-gray-100">
      {href ? (
        <a
          className="underline hover:no-underline"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {title}
        </a>
      ) : (
        title
      )}
      {placeholder && (
        <span className="ml-2 text-sm font-normal tracking-normal text-gray-600 dark:text-gray-400">
          (placeholder)
        </span>
      )}
    </h3>
    <p className="mt-1 text-gray-700 dark:text-gray-300">{text}</p>
  </li>
);

const Entries = ({ items }) => (
  <ul className="-mb-6">
    {items.map((item) => (
      <Entry key={item.title} {...item} />
    ))}
  </ul>
);

export default function Now() {
  const [colors, setColors] = useState([]);
  const isFontReady = useIsFontReady();

  useEffect(() => {
    setColors(shuffleArray(LIGHT_COLORS));
  }, []);

  return (
    <Container
      title={`Now – ${NAME}`}
      description="What I'm building, learning and listening to at the moment."
    >
      <div className="flex flex-col items-start justify-center w-full max-w-2xl mx-auto">
        <RoughNotationGroup show={isFontReady}>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
            What I’m up to{" "}
            <RainbowHighlight color={colors[0]}>
              <span className="dark:text-black">now</span>
            </RainbowHighlight>
          </h1>
        </RoughNotationGroup>
        <p className="mb-16 text-gray-600 dark:text-gray-400">
          What I’d tell you if we caught up today. Last updated on{" "}
          <time dateTime={updatedOn}>
            {format(parseISO(updatedOn), "d MMMM yyyy")}
          </time>
          .
        </p>

        <Section title="Building">
          <Entries items={building} />
        </Section>
        <Section title="Learning">
          <Entries items={learning} />
        </Section>
        <Section title="Listening">
          <Listening />
        </Section>
      </div>
    </Container>
  );
}
