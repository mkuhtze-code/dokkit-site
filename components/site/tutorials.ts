export type TutorialStep = {
  title: string;
  body: string;
};

export type TutorialVisual = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type TutorialStatusLine = {
  line: string;
  meaning: string;
};

export type Tutorial = {
  slug: string;
  number: string;
  title: string;
  promise: string;
  when: string;
  minutes: number;
  appHref: string;
  appLabel: string;
  intro: string;
  steps: TutorialStep[];
  visuals: TutorialVisual[];
  statusLines?: TutorialStatusLine[];
  tip: string;
};

export const tutorials: Tutorial[] = [
  {
    slug: 'capture-anything',
    number: '01',
    title: 'Capture anything in seconds',
    promise: 'A task, a shopping list or a voice note, captured from the yard or the truck.',
    when: 'You are on the tools, in the truck or walking a site, and something must not be forgotten.',
    minutes: 2,
    appHref: '/app',
    appLabel: 'Open Today in Dokkit',
    intro:
      'It is 7:40. You are loading the ute and three things land at once: a client call to make, materials to pick up and an invoice to send. Capture takes all three in one go.',
    steps: [
      {
        title: 'Open Capture',
        body:
          'In Dokkit, tap Capture. On Today it is the pill at the bottom of the screen. On Jobs, Meetings and Travel the same control sits above the nav and changes its name to suit the screen.',
      },
      {
        title: 'Say it or type it as you would say it',
        body:
          'Type into Capture, or tap the microphone to dictate. Speech goes in as you speak. If your browser cannot dictate, type instead. For example: “Call Henderson about the roof quote tomorrow at 9. Shopping list: screws, flashing, sealant. Remind me to invoice the Taylor job Friday.”',
      },
      {
        title: 'Check the review cards',
        body:
          'Dokkit reads the dump and shows what it thinks you meant: a task, a list with items, a reminder with a day. Each card has a tick. Open a card to change the wording, add a time estimate or a note. On a list card you can edit the items. Nothing is saved yet.',
      },
      {
        title: 'Add it to Today',
        body:
          'Tap Add selected to Today. The task lands on Today, the list stays together as one list, and the reminder waits for its day. Close the sheet and get back to the ute.',
      },
    ],
    visuals: [
      {
        src: '/screenshots/task-card-phone.png',
        alt: 'Dokkit Today on a phone with the Capture button above the bottom nav',
        width: 390,
        height: 844,
        caption: 'Today, with Capture ready at the bottom of the screen.',
      },
    ],
    tip:
      'A list is just plain words. “Shopping list: milk, bread” or “put screws on the materials list” both work. Ask “what’s on the shopping list?” to read it back.',
  },
  {
    slug: 'shape-your-day',
    number: '02',
    title: 'Shape your day',
    promise: 'See what fits, what comes next, and what moves when the day changes.',
    when: 'You start the morning with a full day, or the weather turns and the plan has to change.',
    minutes: 2,
    appHref: '/app',
    appLabel: 'Open Today in Dokkit',
    intro:
      'The morning looks full. Then rain sets in and the roof job cannot start. Today is built so the plan can change without you rebuilding it from scratch.',
    steps: [
      {
        title: 'Start on Today',
        body:
          'Open Dokkit to Today. Morning, Midday, Afternoon and Evening show the work in each part of the day. The ring at the top says how much workday is left, and the capacity bar shows how much is committed.',
      },
      {
        title: 'Look for NEXT',
        body:
          'One task is marked NEXT. It is Dokkit’s answer to “what should I do now?”, based on time, place, jobs and what is due. If it does not suit, open the task actions and tap Not this one. Dokkit offers the next one.',
      },
      {
        title: 'Work in the real day',
        body:
          'Tap Start on a task to time it, and Stop when you finish or when the phone rings. Meetings, jobs and travel show on the same day, so you can see what actually fits around them.',
      },
      {
        title: 'When rain stops the job',
        body:
          'Open the task actions and tap Carry to another day to move work that can wait. The reason stays clear and the flexible work moves. A 9am site meeting or a fixed commitment stays where it is. If you need to ring the client, tap Capture and add the callback.',
      },
      {
        title: 'Check in at the end',
        body:
          'Tap Close the day to compare planned and actual. Dokkit learns your usual durations and what tends to carry, so tomorrow starts closer to real life.',
      },
    ],
    visuals: [
      {
        src: '/screenshots/today-phone.png',
        alt: 'Dokkit Today on a phone showing the workday ring, committed time and the next task',
        width: 360,
        height: 800,
        caption: 'Today: time left, work committed and the next task in one view.',
      },
    ],
    tip:
      'You do not need to estimate times. Untimed work still gets a soft cost, and the guesses improve as Dokkit sees similar work finish.',
  },
  {
    slug: 'client-call-site-meeting',
    number: '03',
    title: 'Run a client call or site meeting',
    promise: 'Keep the notes and send every follow-up somewhere it gets done.',
    when: 'Before a client call or site visit, or straight after one while it is still fresh.',
    minutes: 2,
    appHref: '/app/meetings',
    appLabel: 'Open Meetings in Dokkit',
    intro:
      'A client rings about a leak, or you walk a site with the builder. The notes are easy to take. The follow-ups are what slip. Meetings keeps both together.',
    steps: [
      {
        title: 'Add the call or meeting',
        body:
          'Open Meetings and tap Add meeting. On a phone, the Record button opens the same sheet. Choose the Type: Meeting, Call, Appointment, Inspection, Event, Booking or Commitment. Type a Description like “Call Sarah about the leak at 14 Elm tomorrow 10am” and check the date, time and duration Dokkit picked. Add where, the job and attendees if you know them, then tap Add call or Add meeting.',
      },
      {
        title: 'Open it when it starts',
        body:
          'Tap the meeting to open it. The Agenda holds what you want to cover. The phone number and place are there to call or get directions.',
      },
      {
        title: 'Log it as you go',
        body:
          'In Call notes or Notes & media, choose who is speaking: Customer, Us or Note. Type one line, or attach a voice note or photo, then tap Save. On a call, short notes beat a perfect transcript.',
      },
      {
        title: 'Turn what was said into follow-ups',
        body:
          'Open Follow-ups (or Decisions & actions). Each thing you owe or need becomes an action. Add it, and send it to Today with a time estimate so it does not vanish into a notebook.',
      },
      {
        title: 'Leave nothing hanging',
        body:
          'The Meetings stand shows your open actions, so you can see what is still owed. When you finish an action in Today, it closes here too.',
      },
    ],
    visuals: [
      {
        src: '/screenshots/meetings-phone.png',
        alt: 'Dokkit Meetings on a phone showing upcoming meetings, open actions and the Record button',
        width: 360,
        height: 800,
        caption: 'Meetings: what is ahead, what is on now and which actions are still open.',
      },
    ],
    tip:
      'Write only what you must do or remember. Dokkit links the notes, people, job and place in one record, so you do not have to file them later.',
  },
  {
    slug: 'call-to-job',
    number: '04',
    title: 'Turn a call into a job with tasks and a quote',
    promise: 'One call becomes a job, the work it needs, and a quote you can track to yes or no.',
    when: 'Someone rings about work you have not quoted yet, and you want the job ready before the next visit.',
    minutes: 2,
    appHref: '/app/jobs',
    appLabel: 'Open Jobs in Dokkit',
    intro:
      'A client rings about a kitchen. You write a few details on the back of a docket, and by Friday nobody remembers who was meant to price it. Here is the same call, kept properly.',
    steps: [
      {
        title: 'Capture the call first',
        body:
          'With the customer on the phone, tap Capture and get the details down: “Kitchen renovation — 12 Rata Street, measure and quote Thursday, client Sarah.” Missing a detail is fine. The point is that it is out of your head.',
      },
      {
        title: 'Make the job',
        body:
          'Open Jobs and tap New job. Add the Job name, the Client, the Site / location, and a scheduled date if you have one, then tap Save. Short names like “Henderson kitchen” are easiest to find later.',
      },
      {
        title: 'Put the tasks in the job',
        body:
          'Tap the job to open it and tap Add task to add the first steps: measure, price materials, book the sparky. When you capture a task, link it to the job from the task’s Job field. The job now gathers all its work in one view.',
      },
      {
        title: 'Keep the quote visible',
        body:
          'Dokkit does not write the quote document. It keeps the quote step and the wait on it visible. Add the quote task to the job, then record who you are waiting on: open Waiting on from Today (tap All waits) and add “Quote for Henderson”, or capture “Waiting on quote from Sarah for Henderson kitchen”. When the client answers, tap Quote accepted or Quote declined.',
      },
      {
        title: 'Follow through',
        body:
          'If the quote is accepted, capture the next tasks or add them to the job. If it is declined, close the wait and move on. The job keeps its history: client, site, tasks and the answer.',
      },
    ],
    visuals: [
      {
        src: '/screenshots/jobs-phone.png',
        alt: 'Dokkit Jobs on a phone showing open jobs, work today and the New job button',
        width: 360,
        height: 800,
        caption: 'Jobs: every job, its work, its place and its progress.',
      },
    ],
    tip:
      'Write the chase as a task with a day, such as “Chase Sarah about the quote Friday”. Then it shows on Today when it is due.',
  },
  {
    slug: 'keep-calendar-honest',
    number: '05',
    title: 'Keep the calendar honest',
    promise: 'Meetings, commitments, calendar feeds and reminders all count in the same day.',
    when: 'Your week mixes fixed appointments with movable work, and you need one truthful picture.',
    minutes: 2,
    appHref: '/app/calendar',
    appLabel: 'Open Calendar in Dokkit',
    intro:
      'Your week is not just your own work. It is client appointments, supplier calls and the jobs you can move. Calendar shows all of it in one place, with the hours worked out.',
    steps: [
      {
        title: 'Open Calendar',
        body:
          'Calendar shows Day, Week and Month. Grey and steel blocks are meetings and commitments; removable work sits in Today. Switch views with Day, Week or Month.',
      },
      {
        title: 'Connect the calendar you already use',
        body:
          'Go to Connections and connect Google Calendar, Outlook Calendar or a calendar feed. Connected events stay read-only in Dokkit, show on the calendar and count toward what fits. Hidden layers still count in the total.',
      },
      {
        title: 'Catch clashes before they happen',
        body:
          'Calendar tells you when commitments overlap, for example “One clash”. Open the day, drag a Dokkit meeting up or down to move it, or hold Alt and use the arrow keys. Provider events stay read-only, so move those in your own calendar.',
      },
      {
        title: 'Add a meeting from the calendar',
        body:
          'Open a free time, or tap Capture, to add a Dokkit meeting. Set the name, kind, start, minutes, place, people and job. It shows on Today as a fixed commitment.',
      },
      {
        title: 'Set reminders once',
        body:
          'In Preferences, open Notifications. Tap Enable notifications and allow them on your phone. Set the task reminder time, choose how early a meeting reminder arrives (5m, 15m, 30m or 1h), and pick which alerts you want.',
      },
    ],
    visuals: [
      {
        src: '/screenshots/month-phone.png',
        alt: 'Dokkit Calendar month view on a phone showing layers, a clash and the week at a glance',
        width: 390,
        height: 844,
        caption: 'Calendar month view: layers, clashes and how much is committed each day.',
      },
      {
        src: '/screenshots/day-rail-phone.png',
        alt: 'Dokkit Calendar day view on a phone showing the day rail and a meeting block',
        width: 390,
        height: 844,
        caption: 'Day view: drag a Dokkit meeting to move it, or use the arrow keys.',
      },
    ],
    tip:
      'Overlapping blocks merge and each commitment is counted once. Outlook rows that mirror a synced event stay out, so the hours do not double up.',
  },
  {
    slug: 'offline-sync',
    number: '06',
    title: 'Work offline and let it sync when signal comes back',
    promise: 'Keep working in a basement or the back of beyond. Changes wait on the phone and sync when bars return.',
    when: 'You lose signal at a site, in a basement or on a country road, and the day still has to work.',
    minutes: 2,
    appHref: '/app',
    appLabel: 'Open Dokkit in the app',
    intro:
      'You are under a house or out past the last tower. You still need to tick off a job and add a callback. Dokkit keeps working on the device, then catches up when the signal does.',
    steps: [
      {
        title: 'Open Dokkit while you have signal',
        body:
          'Load Dokkit at home or on site with signal. The app keeps a copy of your open work on the device, so it can open without a connection.',
      },
      {
        title: 'Keep working',
        body:
          'With no bars, add tasks, tick work off, carry a task, or edit a job or meeting. Dokkit saves the change on the phone and shows a quiet status line above the app.',
      },
      {
        title: 'Leave the tab open',
        body:
          'Keep the Dokkit tab or installed app open until signal returns. Unsynced changes live on this device and in this browser. If a detail matters, add a note in the task so you remember it later.',
      },
      {
        title: 'Let it sync',
        body:
          'When signal returns, Dokkit syncs by itself. The line reads “Syncing 2 changes…” and then disappears when everything is through.',
      },
      {
        title: 'If a change will not sync',
        body:
          'If the line says “Couldn’t sync 1 change”, open the status line and tap Retry sync. If it still fails, check your connection and sign-in, then try again.',
      },
    ],
    visuals: [],
    statusLines: [
      { line: 'Offline · working on device', meaning: 'No signal. You can keep working.' },
      { line: 'Offline · 2 changes on device', meaning: 'Two changes are saved on the phone and waiting.' },
      { line: 'Syncing 2 changes…', meaning: 'Signal is back and Dokkit is sending them.' },
      { line: 'Couldn’t sync 1 change', meaning: 'One change needs another try. Tap Retry sync.' },
    ],
    tip:
      'A half-written day dump is kept as a draft too, so it is not lost if the screen sleeps before you finish.',
  },
];

export const tutorialSlugs = tutorials.map((tutorial) => tutorial.slug);

export function getTutorial(slug: string): Tutorial | undefined {
  return tutorials.find((tutorial) => tutorial.slug === slug);
}

export function getTutorialNeighbours(slug: string) {
  const index = tutorials.findIndex((tutorial) => tutorial.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: index > 0 ? tutorials[index - 1] : undefined,
    next: index < tutorials.length - 1 ? tutorials[index + 1] : undefined,
  };
}
