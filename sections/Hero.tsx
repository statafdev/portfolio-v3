"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

function useClock() {
  const [time, setTime] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Africa/Algiers",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  if (!mounted) return "--:--:--";
  return time;
}

export default function Hero() {
  const time = useClock();
  const router = useRouter();
  const t = useTranslations("HomePage");
  const locale = useLocale();
  const otherLocale = locale === "en" ? "ar" : "en";

  const handleClick = () => {
    router.push("/about");
  };

  return (
    <section className="relative text-black z-50 uppercase">
      <div className="h-[100dvh] px-6 md:px-12 py-10 md:py-20 flex flex-col">
        {/* Header Bar */}
        <header className="flex items-start justify-between mb-auto">
          <Button variant="animated-underline">
            <Link href="/" locale={otherLocale}>
              {t("switchLanguage")}
            </Link>
          </Button>

          <div className="text-right hidden md:block">
            <p className="text-6xl leading-none tracking-tight">
              <span className="font-medium">{t("lastName")}</span>
              <br />
              <span className="font-light">{t("firstName")}</span>
            </p>
          </div>

          <div className="flex flex-col gap-1 text-right text-sm md:text-base leading-tight md:hidden">
            <Button variant="animated-underline">
              <a href="/docs/CV-RAYENE-SLIM.pdf" download>
                {t("downloadResume")}
              </a>
            </Button>
            <Link className="text-gray-700 hidden md:inline" href="">
              {t("handle")}
            </Link>
          </div>
        </header>

        {/* Main Content Area - Spacer */}
        <div className="flex-1 relative flex items-end justify-center">
          {/* Floating Click Button - Hidden on mobile */}
          <Button
            onClick={handleClick}
            className="hidden md:flex flex-col items-center gap-1 cursor-pointer group absolute bottom-12"
          >
            <span className="text-sm md:text-base tracking-wide transition-all group-hover:text-lg">
              {t("clickMe")}
            </span>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="transition-transform group-hover:scale-125"
            >
              <ChevronDown className="h-6 w-6" aria-hidden />
            </motion.div>
          </Button>
        </div>

        {/* Footer Bar - Desktop Layout */}
        <footer className="hidden md:flex items-end justify-between">
          {/* Location & Time */}
          <div className="flex items-center gap-3 text-sm md:text-base">
            <span className="tracking-wide font-normal">
              {t("cityAlgiers")}
            </span>
            <span className="inline-flex h-3 w-3 rounded-full bg-black" />
            <time className="tabular-nums">{time}</time>
          </div>

          {/* Name / links */}
          <div className="flex flex-col gap-4 items-end text-right text-sm md:text-base leading-tight">
            <Button variant="animated-underline">
              <a href="/docs/CV-RAYENE-SLIM.pdf" download>
                {t("downloadResume")}
              </a>
            </Button>
            <Button
              className="hidden w-fit md:inline"
              variant="animated-underline"
              onClick={handleClick}
            >
              {t("handle")}
            </Button>
          </div>
        </footer>

        {/* Mobile Layout */}
        <div className="md:hidden flex flex-col items-center gap-6 relative">
          {/* Mobile Click Button */}
          <Button
            onClick={handleClick}
            className="cursor-pointer group fixed top-1/2 right-6 transform -translate-y-1/2"
          >
            <motion.div
              animate={{ x: [-20, 4, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-1 transition-transform group-hover:scale-110"
            >
              <span className="text-base tracking-wide transition-all group-hover:text-lg">
                {t("clickMe")}
              </span>
              <ChevronRight className="h-6 w-6" aria-hidden />
            </motion.div>
          </Button>

          {/* Mobile Name - Bigger */}
          <div className="text-left w-full">
            <p className="text-6xl leading-none tracking-tight">
              <span className="font-normal">{t("lastName")}</span>
              <br />
              <span className="font-light">{t("firstName")}</span>
            </p>
          </div>

          {/* Mobile Location & Time - Under name */}
          <div className="flex justify-start gap-3 w-full max-w-xs">
            <span className="tracking-wide font-normal text-base">
              {t("cityAlgiers")}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-3 w-3 rounded-full bg-black" />
              <time className="tabular-nums text-base">{time}</time>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
