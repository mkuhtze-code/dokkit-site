export type FaqQuestion = {
  question: string;
  answer: string;
  tag: 'Product' | 'Day to day' | 'Learning' | 'Account' | 'Getting help';
};

export const questions: FaqQuestion[] = [
  {
    tag: 'Product',
    question: 'What problem does Dokkit solve?',
    answer:
      'Trade owners are not short of lists. They are carrying too much in their head—a quote to finish, a callback, a follow-up, what still fits today, and what can wait. Dokkit is a place to put that load down and see a plan that matches the day you have, not the day you hoped for.',
  },
  {
    tag: 'Product',
    question: 'What is Dokkit?',
    answer:
      'The day for small trade firms. You capture the day once—tasks, jobs, meetings, callbacks, follow-ups, quotes and reminders. Dokkit structures it into Today: periods of the day, capacity, and what can move. Then it learns from what actually happened. It is not a scoreboard and not another system you have to perform for.',
  },
  {
    tag: 'Product',
    question: 'Who is it for?',
    answer:
      '1 to 5 person trade businesses in New Zealand and Australia—roofers, builders, electricians, plumbers and similar—plus other small firms whose days move as the work unfolds. If a rigid planner never survives contact with your afternoon, Dokkit is built for that.',
  },
  {
    tag: 'Day to day',
    question: 'How is this different from a to-do list or calendar?',
    answer:
      'A list remembers items. A calendar remembers fixed times. Dokkit treats the day as the primary object: periods, load, and the work inside them—including jobs, meetings, and travel when you use those lenses—so you can judge what still fits around reality.',
  },
  {
    tag: 'Product',
    question: 'Does Dokkit use AI or agents?',
    answer:
      'There is no AI chat inside the app. The paid plan adds an agent connection: an AI agent you already use can help at capture, what-next and reschedule. The agent asks Dokkit for your day state with your approval, and reads or writes your day only with your approval. Dokkit’s own engine is deterministic—it uses your history, time available, and patterns in your own work.',
  },
  {
    tag: 'Day to day',
    question: 'How does capture work?',
    answer:
      'You type the day as it comes—quotes, jobs, meetings, callbacks, follow-ups, reminders and the noise in between. On Android, quick capture and home screen widgets get it down in seconds without opening the app first. Dokkit turns it into structured work on Today, with no forms to fill.',
  },
  {
    tag: 'Learning',
    question: 'How does Dokkit learn?',
    answer:
      'You start with simple onboarding so the first day is not blank. Then Reality Check and completed work teach it—typical durations, what tends to carry, what usually finishes same day. Over the first weeks it quietly gets closer to how you actually work.',
  },
  {
    tag: 'Learning',
    question: 'What if I don’t estimate times?',
    answer:
      'You do not have to. Untimed work still has a soft cost so the day does not look empty when it is not. As Dokkit sees similar work finish, those guesses improve without you training a model by hand.',
  },
  {
    tag: 'Day to day',
    question: 'What if I don’t finish everything?',
    answer:
      'That is normal. Work that usually moves can carry with a clear reason. Work you typically finish the same day stays protected. Nothing is scored as failure—the plan reshapes.',
  },
  {
    tag: 'Product',
    question: 'What about Jobs, Meetings, and Travel?',
    answer:
      'They are lenses on the same day material—not separate products. Jobs group multi-day work; Meetings hold people, place, and follow-ups; Travel keeps routes and stops with the plan. Use them when your work needs them.',
  },
  {
    tag: 'Day to day',
    question: 'What about calendar sync?',
    answer:
      'Calendar sync is live. Connect your calendar and its commitments appear on the day and count toward what fits. Dokkit sits alongside the calendar you already use.',
  },
  {
    tag: 'Product',
    question: 'Does it work on my phone?',
    answer:
      'Yes. Dokkit runs in the browser on any phone and is built for use between sites and jobs. On Android there is an app with home screen widgets and quick capture. On other phones you can install it as a web app where your browser allows.',
  },
  {
    tag: 'Account',
    question: 'Can I delete my account?',
    answer:
      'Yes. Account deletion is available from the product. See Privacy for how data is handled.',
  },
  {
    tag: 'Product',
    question: 'Is there an Android app?',
    answer:
      'Yes. Use the Download for Android button on this site to get the APK, open it on your Android phone, and allow install from this browser when Android asks. It needs Android 8.0 or newer. The app always shows the live Dokkit app, so it updates as Dokkit updates.',
  },
  {
    tag: 'Day to day',
    question: 'Does Dokkit work offline?',
    answer:
      'Yes, for work you have already opened on the device. Without signal you can still add tasks, tick work off, carry a task, or edit a job or meeting. Changes save on the phone and sync when the connection returns. A quiet line shows what is waiting, such as “Offline · 2 changes on device”, and you can tap Retry sync if a change will not go through. Read the offline tutorial on the Help page for the full walkthrough.',
  },
  {
    tag: 'Account',
    question: 'Who owns my data?',
    answer:
      'You do. Your jobs, tasks, notes, meetings and files are yours. From Account in the app you can tap Export my data to download a JSON copy, and Delete my account permanently if you leave. See the Privacy page for what is stored and how we handle it.',
  },
  {
    tag: 'Getting help',
    question: 'How do I get help?',
    answer:
      'Start with Tutorials on the Help page for short walkthroughs written as a normal trade day, or check this FAQ. If you still need a hand, use the Contact page to send feedback, a bug or an idea straight to the support inbox, or email support@dokkit.space. For a bug, tell us what you were doing, what happened and what you expected; a screenshot helps.',
  },
];

export const tags = ['All', 'Product', 'Day to day', 'Learning', 'Account', 'Getting help'] as const;
