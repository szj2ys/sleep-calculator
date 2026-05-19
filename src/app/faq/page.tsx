import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";
import { AdPlaceholder } from "@/components/AdPlaceholder";

export const metadata: Metadata = {
  title: "FAQ | Sleep Cycle Calculator Frequently Asked Questions",
  description:
    "Find answers to common questions about sleep cycles, the 90-minute rule, REM sleep, and how to use our sleep calculator for better rest.",
  keywords: [
    "sleep cycle FAQ",
    "sleep questions",
    "90 minute sleep cycle FAQ",
    "REM sleep questions",
    "sleep calculator help",
    "sleep inertia",
  ],
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQ | Sleep Cycle Calculator Frequently Asked Questions",
    description:
      "Find answers to common questions about sleep cycles, the 90-minute rule, REM sleep, and how to use our sleep calculator.",
    url: "https://sleepcalculator.app/faq",
  },
};

const breadcrumbItems = [{ label: "FAQ", href: "/faq" }];

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is a sleep cycle?",
    answer:
      "A sleep cycle is a progression through the various stages of sleep that typically lasts about 90 minutes. Each cycle consists of three stages of non-rapid eye movement (NREM) sleep followed by one stage of rapid eye movement (REM) sleep. During a typical night, a person experiences four to six complete sleep cycles. The cycles are not uniform, early in the night, deep NREM sleep predominates, while REM sleep periods become longer in the later cycles.",
  },
  {
    question: "Why is the 90-minute sleep cycle important?",
    answer:
      "The 90-minute sleep cycle is important because it represents the natural rhythm of your sleep. When you wake up at the end of a complete cycle, you are in a lighter stage of sleep, making it easier to transition to wakefulness without feeling groggy. Waking up in the middle of a cycle, especially during deep sleep, can cause sleep inertia, that disoriented, heavy feeling that can last for hours. By timing your sleep in 90-minute increments, you can wake up feeling more refreshed and alert.",
  },
  {
    question: "How many sleep cycles do I need per night?",
    answer:
      "Most adults need five complete sleep cycles per night, which equates to approximately 7.5 hours of sleep. However, individual needs vary. Some people function well with four cycles (6 hours), while others need six cycles (9 hours). The key is to find what works for your body. Pay attention to how you feel during the day. If you consistently feel tired despite getting enough cycles, you may need more sleep. Conversely, if you naturally wake up before your alarm, you might be getting sufficient rest with fewer cycles.",
  },
  {
    question: "What is sleep inertia?",
    answer:
      "Sleep inertia is the groggy, disoriented feeling you experience when you wake up from deep sleep or are awakened abruptly during a sleep cycle. It occurs because your brain is still in a sleep state, with high levels of adenosine, a chemical that promotes sleep. Sleep inertia can impair cognitive performance, reaction time, and decision-making abilities for up to several hours. This is why waking up at the end of a sleep cycle, when you are in a lighter stage of sleep, helps you avoid this groggy feeling.",
  },
  {
    question: "How does REM sleep differ from deep sleep?",
    answer:
      "REM sleep and deep sleep (also called slow-wave sleep) serve different purposes. Deep sleep is the most restorative phase for your body. During this stage, your body repairs tissues, builds bone and muscle, strengthens the immune system, and consolidates energy stores. Your brain waves are at their slowest, and it is difficult to wake up. REM sleep, on the other hand, is when most dreaming occurs. Your brain becomes highly active, almost as active as when you are awake. REM sleep is crucial for cognitive functions like memory consolidation, learning, problem-solving, and emotional regulation.",
  },
  {
    question: "Why does it take 14 minutes to fall asleep?",
    answer:
      "The average time to fall asleep, known as sleep latency, is about 10 to 20 minutes for healthy adults, with 14 minutes being a commonly cited average. This is the time it takes for your body to transition from wakefulness to sleep. If you fall asleep much faster, you may be sleep deprived. If it takes significantly longer, you may have insomnia or other sleep issues. Our calculator accounts for this average fall-asleep time when calculating your optimal bedtime, ensuring you get complete sleep cycles from the moment you actually fall asleep.",
  },
  {
    question: "Can I use the sleep calculator for naps?",
    answer:
      "While our main sleep calculator is designed for full night's sleep, we have a dedicated nap calculator that you can access through our navigation menu. For naps, the ideal duration is either 15 to 20 minutes (a power nap that avoids sleep inertia) or a full 90-minute cycle. Napping for 30 to 60 minutes can leave you feeling groggy because you wake up from deep sleep. The nap calculator helps you determine the best times to wake up based on when you start napping.",
  },
  {
    question: "What if my sleep cycles are not exactly 90 minutes?",
    answer:
      "While 90 minutes is the average sleep cycle length for adults, individual cycles can range from 70 to 110 minutes. Factors such as age, genetics, and overall health influence cycle length. Teenagers tend to have longer cycles, while older adults may have slightly shorter ones. The 90-minute rule is a reliable guideline that works for most people, but you should pay attention to your own patterns. If you consistently feel groggy when waking according to the calculator, try adjusting your wake time by 15 minutes earlier or later to find your personal sweet spot.",
  },
  {
    question: "How can I improve my sleep quality?",
    answer:
      "Improving sleep quality involves practicing good sleep hygiene. Maintain a consistent sleep schedule, even on weekends. Create a relaxing bedtime routine and optimize your sleep environment by keeping the room cool, dark, and quiet. Limit exposure to blue light from screens at least an hour before bed. Avoid caffeine and heavy meals in the evening. Exercise regularly but not too close to bedtime. Manage stress through relaxation techniques like meditation or deep breathing. Visit our Sleep Tips page for a comprehensive guide to sleep hygiene practices.",
  },
  {
    question: "Is it better to wake up at the end of a cycle or get more total sleep?",
    answer:
      "Both factors are important, but waking at the end of a cycle often trumps getting slightly more interrupted sleep. For example, 7.5 hours of sleep (five complete cycles) is generally more restorative than 8 hours that interrupts a sixth cycle. However, this does not mean you should skimp on sleep. If you need more rest, add another full cycle (90 minutes) rather than sleeping for an odd duration. The goal is to balance adequate total sleep with waking at optimal points in your sleep architecture.",
  },
  {
    question: "Can the sleep calculator help with jet lag?",
    answer:
      "Our sleep calculator can be helpful when adjusting to a new time zone. When dealing with jet lag, try to align your sleep schedule with your destination's time zone as quickly as possible. Use the calculator to plan bedtimes and wake times that match local time and provide complete sleep cycles. Expose yourself to natural light at appropriate times to help reset your circadian rhythm. While the calculator cannot eliminate jet lag, it can help ensure that the sleep you do get is as restorative as possible during your adjustment period.",
  },
  {
    question: "What should I do if I wake up in the middle of the night?",
    answer:
      "If you wake up in the middle of the night and cannot fall back asleep within 20 minutes, it is often better to get out of bed rather than lying there frustrated. Engage in a quiet, relaxing activity in dim light, such as reading or gentle stretching. Avoid looking at screens, as the blue light can suppress melatonin and make it harder to fall back asleep. Return to bed only when you feel sleepy again. This approach prevents your brain from associating your bed with wakefulness and anxiety.",
  },
  {
    question: "Does alcohol affect sleep cycles?",
    answer:
      "Yes, alcohol significantly affects sleep cycles. While alcohol may help you fall asleep faster initially, it disrupts sleep architecture and leads to poorer quality sleep. Alcohol suppresses REM sleep, especially during the first half of the night, and can cause you to wake up frequently. As your body metabolizes the alcohol, you may experience rebound effects that further fragment your sleep. For optimal sleep quality, it is best to avoid alcohol for at least three to four hours before bedtime.",
  },
  {
    question: "How do I know if I am getting enough sleep?",
    answer:
      "Signs that you are getting adequate sleep include waking up naturally before your alarm, feeling alert within an hour of waking, maintaining consistent energy throughout the day without excessive caffeine, and not feeling drowsy during routine activities like reading or watching television. If you consistently hit the snooze button, feel groggy for hours after waking, or experience afternoon slumps, you may not be getting enough sleep or may be waking at suboptimal points in your sleep cycles. Use our calculator to experiment with different bedtimes and find what works best for you.",
  },
  {
    question: "Can children and teenagers use the sleep calculator?",
    answer:
      "While the 90-minute cycle principle applies to people of all ages, children and teenagers have different sleep needs than adults. Teenagers actually need more sleep, about 8 to 10 hours per night, and their circadian rhythms naturally shift later, making them night owls. Children need even more sleep depending on their age. The calculator can still be useful for planning bedtimes, but parents should ensure their children are getting age-appropriate total sleep durations. Consult pediatric sleep guidelines to determine the appropriate number of sleep cycles for your child.",
  },
];

// Generate JSON-LD structured data for FAQPage schema
function generateFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export default function FAQPage() {
  const jsonLd = generateFAQSchema();
  const jsonLdString = JSON.stringify(jsonLd);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Breadcrumb items={breadcrumbItems} />

            {/* Top Ad Slot */}
            <div className="mt-8 mb-8">
              <AdPlaceholder slot="faq-top" size="leaderboard" />
            </div>

            <article className="mt-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
                Frequently Asked Questions About Sleep Cycles
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                Find answers to common questions about sleep cycles, the science
                of sleep, and how to use our calculator for optimal rest. If you
                cannot find the answer you are looking for, feel free to explore
                our other resources or consult a sleep specialist for
                personalized advice.
              </p>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <div key={index}>
                    {/* Mid-article Ad Slot - after 7th FAQ */}
                    {index === 7 && (
                      <div className="mb-6">
                        <AdPlaceholder slot="faq-mid" size="medium-rectangle" />
                      </div>
                    )}
                    <div className="p-6 rounded-xl bg-card border border-border hover:border-brand-purple/30 transition-colors">
                      <h2 className="text-lg font-semibold text-foreground mb-3">
                        {faq.question}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 rounded-xl bg-brand-purple/5 border border-brand-purple/10">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Still have questions?
                </h2>
                <p className="text-muted-foreground mb-4">
                  Explore our other resources to learn more about sleep science
                  and how to improve your rest.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center rounded-lg bg-brand-purple px-6 py-3 text-sm font-medium text-white hover:bg-[#6d28d9] transition-colors"
                  >
                    About Sleep Cycles
                  </Link>
                  <Link
                    href="/tips"
                    className="inline-flex items-center justify-center rounded-lg bg-muted px-6 py-3 text-sm font-medium text-foreground hover:bg-muted/80 transition-colors border border-border"
                  >
                    Sleep Hygiene Tips
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg bg-muted px-6 py-3 text-sm font-medium text-foreground hover:bg-muted/80 transition-colors border border-border"
                  >
                    Try the Calculator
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
