const questions = [
  [
    'What problem does Dokkit solve?',
    'Most people are not short of lists. They are carrying too much in their head—what still fits today, what can wait, and what the last few weeks actually taught them. Dokkit is a place to put that load down and see a plan that matches the day you have, not the day you hoped for.',
  ],
  [
    'What is Dokkit?',
    'A day instrument for real work. You capture the mess once. Dokkit structures it into Today—periods of the day, capacity, and what can move—then learns from what actually happened. It is not a chatbot, not a scoreboard, and not another system you have to perform for.',
  ],
  [
    'Who is it for?',
    'People whose days change as the work unfolds: trades, contractors, field and service work, independent operators, and anyone juggling real-world interruptions. If a rigid planner never survives contact with your afternoon, Dokkit is built for that.',
  ],
  [
    'How is this different from a to-do list or calendar?',
    'A list remembers items. A calendar remembers fixed times. Dokkit treats the day as the primary object: periods, load, and the work inside them—including jobs, meetings, and travel when you use those lenses—so you can judge what still fits around reality.',
  ],
  [
    'Does Dokkit use AI?',
    'Not generative AI chat. There is no assistant to prompt. Dokkit’s core engine is deterministic: it uses your history, time available, and patterns in your own work. Capture may use light structured assistance where it helps accuracy—never as a chatbot you manage.',
  ],
  [
    'How does capture work?',
    'You speak or type the day as it comes—errands, commitments, “don’t forget,” and the noise in between. Dokkit turns that into structured work on Today. The aim is speed: get it out of your head without filling forms.',
  ],
  [
    'How does Dokkit learn?',
    'You start with simple onboarding so the first day is not blank. Then Reality Check and completed work teach it—typical durations, what tends to carry, what usually finishes same day. Over the first weeks it quietly gets closer to how you actually work.',
  ],
  [
    'What if I don’t estimate times?',
    'You do not have to. Untimed work still has a soft cost so the day does not look empty when it is not. As Dokkit sees similar work finish, those guesses improve without you training a model by hand.',
  ],
  [
    'What if I don’t finish everything?',
    'That is normal. Work that usually moves can carry with a clear reason. Work you typically finish the same day stays protected. Nothing is scored as failure—the plan reshapes.',
  ],
  [
    'What about Jobs, Meetings, and Travel?',
    'They are lenses on the same day material—not separate products. Jobs group multi-day work; Meetings hold people, place, and follow-ups; Travel keeps routes and stops with the plan. Use them when your work needs them.',
  ],
  [
    'What about calendar sync?',
    'Calendar connection is on the roadmap and not fully available yet. Dokkit is designed to sit alongside the calendar you already use; when sync ships, commitments can feed capacity more automatically. Until then, you can still plan the work that moves around fixed time.',
  ],
  [
    'Does it work on my phone?',
    'Yes. Dokkit runs in the browser and is built for use between sites and jobs. You can install it as a web app where your browser allows.',
  ],
  [
    'Can I delete my account?',
    'Yes. Account deletion is available from the product. See Privacy for how data is handled.',
  ],
] as const;

export default function FaqList() {
  return (
    <div className="faq-list">
      {questions.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
