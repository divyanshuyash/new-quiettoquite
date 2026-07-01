"use client";

import { FormEvent, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button, ButtonLink } from "@/components/Button";
import { SectionLabel } from "@/components/SectionLabel";

const scorecardImage =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1500&q=80";

const questions = [
  "My voice carries weight in important meetings.",
  "When bigger opportunities come up, I am part of the conversation.",
  "My manager speaks for me when it matters.",
  "Senior leaders see me as strategic, not just dependable.",
  "I am trusted with work that signals readiness for bigger responsibility.",
  "My contributions are visible to the people who influence progression.",
  "I can talk about my impact without feeling self-promotional.",
  "I am invited into conversations that shape priorities, decisions, or direction.",
  "People see me as someone with leadership presence, even though I am quiet.",
  "I know what I need to change in the next 30 days to be seen differently at work."
];

const answerScale = [
  { label: "Strongly Agree", value: 5 },
  { label: "Agree", value: 4 },
  { label: "Somewhat Agree", value: 3 },
  { label: "Disagree", value: 2 },
  { label: "Strongly Disagree", value: 1 }
];

const resultBands = [
  {
    min: 41,
    max: 50,
    title: "Ready, but Under-Recognised",
    copy:
      "You are likely closer to promotion than your workplace is showing you.\n\nYour score suggests that you already bring many of the qualities associated with leadership readiness. The gap may not be capability. It may be visibility, positioning, or whether the right people fully understand the level you are already operating at.",
    focus: "Sharper positioning and stronger visibility in the moments that matter.",
    cta: "Book a Discovery Call",
    href: "/contact"
  },
  {
    min: 31,
    max: 40,
    title: "Strong Potential, Mixed Signals",
    copy:
      "You have strong potential, but the signals around your readiness may be inconsistent.\n\nYou may already be delivering at a high level, but not always coming across as the obvious choice for bigger opportunities. With clearer positioning, stronger visibility, and more intentional communication, that can change.",
    focus: "Consistency in how your leadership is seen and interpreted.",
    cta: "Apply for Perception Reset",
    href: "/individuals#perception-reset"
  },
  {
    min: 21,
    max: 30,
    title: "Capable, but Not Yet Being Fully Seen",
    copy:
      "Your work may be stronger than your current visibility.\n\nThis score suggests that your contribution, leadership signals, or strategic presence may not be landing clearly enough with the people who influence progression. The good news: this is something you can work on.",
    focus: "Making your value more visible, clearer, and easier to back.",
    cta: "Join the Program",
    href: "/individuals#self-paced-program"
  },
  {
    min: 10,
    max: 20,
    title: "Needs a Clearer Promotion Strategy",
    copy:
      "You may need a clearer strategy for being seen as ready for more.\n\nThis does not mean you lack potential. It means there may be a gap between the work you are doing and how your leadership is being understood around you. A clearer plan can help you shift that.",
    focus: "Building visibility, clarity, and a more intentional promotion strategy.",
    cta: "Join the Program",
    href: "/individuals#self-paced-program"
  }
];

const gapCopy = {
  visibility: {
    title: "Your biggest gap: Visibility",
    copy:
      "Your work may not be visible enough to the people who matter most. You may be delivering strongly, but not making your value easy to see, remember, or back."
  },
  readiness: {
    title: "Your biggest gap: Leadership Readiness Signals",
    copy:
      "You may be capable of more than you are currently being considered for. The challenge may be less about potential and more about whether others are clearly reading your leadership signals."
  },
  advocacy: {
    title: "Your biggest gap: Support and Advocacy",
    copy:
      "Even strong performers can be overlooked when managers or stakeholders are not actively supporting their progression. You may need stronger backing around you, not just stronger performance from you."
  },
  positioning: {
    title: "Your biggest gap: Strategic Clarity and Self-Positioning",
    copy:
      "You may need a clearer plan for how to show up, what to shift, and where to focus next. Without that clarity, strong capability can stay under-valued for longer than it should."
  }
};

type Screen = "landing" | "intro" | "lead" | "result" | number;
type GapKey = keyof typeof gapCopy;

export function ScorecardFlow() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(0));
  const [lead, setLead] = useState({ firstName: "", email: "" });
  const shouldReduceMotion = useReducedMotion();

  const questionIndex = typeof screen === "number" ? screen : -1;
  const total = answers.reduce((sum, answer) => sum + answer, 0);
  const answeredCount = answers.filter(Boolean).length;

  const result = useMemo(() => {
    const band = resultBands.find((item) => total >= item.min && total <= item.max) ?? resultBands[resultBands.length - 1];
    const average = (indexes: number[]) => indexes.reduce((sum, index) => sum + answers[index], 0) / indexes.length;
    const gaps: Array<{ key: GapKey; average: number }> = [
      { key: "visibility", average: average([1, 5, 7]) },
      { key: "readiness", average: average([3, 4, 8]) },
      { key: "advocacy", average: average([2]) },
      { key: "positioning", average: average([0, 6, 9]) }
    ];
    const lowest = gaps.reduce((current, next) => (next.average < current.average ? next : current));
    return { band, gap: gapCopy[lowest.key] };
  }, [answers, total]);

  function setAnswer(value: number) {
    if (questionIndex < 0) return;
    setAnswers((current) => current.map((answer, index) => (index === questionIndex ? value : answer)));
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setScreen(questionIndex + 1);
    } else {
      setScreen("lead");
    }
  }

  function previous() {
    if (typeof screen === "number" && screen > 0) {
      setScreen(screen - 1);
    } else if (typeof screen === "number") {
      setScreen("intro");
    } else if (screen === "lead") {
      setScreen(questions.length - 1);
    } else if (screen === "intro") {
      setScreen("landing");
    }
  }

  function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Send scorecard answers and lead data to CRM/email tooling when integration is selected.
    setScreen("result");
  }

  const cardMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -18 },
        transition: { duration: 0.38, ease: "easeOut" as const }
      };

  return (
    <section className="pt-32">
      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 lg:px-10">
        <div className="mb-8 h-2 overflow-hidden rounded-full bg-lavender-pale">
          <div
            className="h-full rounded-full bg-plum transition-all duration-500"
            style={{ width: `${screen === "landing" ? 6 : screen === "intro" ? 12 : screen === "lead" ? 92 : screen === "result" ? 100 : 18 + questionIndex * 7}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          {screen === "landing" ? (
            <motion.div key="landing" {...cardMotion} className="overflow-hidden rounded-lg border border-taupe/45 bg-white/62 shadow-soft">
              <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="p-7 sm:p-10 lg:p-12">
                  <SectionLabel>Promotion readiness scorecard</SectionLabel>
                  <h1 className="font-serif text-5xl font-semibold leading-[1.02] text-aubergine text-balance">
                    Are You Being Seen as Ready for Promotion?
                  </h1>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-body">
                    Take this short scorecard to see what may be helping — or getting in the way of — your promotion,
                    visibility, and next opportunity.
                  </p>
                  <div className="mt-8">
                    <Button onClick={() => setScreen("intro")}>Take the Scorecard</Button>
                  </div>
                </div>
                <div
                  className="min-h-[320px] bg-cover bg-center"
                  style={{ backgroundImage: `url(${scorecardImage})` }}
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          ) : null}

          {screen === "intro" ? (
            <motion.div key="intro" {...cardMotion} className="rounded-lg border border-taupe/45 bg-white/68 p-7 shadow-soft sm:p-10 lg:p-12">
              <SectionLabel>Before you begin</SectionLabel>
              <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[1.03] text-aubergine text-balance">
                Find out what may be shaping how you are seen at work
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-body">
                This short scorecard is designed for capable mid-career women leaders who are doing strong work,
                but are not always being seen as ready for more.
              </p>
              <div className="mt-8 rounded-lg border border-taupe/35 bg-ivory/70 p-6">
                <p className="font-semibold text-aubergine">In just a few minutes, you’ll get:</p>
                <ul className="mt-4 grid gap-3 text-body sm:grid-cols-3">
                  <li>your overall result</li>
                  <li>your biggest growth gap</li>
                  <li>the next step most likely to help</li>
                </ul>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button onClick={() => setScreen(0)}>Start the Scorecard</Button>
                <Button variant="secondary" onClick={previous}>
                  Back
                </Button>
              </div>
            </motion.div>
          ) : null}

          {typeof screen === "number" ? (
            <motion.div key={`question-${screen}`} {...cardMotion} className="rounded-lg border border-taupe/45 bg-white/68 p-7 shadow-soft sm:p-10 lg:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-lavender">
                Question {questionIndex + 1} of {questions.length}
              </p>
              <h1 className="mt-5 max-w-3xl font-serif text-4xl font-semibold leading-tight text-aubergine text-balance">
                {questions[questionIndex]}
              </h1>
              <fieldset className="mt-8">
                <legend className="sr-only">Select your answer</legend>
                <div className="grid gap-3">
                  {answerScale.map((answer) => (
                    <label
                      key={answer.value}
                      className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-taupe/45 bg-ivory/50 p-4 text-aubergine transition hover:border-plum hover:bg-white"
                    >
                      <span className="font-semibold">{answer.label}</span>
                      <input
                        type="radio"
                        name={`question-${questionIndex}`}
                        value={answer.value}
                        checked={answers[questionIndex] === answer.value}
                        onChange={() => setAnswer(answer.value)}
                        className="h-5 w-5 accent-plum"
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button variant="secondary" onClick={previous}>
                  Back
                </Button>
                <Button onClick={nextQuestion} disabled={!answers[questionIndex]} className="disabled:cursor-not-allowed disabled:opacity-45">
                  {questionIndex === questions.length - 1 ? "Continue" : "Next Question"}
                </Button>
              </div>
            </motion.div>
          ) : null}

          {screen === "lead" ? (
            <motion.div key="lead" {...cardMotion} className="rounded-lg border border-taupe/45 bg-white/68 p-7 shadow-soft sm:p-10 lg:p-12">
              <SectionLabel>{answeredCount} of {questions.length} answered</SectionLabel>
              <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-[1.03] text-aubergine text-balance">
                Get your result and next-step recommendation
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-body">
                Enter your details to see your result, your biggest growth gap, and the next step most likely to help.
              </p>
              <form onSubmit={submitLead} className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold text-aubergine">
                  First Name
                  <input
                    required
                    value={lead.firstName}
                    onChange={(event) => setLead((current) => ({ ...current, firstName: event.target.value }))}
                    className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-aubergine">
                  Email Address
                  <input
                    required
                    type="email"
                    value={lead.email}
                    onChange={(event) => setLead((current) => ({ ...current, email: event.target.value }))}
                    className="min-h-12 rounded-lg border border-taupe/55 bg-ivory/55 px-4 text-base font-normal text-aubergine outline-none transition focus:border-plum focus:bg-white focus:shadow-[0_0_0_3px_rgba(138,78,255,0.16)]"
                  />
                </label>
                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <Button variant="secondary" type="button" onClick={previous}>
                    Back
                  </Button>
                  <Button type="submit">See My Result</Button>
                </div>
              </form>
            </motion.div>
          ) : null}

          {screen === "result" ? (
            <motion.div key="result" {...cardMotion} className="rounded-lg border border-taupe/45 bg-white/70 p-7 shadow-soft sm:p-10 lg:p-12">
              <SectionLabel>Your score: {total} / 50</SectionLabel>
              <h1 className="font-serif text-5xl font-semibold leading-[1.02] text-aubergine text-balance">
                {result.band.title}
              </h1>
              <p className="mt-6 max-w-3xl whitespace-pre-line text-lg leading-8 text-body">{result.band.copy}</p>
              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                <div className="rounded-lg border border-taupe/40 bg-ivory/65 p-6">
                  <h2 className="font-serif text-3xl font-semibold text-aubergine">{result.gap.title}</h2>
                  <p className="mt-4 leading-7 text-body">{result.gap.copy}</p>
                </div>
                <div className="rounded-lg border border-plum/25 bg-lavender-pale/65 p-6">
                  <h2 className="font-serif text-3xl font-semibold text-aubergine">Recommended next step</h2>
                  <p className="mt-4 leading-7 text-body">{result.band.focus}</p>
                  <div className="mt-6">
                    <ButtonLink href={result.band.href}>{result.band.cta}</ButtonLink>
                  </div>
                </div>
              </div>
              <p className="mt-8 border-t border-taupe/35 pt-5 text-sm leading-6 text-body">
                This scorecard is designed to give practical insight, not a formal assessment. Your result is a
                starting point for understanding what may be shaping how you are seen at work.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
