// reels 39 to 44: the decisions of an architect. The scenes are the lessons' own, told faster
REEL(39, { slug: 'thirty-services', scenes: [
  { say: ['Thirty services.', '*Three people.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-home']], nums: [{ count: { from: 1, to: 30, t: [.1, 1], fmt: (n) => String(Math.round(n)) }, lab: 'services to look after' }, { v: [[0, '?', '--mute2'], [at('three', -.05), '3', '--bad', 'bad']], lab: 'people to do it' }] }) },
  TALE(39, 0, ['It looks very modern.', '*Then one alert becomes four, at night.'], [[1.6, 'looks'], [2.8, 'modern', .3], [4.8, 'alert', -.1], [6.6, 'night']], { fade: .5 }),
  TALE(39, 1, ['Now one program, with a room for each part.', '*No network in between.'], [[1.2, 'program'], [4, 'no', -.1]], { end: 5.7 }),
  TALE(39, 2, ['One part is always out of breath?', '*Move that one out, and make three.'], [[.8, 'always'], [2.4, 'move'], [4.6, 'make', -.1]]),
  TALE(39, 3, ['But a call that was instant', '*can now get lost on the way.'], [[1.2, 'instant', -.6], [3.6, 'now', -.2], [5, 'lost', .1], [6.4, 'way', .3]]),
  { fade: .6, say: ['*Monolith first. Then cut what hurts.', BIO] },
] });

REEL(40, { slug: 'cheaper-until-year-two', scenes: [
  { say: ['Building it was cheaper.', '*Until year two.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy']], nums: [{ v: [[0, '40', '--second']], lab: 'to write it, in year one' }, { v: [[0, '?', '--mute2'], [at('two', -.05), '+25', '--bad', 'bad']], lab: 'every year after that' }] }) },
  TALE(40, 0, ['Year one, everybody counts.', '*Then come fixes, updates, new phones.'], [[.6, 'one'], [3.4, 'then'], [4.8, 'updates']], { fade: .5, end: 8.4 }),
  TALE(40, 1, ['So ask: would a customer miss it?', '*Your offers? Build. An {SMS?|S M S?} Buy.'], [[.4, 'customer', -.3], [2, 'offers'], [3.4, 'sms', -.1], [6.2, 'buy', .3]]),
  TALE(40, 2, ['And keep a small door of your own.', '*When the provider is down, you just switch.'], [[1.4, 'small'], [3.8, 'down', -.1], [4.4, 'just', -.1], [5.6, 'switch', .1]]),
  TALE(40, 3, ['One day the price is double.', '*If you can take your data, you can leave.'], [[1.2, 'price', .1], [3, 'take', -.2], [5.2, 'leave', -.2]]),
  { fade: .6, say: ['*Build what makes you different.', BIO] },
] });

REEL(41, { slug: 'forty-three-minutes', scenes: [
  { say: ['{99.9%|Ninety-nine point nine percent} sounds perfect.', '*It’s {43|forty-three} minutes of silence.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-home'], [at('43', -.1), 'l-m-forged']], nums: [{ v: [[0, '99.9%', '--second']], lab: 'the promise' }, { v: [[0, '?', '--mute2'], [at('43', -.05), '43', '--bad', 'bad']], lab: 'minutes down in 30 days' }] }) },
  TALE(41, 0, ['One more nine leaves you four minutes.', '*And a hundred? Nobody can sell you that.'], [[1.8, 'nine', -.2], [3.2, 'four'], [4.4, 'hundred'], [5.8, 'sell']], { fade: .5 }),
  TALE(41, 1, ['The server says: I’m fine.', '*So ask the people with the phones.'], [[.8, 'fine', -.4], [2.4, 'so'], [3.4, 'people'], [5, 'phones', .1]]),
  TALE(41, 2, ['Those minutes are a budget.', '*Spend it on new things. Empty? Only repairs.'], [[1.2, 'budget'], [3.4, 'new'], [5.2, 'empty', -.1]]),
  TALE(41, 3, ['A small error at night? Let them sleep.', '*Burning {14|fourteen} times too fast? Wake someone.'], [[.6, 'error', -.2], [3.3, 'burning'], [4.1, 'fast', .1], [6.2, 'someone', .4]]),
  { fade: .6, say: ['*That’s an error budget.', BIO] },
] });

REEL(42, { slug: 'nobody-remembers', scenes: [
  { say: ['Why did we build it this way?', '*Nobody remembers.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-laptop']], nums: [{ v: [[0, '7 s', '--second']], lab: 'a wait nobody can explain' }, { v: [[0, '?', '--mute2'], [at('nobody', -.05), '0', '--bad', 'bad']], lab: 'people who know why' }] }) },
  TALE(42, 0, ['The one who wrote it left two years ago.', '*So nobody dares to touch it.'], [[1.6, 'wrote'], [4, 'left'], [5.8, 'dares', -.1]], { fade: .5 }),
  TALE(42, 1, ['Write one page. The reason, the choice,', '*and what it will cost you.'], [[.6, 'page'], [2.2, 'reason'], [4.2, 'choice'], [5.9, 'cost', -.1]]),
  TALE(42, 2, ['The world changes? Don’t edit the page.', '*Write a new one, and keep the old.'], [[.6, 'changes'], [2.6, 'write'], [5, 'keep']]),
  TALE(42, 3, ['Not for every colour or name.', '*Only for what’s hard to undo.'], [[3.4, 'colour', -.3], [4.6, 'name', .1], [6.6, 'hard', -.1]], { from: 2.2 }),
  { fade: .6, say: ['*That’s a decision record. Ten minutes.', BIO] },
] });

REEL(43, { slug: 'your-org-chart', scenes: [
  TALE(43, 0, ['Your system looks like', '*your team chart.'], [[.6, 'system'], [2.6, 'your', -.2, 1], [4.2, 'chart', -.2]], { end: 7.2 }),
  TALE(43, 1, ['One new field. The app team is on holiday.', '*The data team is full. Six weeks.'], [[.4, 'field', -.3], [1.4, 'app'], [3.4, 'the', 0], [5.3, 'full', -.1], [6.4, 'six']], { fade: .5 }),
  TALE(43, 2, ['So give one team the screen,', '*the {API|A P I} and the table.'], [[1.4, 'team'], [3.2, 'api', -.3], [4.8, 'table', .1]], { end: 7.5 }),
  TALE(43, 3, ['Inside the team, talk all day.', '*Between teams, one small door.'], [[.8, 'team'], [3.4, 'between', -.2], [4, 'one'], [5.6, 'door']]),
  TALE(43, 0, ['Want a different system?', '*Draw different teams first.'], [[2.4, 'different', -.2], [4.2, 'draw'], [6.4, 'first']], { from: 1.6, end: 7.6 }),
  { fade: .6, say: ['*That’s Conway’s law, from {1968.|nineteen sixty-eight.}', BIO] },
] });

REEL(44, { slug: 'two-day-shortcut', scenes: [
  { say: ['A two-day shortcut.', '*A year later, it takes three weeks.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-search']], nums: [{ v: [[0, '2', '--accent']], lab: 'days, with the shortcut' }, { v: [[0, '?', '--mute2'], [at('three', -.05), '15', '--bad', 'bad']], lab: 'days, for the same work' }] }) },
  TALE(44, 0, ['The sale is on Friday, so you borrow time.', '*That’s fine. But write it down.'], [[.6, 'sale'], [2, 'borrow'], [3.8, 'fine', -.2], [5.2, 'write', -.1]], { fade: .5 }),
  TALE(44, 1, ['Two days. Then five. Then three weeks.', '*You’re paying interest.'], [[.5, 'two'], [2.2, 'five', -.1], [4.8, 'weeks', -.1], [5.8, 'paying']]),
  TALE(44, 2, ['Which mess do you clean first?', '*Not the ugliest. The one you open every day.'], [[.8, 'mess'], [3.8, 'ugliest', -.1], [5.6, 'open', -.1]]),
  TALE(44, 3, ['Four days forward,', '*one day to tidy up. Every sprint.'], [[1.4, 'forward', -.4], [3.6, 'tidy', -.2], [6.4, 'sprint', .1]]),
  { fade: .6, say: ['*That’s technical debt. Pay a little, always.', BIO] },
] });
