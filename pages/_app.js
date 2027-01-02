import "../styles/globals.css";
import { MDXProvider } from "@mdx-js/react";
import { ThemeProvider } from "next-themes";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import * as gtag from "@/lib/gtag";
import Banner from "@/components/Banner";

import MDXComponents from "@/components/MDXComponents";

// Loaded after the page, so it never holds up the content.
const AvatarPeek = dynamic(() => import("@/components/AvatarPeek"), {
  ssr: false,
});

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  useEffect(() => {
    const handleRouteChange = (url) => {
      gtag.pageview(url);
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <ThemeProvider attribute="class">
      <MDXProvider components={MDXComponents}>
        {/* <Banner /> */}
        <Component {...pageProps} />
        <AvatarPeek />
      </MDXProvider>
    </ThemeProvider>
  );
}

export default MyApp;
