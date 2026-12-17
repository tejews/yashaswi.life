import type { JourneyChapterData } from '@/types';

export const chaptersData: JourneyChapterData[] = [
  {
    id: 'origin',
    order: 1,
    title: 'Origin',
    subtitle: 'Where it began — the first spark',
    ritual: 'diya',
    ritualLabel: 'Light the first diya',
    color: 'oklch(0.55 0.12 60)',
    bgColor: 'oklch(0.12 0.02 30)',
    slug: 'origin',
    body: `
      <p>The first computer wasn't a computer at all. It was a broken cassette player I took apart at seven,
      fascinated by the tiny motors and magnetic tape. I couldn't put it back together, but I understood something:
      <strong>everything is made of smaller things</strong>, and those things can be understood.</p>

      <p>By twelve, I was writing BASIC on a borrowed PC, making text adventure games where the player's choices
      actually mattered. The computer didn't judge — it just executed. Logic was pure. Taste was mine to define.</p>

      <p>The first real thing I built that others used: a forum for my school's coding club.
      Forty students. Real conversations. Real bugs. Real deadlines.
      I learned that <em>shipping</em> teaches more than <em>studying</em> ever could.</p>

      <p>Mentors appeared — a physics teacher who saw curiosity where others saw distraction,
      a senior developer who taught me that <strong>code is communication</strong>, not just instruction.
      Friends who stayed up debugging alongside me, sharing pizza and breakthroughs.</p>

      <p>This is the foothills. Gentle slopes. The air is thin but sweet.
      Every peak ahead is visible from here, even if the path isn't.</p>
    `,
  },
  {
    id: 'struggles',
    order: 2,
    title: 'Struggles',
    subtitle: 'The valley — where light learns to bend',
    ritual: 'stone',
    ritualLabel: 'Place a stone on the cairn',
    color: 'oklch(0.48 0.14 280)',
    bgColor: 'oklch(0.1 0.02 280)',
    slug: 'struggles',
    body: `
      <p>The first startup failed. Six months. Zero users. The code was elegant; the product was unwanted.
      I learned that <strong>beauty without utility is decoration</strong>.</p>

      <p>The second failed differently. Users came, but the architecture cracked under load.
      3 AM pages. Database locks. The shame of downtime.
      I learned that <strong>reliability is a feature</strong>, not an afterthought.</p>

      <p>Imposter syndrome isn't a phase — it's a compass. It points toward what you haven't mastered yet.
      Every senior developer you admire has felt it. The difference: they kept coding anyway.</p>

      <p>Burnout taught me that <em>sustainable pace</em> beats <em>heroic sprints</em>.
      The best code I've written came after rest, not during the grind.</p>

      <p>Each stone in this cairn is a lesson paid for in time, frustration, and occasional tears.
      The valley is dark, but the stones glow with hard-won light.</p>

      <p>If you're in your valley now: <strong>you are not behind</strong>. You are exactly where the path steepens.</p>
    `,
  },
  {
    id: 'craft',
    order: 3,
    title: 'Craft',
    subtitle: 'Where logic meets taste — the illuminated peaks',
    ritual: 'signature',
    ritualLabel: "Sign your artisan's mark",
    color: 'oklch(0.58 0.16 145)',
    bgColor: 'oklch(0.1 0.02 145)',
    slug: 'craft',
    body: `
      <p>Fifteen years of building. The tools changed — jQuery to React, REST to GraphQL,
      servers to serverless — but the craft remained: <strong>clarity over cleverness</strong>.</p>

      <h3 class="text-title font-medium fg-zenith mt-8 mb-4">Six domains of practice</h3>
      <ul class="space-y-2">
        <li><strong>Problem Solving</strong> — Decomposing ambiguity into executable clarity</li>
        <li><strong>Web & Applications</strong> — React, Next.js, TypeScript, Node, databases, APIs</li>
        <li><strong>Design Thinking</strong> — Systems, not screens. Accessibility as foundation, not checkbox</li>
        <li><strong>Storytelling</strong> — Technical narratives that move stakeholders and users alike</li>
        <li><strong>Public Speaking</strong> — Conference talks, workshops, internal advocacy</li>
        <li><strong>Mentoring</strong> — Growing engineers who surpass their teacher</li>
      </ul>

      <h3 class="text-title font-medium fg-zenith mt-8 mb-4">Three working principles</h3>
      <ol class="space-y-3 list-decimal list-inside">
        <li class="fg-morning"><strong>Ship small, learn fast.</strong> A deployed prototype teaches more than a perfect spec.</li>
        <li class="fg-morning"><strong>Be kind, be exact.</strong> Precision in code; compassion in collaboration. Never trade one for the other.</li>
        <li class="fg-morning"><strong>Finish what matters.</strong> Completion is a skill. The world runs on finished things.</li>
      </ol>

      <p class="mt-8">From these peaks, the view is clear: the best work happens at the intersection of
      <em>rigorous engineering</em> and <em>human-centered design</em>.
      That's where I live now.</p>
    `,
  },
  {
    id: 'future',
    order: 4,
    title: 'Future',
    subtitle: 'The horizon — work that outlives me',
    ritual: 'seed',
    ritualLabel: 'Plant a legacy seed',
    color: 'oklch(0.72 0.18 75)',
    bgColor: 'oklch(0.12 0.02 60)',
    slug: 'future',
    body: `
      <p>The thread doesn't end here. It extends toward <strong>products that survive their creator</strong>,
      <strong>communities that self-organize</strong>, <strong>people who go further than I did</strong>.</p>

      <h3 class="text-title font-medium fg-zenith mt-8 mb-4">What I'm building toward</h3>
      <ul class="space-y-3">
        <li><strong>Tools that amplify craft</strong> — Developer experiences that feel like extensions of thought</li>
        <li><strong>Communities of practice</strong> — Where juniors become seniors by teaching each other</li>
        <li><strong>Knowledge that compounds</strong> — Documentation, courses, frameworks that outlive trends</li>
      </ul>

      <h3 class="text-title font-medium fg-zenith mt-8 mb-4">Open invitations</h3>
      <ul class="space-y-2">
        <li>🤝 <strong>Collaborate</strong> — If you're building something that matters</li>
        <li>🎤 <strong>Speak</strong> — If your event needs a voice on craft, systems, or growth</li>
        <li>🧭 <strong>Mentor</strong> — If you're early in your journey and want a guide</li>
        <li>💡 <strong>Challenge</strong> — If you disagree with anything here, let's debate</li>
      </ul>

      <p class="mt-8 fg-thread"><em>The horizon isn't a destination. It's a direction.</em></p>
    `,
  },
];
