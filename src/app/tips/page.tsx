import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AdPlaceholder } from "@/components/AdPlaceholder";

export const metadata: Metadata = {
  title: "Sleep Hygiene Tips for Better Rest",
  description:
    "Discover 10 scientifically proven sleep hygiene tips to improve your sleep quality. Learn how to fall asleep faster, stay asleep longer, and wake up refreshed every morning.",
  keywords: [
    "sleep hygiene",
    "better sleep tips",
    "how to sleep better",
    "sleep improvement",
    "healthy sleep habits",
    "insomnia tips",
  ],
  alternates: {
    canonical: "https://sleepcalculator.app/tips",
  },
  openGraph: {
    title: "Sleep Hygiene Tips for Better Rest",
    description:
      "Discover 10 scientifically proven sleep hygiene tips to improve your sleep quality.",
    url: "https://sleepcalculator.app/tips",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleep Hygiene Tips for Better Rest",
    description:
      "Discover 10 scientifically proven sleep hygiene tips to improve your sleep quality.",
  },
};

const breadcrumbItems = [{ label: "Sleep Tips", href: "/tips" }];

interface SleepTip {
  number: number;
  title: string;
  description: string;
}

const sleepTips: SleepTip[] = [
  {
    number: 1,
    title: "Maintain a Consistent Sleep Schedule",
    description:
      "Go to bed and wake up at the same time every day, even on weekends. Your body's internal clock, known as the circadian rhythm, thrives on consistency. When you maintain regular sleep and wake times, your body learns to anticipate sleep, making it easier to fall asleep and wake up naturally. Research shows that irregular sleep patterns are associated with poorer sleep quality and increased risk of metabolic disorders.",
  },
  {
    number: 2,
    title: "Create a Relaxing Bedtime Routine",
    description:
      "Develop a calming pre-sleep ritual that signals to your body that it is time to wind down. This could include reading a physical book, taking a warm bath, practicing gentle stretching, or engaging in meditation. Avoid stimulating activities like work emails or intense exercise. A consistent routine helps transition your mind from the day's stress to a state conducive to sleep.",
  },
  {
    number: 3,
    title: "Optimize Your Sleep Environment",
    description:
      "Your bedroom should be a sanctuary for sleep. Keep the room cool, ideally between 60 and 67 degrees Fahrenheit, as a lower core body temperature promotes sleep onset. Ensure your room is as dark as possible using blackout curtains or an eye mask. Minimize noise disturbances with earplugs or a white noise machine. Invest in a comfortable mattress and pillows.",
  },
  {
    number: 4,
    title: "Limit Exposure to Blue Light Before Bed",
    description:
      "Electronic devices emit blue light, which can interfere with your body's production of melatonin, the hormone that regulates sleep. Avoid screens for at least one hour before bedtime. If you must use devices, enable night mode settings or wear blue light blocking glasses.",
  },
  {
    number: 5,
    title: "Watch Your Caffeine Intake",
    description:
      "Caffeine is a stimulant that can stay in your system for up to eight hours, so it is best to avoid coffee, tea, energy drinks, and even chocolate in the late afternoon and evening. Everyone metabolizes caffeine differently, so pay attention to how your body responds.",
  },
  {
    number: 6,
    title: "Be Mindful of Food and Drink",
    description:
      "Avoid large meals within two to three hours of bedtime, as digestion can interfere with sleep. Heavy, spicy, or acidic foods can cause discomfort and heartburn. Additionally, limit alcohol consumption before bed. Although alcohol may help you fall asleep initially, it disrupts sleep architecture.",
  },
  {
    number: 7,
    title: "Get Regular Exercise",
    description:
      "Physical activity can significantly improve sleep quality and duration. Regular exercise helps regulate your circadian rhythm, reduces stress and anxiety, and increases time spent in deep sleep. Aim to complete intense workouts at least three hours before bed.",
  },
  {
    number: 8,
    title: "Manage Stress and Anxiety",
    description:
      "Racing thoughts and worry are common culprits of insomnia. Develop strategies to manage stress throughout the day so it does not follow you to bed. Journaling can be particularly effective. Practice relaxation techniques such as deep breathing exercises or progressive muscle relaxation.",
  },
  {
    number: 9,
    title: "Get Exposure to Natural Light",
    description:
      "Natural light exposure, especially in the morning, helps regulate your circadian rhythm. Sunlight signals to your brain that it is time to be awake and alert, which in turn helps your body understand when it is time to sleep. Try to spend at least 30 minutes outside in natural light each morning.",
  },
  {
    number: 10,
    title: "Reserve Your Bed for Sleep and Intimacy",
    description:
      "Your brain should associate your bed with sleep, not with work, watching television, or scrolling through social media. Use your bed only for sleep and intimate activities. If you find yourself unable to fall asleep after 20 minutes, get out of bed and engage in a quiet activity until you feel sleepy.",
  },
];

export default function TipsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={breadcrumbItems} />

            {/* Top Ad Slot */}
            <div className="mt-8 mb-8">
              <AdPlaceholder slot="tips-top" size="leaderboard" />
            </div>

            <article className="mt-8">
              {/* Direct Answer */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none text-foreground mb-6">
                Sleep Hygiene Tips
              </h1>

              <p className="text-lg text-[#94a3b8] leading-relaxed max-w-[65ch] mb-8">
                <strong className="text-foreground">Good sleep hygiene refers to habits and practices that promote consistent, quality sleep.</strong> The following 10 evidence-based tips can help you fall asleep faster, stay asleep longer, and wake up feeling refreshed. Implementing even a few of these strategies can significantly improve your sleep quality.
              </p>

              {/* Key Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                <div className="card-bezel">
                  <div className="card-bezel-inner text-center">
                    <div className="text-3xl font-bold text-[#3b82f6]">30%</div>
                    <div className="text-sm text-[#94a3b8]">Adults with sleep deficiency</div>
                  </div>
                </div>
                <div className="card-bezel">
                  <div className="card-bezel-inner text-center">
                    <div className="text-3xl font-bold text-[#3b82f6]">7-9</div>
                    <div className="text-sm text-[#94a3b8]">Hours recommended for adults</div>
                  </div>
                </div>
                <div className="card-bezel">
                  <div className="card-bezel-inner text-center">
                    <div className="text-3xl font-bold text-[#3b82f6]">1h</div>
                    <div className="text-sm text-[#94a3b8]">Screen-free time before bed</div>
                  </div>
                </div>
              </div>

              {/* Mid-article Ad Slot */}
              <div className="my-8">
                <AdPlaceholder slot="tips-mid" size="medium-rectangle" />
              </div>

              <div className="space-y-6">
                {sleepTips.map((tip) => (
                  <div
                    key={tip.number}
                    className="card-bezel hover:border-[#3b82f6]/30 transition-colors duration-300"
                  >
                    <div className="card-bezel-inner">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#3b82f6]/10 flex items-center justify-center">
                          <span className="text-lg font-bold text-[#3b82f6]">
                            {tip.number}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h2 className="text-xl font-semibold text-foreground mb-3">
                            {tip.title}
                          </h2>
                          <p className="text-[#94a3b8] leading-relaxed">
                            {tip.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card-bezel mt-12">
                <div className="card-bezel-inner">
                  <h2 className="text-xl font-semibold text-foreground mb-4">
                    Additional Considerations
                  </h2>
                  <p className="text-[#94a3b8] leading-relaxed mb-4">
                    While these ten tips form the foundation of good sleep hygiene,
                    individual needs can vary. Some people are naturally night owls,
                    while others are early birds. The key is finding a routine that
                    works for your lifestyle and biology. If you continue to
                    experience persistent sleep difficulties despite following these
                    guidelines, consider consulting a healthcare provider.
                  </p>
                  <p className="text-[#94a3b8] leading-relaxed">
                    Remember that improving sleep hygiene is a gradual process.
                    Start by implementing one or two changes at a time, and be
                    patient with yourself. Your sleep quality is worth the investment.
                  </p>
                </div>
              </div>

              <div className="card-bezel mt-8">
                <div className="card-bezel-inner">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Ready to apply these tips?
                  </h3>
                  <p className="text-[#94a3b8] mb-4 leading-relaxed">
                    Use our sleep calculator to find your optimal bedtime based on
                    the 90-minute sleep cycle principle, and start implementing
                    these sleep hygiene tips tonight.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      href="/"
                      className="inline-flex items-center justify-center rounded-lg bg-[#3b82f6] px-6 py-3 text-sm font-medium text-white hover:bg-[#2563eb] btn-interactive touch-target"
                    >
                      Calculate Your Bedtime
                    </Link>
                    <Link
                      href="/about"
                      className="inline-flex items-center justify-center rounded-lg bg-[#1e1e2e] px-6 py-3 text-sm font-medium text-foreground hover:bg-[#252532] transition-colors duration-300 border border-white/[0.06] touch-target"
                    >
                      Learn About Sleep Cycles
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
