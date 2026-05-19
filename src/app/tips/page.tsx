import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AdPlaceholder } from "@/components/AdPlaceholder";

export const metadata: Metadata = {
  title: "Sleep Hygiene Tips | 10 Evidence-Based Tips for Better Sleep",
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
    canonical: "/tips",
  },
  openGraph: {
    title: "Sleep Hygiene Tips | 10 Evidence-Based Tips for Better Sleep",
    description:
      "Discover 10 scientifically proven sleep hygiene tips to improve your sleep quality.",
    url: "https://sleepcalculator.app/tips",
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
      "Develop a calming pre-sleep ritual that signals to your body that it is time to wind down. This could include reading a physical book, taking a warm bath, practicing gentle stretching, or engaging in meditation. Avoid stimulating activities like work emails or intense exercise. A consistent routine helps transition your mind from the day's stress to a state conducive to sleep, reducing the time it takes to fall asleep.",
  },
  {
    number: 3,
    title: "Optimize Your Sleep Environment",
    description:
      "Your bedroom should be a sanctuary for sleep. Keep the room cool, ideally between 60 and 67 degrees Fahrenheit, as a lower core body temperature promotes sleep onset. Ensure your room is as dark as possible using blackout curtains or an eye mask, since light exposure can suppress melatonin production. Minimize noise disturbances with earplugs or a white noise machine. Invest in a comfortable mattress and pillows that support your preferred sleep position.",
  },
  {
    number: 4,
    title: "Limit Exposure to Blue Light Before Bed",
    description:
      "Electronic devices such as smartphones, tablets, and computers emit blue light, which can interfere with your body's production of melatonin, the hormone that regulates sleep. Avoid screens for at least one hour before bedtime. If you must use devices, enable night mode settings or wear blue light blocking glasses. Consider replacing screen time with activities that do not involve artificial lighting, such as reading under a dim lamp or listening to calming music.",
  },
  {
    number: 5,
    title: "Watch Your Caffeine Intake",
    description:
      "Caffeine is a stimulant that can stay in your system for up to eight hours, so it is best to avoid coffee, tea, energy drinks, and even chocolate in the late afternoon and evening. Everyone metabolizes caffeine differently, so pay attention to how your body responds. If you are sensitive to caffeine, consider cutting off consumption as early as noon. Opt for herbal teas like chamomile or peppermint in the evening instead.",
  },
  {
    number: 6,
    title: "Be Mindful of Food and Drink",
    description:
      "Avoid large meals within two to three hours of bedtime, as digestion can interfere with sleep. Heavy, spicy, or acidic foods can cause discomfort and heartburn. While a light snack is acceptable, avoid anything that might cause indigestion. Additionally, limit alcohol consumption before bed. Although alcohol may help you fall asleep initially, it disrupts sleep architecture and leads to fragmented, less restorative sleep later in the night.",
  },
  {
    number: 7,
    title: "Get Regular Exercise",
    description:
      "Physical activity can significantly improve sleep quality and duration. Regular exercise helps regulate your circadian rhythm, reduces stress and anxiety, and increases time spent in deep sleep. However, timing matters. Vigorous exercise too close to bedtime can raise your core body temperature and cortisol levels, making it harder to fall asleep. Aim to complete intense workouts at least three hours before bed, or opt for gentle activities like yoga in the evening.",
  },
  {
    number: 8,
    title: "Manage Stress and Anxiety",
    description:
      "Racing thoughts and worry are common culprits of insomnia. Develop strategies to manage stress throughout the day so it does not follow you to bed. Journaling can be particularly effective, write down your worries or a to-do list before bedtime to clear your mind. Practice relaxation techniques such as deep breathing exercises, progressive muscle relaxation, or guided imagery. If anxiety persists, consider speaking with a mental health professional.",
  },
  {
    number: 9,
    title: "Get Exposure to Natural Light",
    description:
      "Natural light exposure, especially in the morning, helps regulate your circadian rhythm. Sunlight signals to your brain that it is time to be awake and alert, which in turn helps your body understand when it is time to sleep. Try to spend at least 30 minutes outside in natural light each morning. If you live in an area with limited sunlight, consider using a light therapy box. Conversely, limit bright light exposure in the evening to prepare your body for sleep.",
  },
  {
    number: 10,
    title: "Reserve Your Bed for Sleep and Intimacy",
    description:
      "Your brain should associate your bed with sleep, not with work, watching television, or scrolling through social media. Use your bed only for sleep and intimate activities. If you find yourself unable to fall asleep after 20 minutes, get out of bed and engage in a quiet, relaxing activity in another room until you feel sleepy. This prevents your brain from associating your bed with frustration and wakefulness, a principle known as stimulus control.",
  },
];

export default function TipsPage() {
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
              <AdPlaceholder slot="tips-top" size="leaderboard" />
            </div>

            <article className="mt-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
                Sleep Hygiene Tips: 10 Evidence-Based Strategies for Better Rest
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Good sleep hygiene refers to the habits and practices that
                promote consistent, quality sleep. Just as oral hygiene keeps
                your teeth healthy, sleep hygiene keeps your rest restorative.
                The following evidence-based tips can help you fall asleep
                faster, stay asleep longer, and wake up feeling truly refreshed.
                Implementing even a few of these strategies can significantly
                improve your sleep quality and overall well-being.
              </p>

              {/* Mid-article Ad Slot */}
              <div className="my-8">
                <AdPlaceholder slot="tips-mid" size="medium-rectangle" />
              </div>

              <div className="space-y-8">
                {sleepTips.map((tip) => (
                  <div
                    key={tip.number}
                    className="p-6 rounded-xl bg-card border border-border hover:border-brand-purple/30 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center">
                        <span className="text-lg font-bold text-brand-purple">
                          {tip.number}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h2 className="text-xl font-semibold text-foreground mb-3">
                          {tip.title}
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                          {tip.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 rounded-xl bg-brand-purple/5 border border-brand-purple/10">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Additional Considerations
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  While these ten tips form the foundation of good sleep hygiene,
                  individual needs can vary. Some people are naturally night owls,
                  while others are early birds. The key is finding a routine that
                  works for your lifestyle and biology. If you continue to
                  experience persistent sleep difficulties despite following these
                  guidelines, consider consulting a healthcare provider or sleep
                  specialist. Conditions like sleep apnea, restless leg syndrome,
                  or chronic insomnia may require professional treatment.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Remember that improving sleep hygiene is a gradual process.
                  Start by implementing one or two changes at a time, and be
                  patient with yourself. Your sleep quality is worth the investment,
                  as it affects every aspect of your physical and mental health.
                </p>
              </div>

              <div className="mt-12 p-6 rounded-xl bg-muted border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Ready to apply these tips?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Use our sleep calculator to find your optimal bedtime based on
                  the 90-minute sleep cycle principle, and start implementing
                  these sleep hygiene tips tonight.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg bg-brand-purple px-6 py-3 text-sm font-medium text-white hover:bg-[#6d28d9] transition-colors"
                  >
                    Calculate Your Bedtime
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center rounded-lg bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-background/80 transition-colors border border-border"
                  >
                    Learn About Sleep Cycles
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
