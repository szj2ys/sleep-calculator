import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AdPlaceholder } from "@/components/AdPlaceholder";

export const metadata: Metadata = {
  title: "About Sleep Cycles — The Science",
  description:
    "Learn about the science behind 90-minute sleep cycles and how our calculator helps you wake up refreshed. Discover the benefits of aligning your sleep with natural rhythms.",
  keywords: [
    "sleep cycles",
    "90 minute sleep cycle",
    "REM sleep",
    "sleep stages",
    "circadian rhythm",
    "sleep science",
  ],
  alternates: {
    canonical: "https://sleepcalculator.app/about",
  },
  openGraph: {
    title: "About Sleep Cycles — The Science",
    description:
      "Learn about the science behind 90-minute sleep cycles and how our calculator helps you wake up refreshed.",
    url: "https://sleepcalculator.app/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Sleep Cycles — The Science",
    description:
      "Learn about the science behind 90-minute sleep cycles and how our calculator helps you wake up refreshed.",
  },
};

const breadcrumbItems = [{ label: "About", href: "/about" }];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={breadcrumbItems} />

            {/* Top Ad Slot */}
            <div className="mt-8 mb-8">
              <AdPlaceholder slot="about-top" size="leaderboard" />
            </div>

            <article className="mt-8">
              {/* Direct Answer - GEO Optimized */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none text-foreground mb-6">
                Understanding Sleep Cycles
              </h1>

              <p className="text-lg text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                <strong className="text-foreground">A sleep cycle is a 90-minute progression through distinct sleep stages</strong> that repeats 4-6 times per night. Each cycle includes NREM (non-rapid eye movement) stages followed by REM sleep. Waking at the end of a complete cycle prevents grogginess and improves alertness.
              </p>

              {/* Key Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                <div className="card-bezel">
                  <div className="card-bezel-inner text-center">
                    <div className="text-3xl font-bold text-[#3b82f6]">90</div>
                    <div className="text-sm text-[#94a3b8]">Minutes per cycle</div>
                  </div>
                </div>
                <div className="card-bezel">
                  <div className="card-bezel-inner text-center">
                    <div className="text-3xl font-bold text-[#3b82f6]">5-6</div>
                    <div className="text-sm text-[#94a3b8]">Cycles per night</div>
                  </div>
                </div>
                <div className="card-bezel">
                  <div className="card-bezel-inner text-center">
                    <div className="text-3xl font-bold text-[#3b82f6]">14</div>
                    <div className="text-sm text-[#94a3b8]">Minutes to fall asleep</div>
                  </div>
                </div>
              </div>

              {/* Mid-article Ad Slot */}
              <div className="my-8">
                <AdPlaceholder slot="about-mid" size="medium-rectangle" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter text-foreground mt-12 mb-4">
                What Is a Sleep Cycle?
              </h2>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                A sleep cycle is a progression through various stages of sleep
                that lasts approximately 90 minutes in healthy adults. Throughout
                a typical night, you will experience four to six complete sleep
                cycles, depending on how long you sleep. Each cycle consists of
                two main types of sleep: non-rapid eye movement (NREM) sleep and
                rapid eye movement (REM) sleep.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                The sleep cycle begins with three stages of NREM sleep. Stage 1
                is the lightest stage, a transitional phase between wakefulness
                and sleep that typically lasts only a few minutes. Your heartbeat,
                breathing, and eye movements slow, and your muscles begin to
                relax. Stage 2 is also light sleep, but your body temperature
                drops, and your eye movements stop. This stage prepares you for
                deeper sleep. Stage 3, also known as slow-wave sleep or deep
                sleep, is crucial for physical restoration.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                After the NREM stages, you enter REM sleep, the final stage of the
                cycle. This is when most dreaming occurs. Your brain becomes more
                active, your eyes move rapidly behind closed lids, and your
                breathing becomes faster and irregular. REM sleep is essential
                for cognitive functions such as memory consolidation, learning,
                and emotional regulation.
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter text-foreground mt-12 mb-4">
                The 90-Minute Rule
              </h2>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                <strong className="text-foreground">The 90-minute sleep cycle is scientifically validated.</strong> Research consistently shows this is the average time for healthy adults to progress through all sleep stages. While individual variations exist (70-110 minutes), 90 minutes serves as an excellent general guideline.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                When you wake at the end of a complete cycle, you are in a lighter stage of sleep, making the transition to wakefulness easier. If your alarm interrupts deep sleep or REM sleep, you experience sleep inertia, that groggy, disoriented feeling that can persist for hours. Sleeping 7.5 hours (five complete cycles) often feels more restorative than 8 hours (which interrupts a cycle).
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter text-foreground mt-12 mb-4">
                How Our Calculator Works
              </h2>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                Our sleep calculator leverages the 90-minute sleep cycle
                principle to determine optimal bedtimes and wake times. When you
                input your desired wake time, the calculator counts backward in
                90-minute increments, accounting for the average 14 minutes it takes
                to fall asleep. This gives you several bedtime options, allowing you to
                choose based on your schedule and sleep needs.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                Similarly, if you know when you plan to go to bed, the calculator
                can recommend wake times that align with the end of complete
                sleep cycles. This forward calculation helps you set an alarm
                that minimizes the risk of interrupting deep sleep, maximizing
                your chances of waking up naturally refreshed.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                The calculator also provides multiple options because sleep needs
                vary by individual. While most adults benefit from five complete
                cycles (7.5 hours), some may feel well-rested with four cycles
                (6 hours), while others need six cycles (9 hours).
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter text-foreground mt-12 mb-4">
                Benefits of Timing Sleep to Cycles
              </h2>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                Aligning your sleep with natural cycles offers numerous benefits
                beyond simply avoiding grogginess. When you consistently wake at
                the end of a sleep cycle, you experience improved cognitive
                function throughout the day. Your memory retention, problem-solving
                abilities, and creative thinking all benefit from complete sleep
                cycles without interruption.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                Physical health also improves with properly timed sleep. Deep
                sleep stages are when your body releases growth hormone, repairs
                cells, and consolidates energy stores. By ensuring you complete
                full cycles, you maximize the time spent in these restorative
                phases.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                Emotional regulation is another significant benefit. REM sleep,
                which becomes more prominent in later cycles, plays a crucial
                role in processing emotions and managing stress.
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter text-foreground mt-12 mb-4">
                Understanding Your Individual Needs
              </h2>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-4">
                While the 90-minute cycle is a reliable baseline, sleep needs are highly individual. Factors such as age, genetics, physical activity level, and overall health all influence your optimal sleep duration. Teenagers typically need more sleep than adults, while older adults may find their sleep cycles naturally shorten slightly.
              </p>

              <p className="text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                The best approach is to use our calculator as a starting point
                and then pay attention to how you feel. Consistency is key. Your body operates on a circadian rhythm, an internal clock that regulates sleep-wake cycles. Going to bed and waking up at the same times each day helps stabilize this rhythm.
              </p>

              <div className="card-bezel mt-12">
                <div className="card-bezel-inner">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Ready to optimize your sleep?
                  </h3>
                  <p className="text-[#94a3b8] mb-4 leading-relaxed">
                    Try our sleep calculator to find your perfect bedtime or wake
                    time based on the science of 90-minute sleep cycles.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/"
                      className="inline-flex items-center justify-center rounded-lg bg-[#3b82f6] px-6 py-3 text-sm font-medium text-white hover:bg-[#2563eb] btn-interactive touch-target"
                    >
                      Use Sleep Calculator
                    </Link>
                    <Link
                      href="/tips"
                      className="inline-flex items-center justify-center rounded-lg bg-[#1e1e2e] px-6 py-3 text-sm font-medium text-foreground hover:bg-[#252532] transition-colors duration-300 border border-white/[0.06] touch-target"
                    >
                      Sleep Hygiene Tips
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
