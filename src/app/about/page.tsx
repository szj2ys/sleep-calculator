import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AdPlaceholder } from "@/components/AdPlaceholder";

export const metadata: Metadata = {
  title: "About Sleep Cycles | Understanding 90-Minute Sleep Science",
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
    canonical: "/about",
  },
  openGraph: {
    title: "About Sleep Cycles | Understanding 90-Minute Sleep Science",
    description:
      "Learn about the science behind 90-minute sleep cycles and how our calculator helps you wake up refreshed.",
    url: "https://sleepcalculator.app/about",
  },
};

const breadcrumbItems = [{ label: "About", href: "/about" }];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Breadcrumb items={breadcrumbItems} />

            {/* Top Ad Slot */}
            <div className="mt-8 mb-8">
              <AdPlaceholder slot="about-top" size="leaderboard" />
            </div>

            <article className="mt-8 prose prose-lg dark:prose-invert max-w-none">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
                Understanding Sleep Cycles: The Science of Better Rest
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Sleep is not a uniform state of unconsciousness. Instead, it is a
                dynamic process composed of distinct stages that repeat in cycles
                throughout the night. Understanding these sleep cycles is the key
                to waking up refreshed and energized, rather than groggy and
                disoriented. Our sleep calculator is built on this science,
                helping you align your bedtime and wake time with your natural
                sleep rhythms.
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-4">
                What Is a Sleep Cycle?
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                A sleep cycle is a progression through various stages of sleep
                that lasts approximately 90 minutes in healthy adults. Throughout
                a typical night, you will experience four to six complete sleep
                cycles, depending on how long you sleep. Each cycle consists of
                two main types of sleep: non-rapid eye movement (NREM) sleep and
                rapid eye movement (REM) sleep.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                The sleep cycle begins with three stages of NREM sleep. Stage 1
                is the lightest stage, a transitional phase between wakefulness
                and sleep that typically lasts only a few minutes. Your heartbeat,
                breathing, and eye movements slow, and your muscles begin to
                relax. Stage 2 is also light sleep, but your body temperature
                drops, and your eye movements stop. This stage prepares you for
                deeper sleep. Stage 3, also known as slow-wave sleep or deep
                sleep, is crucial for physical restoration. During this phase,
                your body repairs tissues, builds bone and muscle, and
                strengthens the immune system.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                After the NREM stages, you enter REM sleep, the final stage of the
                cycle. This is when most dreaming occurs. Your brain becomes more
                active, your eyes move rapidly behind closed lids, and your
                breathing becomes faster and irregular. REM sleep is essential
                for cognitive functions such as memory consolidation, learning,
                and emotional regulation. As the night progresses, the proportion
                of REM sleep in each cycle increases, while deep sleep decreases.
              </p>

              {/* Mid-article Ad Slot */}
              <div className="my-8 not-prose">
                <AdPlaceholder slot="about-mid" size="medium-rectangle" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-4">
                The 90-Minute Rule
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                The 90-minute sleep cycle is not arbitrary. Research has
                consistently shown that this is the average time it takes for a
                healthy adult to progress through all sleep stages. While
                individual variations exist, with some people having slightly
                shorter or longer cycles, 90 minutes serves as an excellent
                general guideline for sleep planning.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                The magic of the 90-minute rule lies in timing. When you wake up
                at the end of a complete cycle, you are in a lighter stage of
                sleep, making it easier to transition to wakefulness. Conversely,
                if your alarm interrupts deep sleep or REM sleep, you experience
                what is known as sleep inertia, that groggy, disoriented feeling
                that can persist for hours. This is why sleeping for 7.5 hours
                (five complete cycles) often feels more restorative than sleeping
                for 8 hours (which interrupts a cycle).
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-4">
                How Our Calculator Works
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                Our sleep calculator leverages the 90-minute sleep cycle
                principle to determine optimal bedtimes and wake times. When you
                input your desired wake time, the calculator counts backward in
                90-minute increments, accounting for the average time it takes
                to fall asleep, which is approximately 14 minutes for most
                adults. This gives you several bedtime options, allowing you to
                choose based on your schedule and sleep needs.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Similarly, if you know when you plan to go to bed, the calculator
                can recommend wake times that align with the end of complete
                sleep cycles. This forward calculation helps you set an alarm
                that minimizes the risk of interrupting deep sleep, maximizing
                your chances of waking up naturally refreshed.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                The calculator also provides multiple options because sleep needs
                vary by individual. While most adults benefit from five complete
                cycles (7.5 hours), some may feel well-rested with four cycles
                (6 hours), while others need six cycles (9 hours). The
                calculator presents various options so you can experiment and
                find what works best for your body.
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-4">
                Benefits of Timing Sleep to Cycles
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                Aligning your sleep with natural cycles offers numerous benefits
                beyond simply avoiding grogginess. When you consistently wake at
                the end of a sleep cycle, you experience improved cognitive
                function throughout the day. Your memory retention, problem-solving
                abilities, and creative thinking all benefit from complete sleep
                cycles without interruption.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Physical health also improves with properly timed sleep. Deep
                sleep stages are when your body releases growth hormone, repairs
                cells, and consolidates energy stores. By ensuring you complete
                full cycles, you maximize the time spent in these restorative
                phases. This can lead to better immune function, improved
                athletic performance, and faster recovery from physical exertion.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Emotional regulation is another significant benefit. REM sleep,
                which becomes more prominent in later cycles, plays a crucial
                role in processing emotions and managing stress. People who
                consistently complete full sleep cycles often report better mood
                stability and reduced anxiety compared to those whose sleep is
                frequently interrupted.
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mt-12 mb-4">
                Understanding Your Individual Needs
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                While the 90-minute cycle is a reliable baseline, it is important
                to recognize that sleep needs are highly individual. Factors such
                as age, genetics, physical activity level, and overall health all
                influence your optimal sleep duration. Teenagers typically need
                more sleep than adults, while older adults may find their sleep
                cycles naturally shorten slightly.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                The best approach is to use our calculator as a starting point
                and then pay attention to how you feel. If you consistently wake
                up tired despite following the recommended times, you may need
                more cycles or an earlier bedtime. Conversely, if you find
                yourself naturally waking before your alarm, you might be getting
                sufficient rest with fewer cycles.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Consistency is also key. Your body operates on a circadian
                rhythm, an internal clock that regulates sleep-wake cycles.
                Going to bed and waking up at the same times each day, even on
                weekends, helps stabilize this rhythm and improves sleep quality.
                Our calculator can help you establish and maintain this
                consistency.
              </p>

              <div className="mt-12 p-6 rounded-xl bg-brand-purple/5 border border-brand-purple/10">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Ready to optimize your sleep?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Try our sleep calculator to find your perfect bedtime or wake
                  time based on the science of 90-minute sleep cycles.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg bg-brand-purple px-6 py-3 text-sm font-medium text-white hover:bg-[#6d28d9] transition-colors"
                  >
                    Use Sleep Calculator
                  </Link>
                  <Link
                    href="/tips"
                    className="inline-flex items-center justify-center rounded-lg bg-muted px-6 py-3 text-sm font-medium text-foreground hover:bg-muted/80 transition-colors border border-border"
                  >
                    Sleep Hygiene Tips
                  </Link>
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
