// Starter content for the four initiative types. Applied once when someone creates an
// initiative from the template. Plain text prompts the owner replaces with their own words.

export interface InitiativeStarter {
  ventureType: 'STARTUP' | 'NONPROFIT' | 'COMMUNITY_BUILD' | 'OTHER'
  ventureTypeOther?: string
  story: string
  polls: { question: string; options: string[]; audience: 'FOLLOWERS' | 'TEAM' }[]
  needs: { title: string; description: string; spots: number | null }[]
}

const heading = (title: string, body: string) => `## ${title}\n\n${body}`

export const INITIATIVE_STARTERS: Record<string, InitiativeStarter> = {
  'initiative-campaign': {
    ventureType: 'OTHER',
    ventureTypeOther: 'Campaign',
    story: [
      heading('Why I am running', 'Tell people in your own words what you want to change and why it matters to you.'),
      heading('The plan, in the open', 'List your priorities. For each one, say what you will do, what it costs and how people can check your numbers.'),
      heading('Where the money comes from', 'Link your budget file here and say who funds this work. Nothing hidden.'),
      heading('How to hold me to it', 'Say how you will report progress and how people can challenge you.'),
      heading('What happens next', 'Dates for meetings, events and milestones.'),
    ].join('\n\n'),
    polls: [{ question: 'Which issue should this campaign put first?', options: ['Housing', 'Jobs', 'Schools', 'Safety'], audience: 'FOLLOWERS' }],
    needs: [
      { title: 'Knock on doors', description: 'A few hours on a weekend, with a partner and a script.', spots: null },
      { title: 'Share the plan with your network', description: 'Post or send it to five people who care about this.', spots: null },
    ],
  },
  'initiative-community-project': {
    ventureType: 'COMMUNITY_BUILD',
    story: [
      heading('What we are building', 'Describe the project and who it is for.'),
      heading('Why now', 'What problem does it solve, and what happens if nothing changes?'),
      heading('The plan and the budget', 'Link your drawings, schedule and budget so neighbors can read them.'),
      heading('How to get involved', 'Say what help you need and when the next meeting is.'),
    ].join('\n\n'),
    polls: [{ question: 'What should we tackle first?', options: ['Design', 'Funding', 'Permits', 'Spreading the word'], audience: 'FOLLOWERS' }],
    needs: [
      { title: 'Join the planning team', description: 'Help shape the plan. About an hour a week.', spots: 5 },
      { title: 'Spread the word', description: 'Tell neighbors and local groups about the project.', spots: null },
    ],
  },
  'initiative-startup': {
    ventureType: 'STARTUP',
    story: [
      heading('The problem', 'Who has it and how bad is it? Use real examples.'),
      heading('Our solution', 'What are you building and how is it different?'),
      heading('Traction and numbers', 'Link your financial model and say how often it updates.'),
      heading('The team and what we need', 'Who is working on this and where you want advice.'),
    ].join('\n\n'),
    polls: [{ question: 'Which feature should we build next?', options: ['Option A', 'Option B', 'Option C'], audience: 'FOLLOWERS' }],
    needs: [
      { title: 'Give us feedback on the pitch', description: 'Read the deck and tell us what is unclear.', spots: null },
      { title: 'Introduce us to a customer', description: 'An intro to someone who has this problem.', spots: null },
    ],
  },
  'initiative-nonprofit': {
    ventureType: 'NONPROFIT',
    story: [
      heading('Our mission', 'What does your organization exist to do, and for whom?'),
      heading('What we have done so far', 'Results, in numbers and stories.'),
      heading('Where donations go', 'Link your budget and say how much goes to programs. Donations are made on your own page.'),
      heading('How to help', 'Volunteer, give, or share.'),
    ].join('\n\n'),
    polls: [{ question: 'Which program should we grow next?', options: ['Program A', 'Program B', 'Program C'], audience: 'FOLLOWERS' }],
    needs: [
      { title: 'Volunteer at an event', description: 'A few hours at our next event.', spots: 10 },
      { title: 'Help with grant writing', description: 'Review a draft or share what worked for you.', spots: 3 },
    ],
  },
}
