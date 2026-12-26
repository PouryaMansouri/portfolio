// reels 51 to 61: data at scale, language models, infrastructure
REEL(51, { slug: 'my-change-is-gone', scenes: [
  { say: ['You change your name.', '*It changes back.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-w-profile']], nums: [{ v: [[0, 'Ali', '--second'], [at('change', .1), 'Ali R.', '--accent', 'win'], [at('back', -.15), 'Ali', '--bad', 'bad']], lab: 'your name' }, { v: [[0, '?', '--mute2'], [at('back', .1), '1 s', '--second']], lab: 'late, that is all' }] }) },
  TALE(51, 0, ['One database, ninety readers.', '*And one small change has to wait.'], [[.6, 'database'], [2.4, 'readers', .1], [3.4, 'change', -.3], [4.6, 'wait']], { fade: .5, end: 7.2 }),
  TALE(51, 1, ['So one of them leads,', '*and its copies do the reading.'], [[1.2, 'leads', -.4], [2.4, 'copies', -.2], [4.4, 'reading', -.2]], { end: 7.4 }),
  TALE(51, 2, ['But a copy can be a second late.', '*So your own change comes from the leader.'], [[2.8, 'copy', -.2], [4.3, 'late', .1], [5.9, 'own', -.1]], { from: 1.4 }),
  TALE(51, 3, ['And if the leader falls?', '*The newest copy takes over.'], [[1.2, 'leader', -.2], [2.1, 'falls', -.1], [3.8, 'newest'], [5.7, 'over', -.1]], { end: 7.6 }),
  { fade: .6, say: ['*That’s replication.', BIO] },
] });

REEL(52, { slug: 'too-big-for-one-machine', scenes: [
  { say: ['Your data no longer fits', '*on one machine.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-search']], nums: [{ count: { from: 1, to: 9, t: [.1, 1.6], fmt: (n) => Math.round(n) + ' TB' }, lab: 'and still growing' }, { v: [[0, '?', '--mute2'], [at('one', -.05), '1', '--bad', 'bad']], lab: 'machine' }] }) },
  TALE(52, 0, ['You bought the biggest one there is.', '*And it’s still growing.'], [[1.6, 'bought'], [3.4, 'biggest', .1], [5.8, 'still', -.2]], { fade: .5, end: 8 }),
  TALE(52, 1, ['So cut it into pieces, by a key.', '*Ali always lives in number two.'], [[.4, 'pieces', -.3], [2.4, 'key', .1], [5.6, 'ali', .1], [6.6, 'two', -.1]]),
  TALE(52, 2, ['The wrong key? One piece burns,', '*and the others fall asleep.'], [[.5, 'wrong'], [3.4, 'burns', -.3], [4.6, 'others', -.1], [6, 'asleep', .1]]),
  TALE(52, 3, ['And now a simple question', '*has to be asked four times.'], [[.4, 'simple', -.2], [1, 'question'], [3.2, 'asked', .1], [4.8, 'times', -.1]], { end: 7.4 }),
  { fade: .6, say: ['*That’s sharding. Try everything else first.', BIO] },
] });

REEL(53, { slug: 'one-seat-two-cities', scenes: [
  { say: ['One seat, two cities.', '*And the line between them is cut.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-home'], [at('cut', -.2), 'l-m-load']], nums: [{ v: [[0, '1', '--second']], lab: 'seat left' }, { v: [[0, '2', '--second'], [at('cut', -.1), '0', '--bad', 'bad']], lab: 'cities that can talk' }] }) },
  TALE(53, 0, ['A minute ago, they always agreed.', '*Now each one is alone.'], [[.4, 'ago', -.3], [1.6, 'agreed', -.2], [3, 'now', -.1], [5, 'alone', -.1]], { fade: .5, end: 7.8 }),
  TALE(53, 1, ['You can stop, and lose a customer.', '*Or sell it, and hope.'], [[1, 'stop', -.5], [2.4, 'stop', .15], [3.8, 'sell', -.4], [5, 'hope', -.2]], { end: 7.2 }),
  TALE(53, 2, ['For money, stop. A wrong yes is expensive.', '*For likes, go on.'], [[.8, 'money'], [1.8, 'wrong'], [3.2, 'likes', -.3], [4.4, 'go', -.1]], { end: 6.5 }),
  TALE(53, 3, ['Later, the line is back.', '*Two carts? Keep the things from both.'], [[.6, 'later', .2], [2.2, 'back', -.1], [3.9, 'keep'], [6.2, 'both', .3]]),
  { fade: .6, say: ['*Stop, or drift. That’s the {CAP|cap} theorem.', BIO] },
] });

REEL(54, { slug: 'one-small-rename', scenes: [
  { say: ['You rename one column.', '*Half your servers fall over.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-home'], [at('fall', -.1), 'l-m-forged']], nums: [{ v: [[0, '1', '--second']], lab: 'column, renamed' }, { v: [[0, '?', '--mute2'], [at('half', -.05), '50%', '--bad', 'bad']], lab: 'of your servers down' }] }) },
  TALE(54, 0, ['Because the old code is still running,', '*and it asks for the old name.'], [[.4, 'old'], [2.4, 'running', -.1], [3, 'asks', -.1], [4.8, 'name', .1]], { fade: .5, end: 7.2 }),
  TALE(54, 1, ['So first, only add.', '*Nobody even notices.'], [[1.4, 'add', -.2], [2.4, 'nobody', -.2], [3.2, 'notices', -.1], [5.4, 'notices', 1]], { end: 7 }),
  TALE(54, 2, ['Then copy a thousand rows,', '*and rest. And again.'], [[.4, 'copy', -.2], [1.4, 'thousand'], [3.4, 'rest', .1], [5, 'again', .1]], { end: 7.4 }),
  TALE(54, 3, ['Wait two weeks.', '*Only then, drop the old one.'], [[3.6, 'wait', .1], [6.1, 'drop', -.1]], { from: 1.6 }),
  { fade: .6, say: ['*Add first, take away last.', BIO] },
] });

REEL(55, { slug: 'polite-and-wrong', scenes: [
  { say: ['The answer was very polite.', '*And completely wrong.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-product']], nums: [{ v: [[0, '30', '--second']], lab: 'days, it said' }, { v: [[0, '?', '--mute2'], [at('wrong', -.1), '7', '--bad', 'bad']], lab: 'days, says your rule' }] }) },
  TALE(55, 0, ['The model has read the internet,', '*but nobody showed it your rules.'], [[.4, 'model'], [1.6, 'internet', -.2], [4.4, 'nobody', -.1], [5.5, 'rules', .1]], { fade: .5, end: 7.6 }),
  TALE(55, 1, ['So search first. Find the page.', '*Then let the model read it.'], [[.4, 'search'], [2.3, 'page', -.1], [3.4, 'then'], [4.6, 'read', -.1], [5.2, 'it', .2]], { end: 7 }),
  TALE(55, 2, ['Not by words. By meaning.', '*Near in meaning is near on the map.'], [[.6, 'words', -.2], [1.8, 'meaning', -.1], [4.6, 'map', -.5]], { end: 7 }),
  TALE(55, 3, ['Show the page it came from.', '*No page? Then: I don’t know.'], [[1.4, 'show', .1], [2.3, 'page', .1], [4.5, 'no', -.2], [5.6, 'then', .1]], { end: 7.6 }),
  { fade: .6, say: ['*That’s {RAG.|rag.} Look it up, then speak.', BIO] },
] });

REEL(56, { slug: 'done-it-said', scenes: [
  { say: ['Done, said the assistant.', '*Nothing had happened.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy']], nums: [{ v: [[0, '?', '--mute2'], [at('done', .05), 'Done', '--accent', 'win']], lab: 'said the assistant' }, { v: [[0, '?', '--mute2'], [at('nothing', -.05), '0', '--bad', 'bad']], lab: 'packages bought' }] }) },
  TALE(56, 0, ['A model can only write words.', '*Nobody asked the real account.'], [[.5, 'model'], [1.5, 'words', -.3], [3.8, 'nobody', -.1], [5.5, 'account', .1]], { fade: .5, end: 7.4 }),
  TALE(56, 1, ['So give it tools. It asks,', '*and your code does the work.'], [[.4, 'tools', -.3], [1.6, 'asks', -.3], [3.8, 'code', -.1], [5.2, 'work']], { end: 7.4 }),
  TALE(56, 2, ['It wants someone else’s bill?', '*Your code says no. Every time.'], [[1.4, 'wants', .1], [2.8, 'your', -.2], [4, 'no', -.1], [5.8, 'every', .1]], { end: 7.8 }),
  TALE(56, 3, ['Reading is fine on its own.', '*Spending money needs a person.'], [[.6, 'reading'], [1.9, 'spending', -.3], [2.8, 'needs', -.2], [4.5, 'person', .1], [5.7, 'person', 1]], { end: 7.6 }),
  { fade: .6, say: ['*The model asks. Your code decides.', BIO] },
] });

REEL(57, { slug: 'the-review-gave-an-order', scenes: [
  { say: ['A customer review', '*just gave your system an order.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-product']], nums: [{ v: [[0, '5/5', '--accent']], lab: 'a very kind review' }, { v: [[0, '?', '--mute2'], [at('order', -.2), '90%', '--bad', 'bad']], lab: 'off, it asked for' }] }) },
  TALE(57, 0, ['Great phone, fast delivery. Then a hidden line.', '*And the model obeys.'], [[.4, 'great'], [1.9, 'hidden', -.1], [3.1, 'model', -.1], [4.9, 'obeys', .1]], { fade: .5, end: 7.4 }),
  TALE(57, 1, ['To a model, it’s all one letter.', '*It can’t see who wrote which line.'], [[.6, 'model'], [2.4, 'letter', -.3], [5, 'who', -.1]], { end: 7.4 }),
  TALE(57, 2, ['So plan for the day it’s fooled.', '*Without the keys, it can’t do much.'], [[.8, 'day'], [2.5, 'fooled', .2], [4.6, 'keys', .1], [6.4, 'much', -.2]]),
  TALE(57, 3, ['Four thin walls,', '*and a person at the last one.'], [[1.1, 'four', .1], [3, 'walls', .2], [5, 'last', -.2]], { end: 7.6 }),
  { fade: .6, say: ['*That’s prompt injection.', BIO] },
] });

REEL(58, { slug: 'five-cents-a-question', scenes: [
  { say: ['One question costs five cents.', '*Twenty thousand times a day.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-search']], nums: [{ v: [[0, '0.05', '--second']], lab: 'for one question' }, { count: { from: 0, to: 1000, t: [at('twenty', -.1), at('day', .1)], fmt: (n) => Math.round(n).toLocaleString('en-US') }, c: '--bad', lab: 'every single day' }] }) },
  TALE(58, 0, ['Your question is the small part.', '*You pay for the pages behind it.'], [[1.5, 'question'], [3.2, 'part', .1], [3.7, 'pay', -.1], [5.4, 'pages', .4]], { fade: .5, end: 7.6 }),
  TALE(58, 1, ['So ask a small model first.', '*Only the hard ones go to the big one.'], [[.5, 'small', -.2], [2.2, 'first', .1], [4.2, 'hard', -.2], [5.5, 'big', -.3], [6.6, 'one', .1]]),
  TALE(58, 2, ['The same question again?', '*Take the answer from the shelf.'], [[.4, 'same', -.1], [3, 'again', .1], [4.3, 'answer', -.1], [5.2, 'shelf', -.1]], { end: 7.6 }),
  TALE(58, 3, ['Test it with two hundred real questions.', '*Nearly as good, for a fifth of the price.'], [[.6, 'test'], [2.4, 'questions', -.2], [4.2, 'nearly', -.1], [6.4, 'price', .1]]),
  { fade: .6, say: ['*The cheapest question is the one you never send.', BIO] },
] });

REEL(59, { slug: 'full-and-bored', scenes: [
  TALE(59, 0, ['Three servers.', '*Everyone uses the first one.'], [[.4, 'servers', -.2], [1.8, 'everyone', .1], [3.6, 'first', .1], [4.6, 'one', .4]], { end: 6.6 }),
  TALE(59, 1, ['So put someone at the front.', '*You go here, you go there.'], [[.5, 'someone', -.2], [1.4, 'front', -.1], [4.9, 'there', .2]], { fade: .5, end: 7 }),
  TALE(59, 2, ['Every few seconds: are you well?', '*No answer? Nobody goes there.'], [[.4, 'seconds', -.2], [2.2, 'no', -.1], [4, 'nobody', -.1], [6.4, 'there', .5]], { end: 7.8 }),
  TALE(59, 3, ['Your cart was inside that server?', '*Then your cart is gone.'], [[.4, 'cart'], [1.4, 'inside', -.1], [2.6, 'gone', -.4]], { end: 3.9 }),
  TALE(59, 3, ['So keep it in a shared place.', '*And any server can carry on.'], [[3.4, 'keep'], [4.2, 'place', .1], [5.4, 'carry', -.1]], { from: 2.8, end: 7.6 }),
  { fade: .6, say: ['*That’s a load balancer.', BIO] },
] });

REEL(60, { slug: 'four-past-three', scenes: [
  { say: ['Four past three.', '*Your phone is ringing.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-a-alert']], nums: [{ v: [[0, '3:04', '--second']], lab: 'in the morning' }, { v: [[0, '?', '--mute2'], [at('ringing', -.1), '3rd', '--bad', 'bad']], lab: 'time this week' }] }) },
  TALE(60, 0, ['A program stopped. You restart it,', '*half asleep, by hand.'], [[1.4, 'stopped', -.2], [3.9, 'restart', -.1], [5.4, 'asleep', -.1]], { fade: .5, end: 7.6 }),
  TALE(60, 1, ['So don’t start programs.', '*Say what you want: three copies.'], [[.6, 'programs', -.3], [1.8, 'want', -.1], [3.8, 'copies', -.1]], { end: 6.6 }),
  TALE(60, 2, ['One dies? It starts another.', '*A whole machine is gone? It moves next door.'], [[1.6, 'dies', -.1], [3.5, 'starts', .1], [5.2, 'machine', -.1], [6.8, 'next', -.1]]),
  TALE(60, 3, ['For one small app? Please don’t.', '*For forty services, it earns its keep.'], [[.9, 'small', -.1], [3.4, "don't", .3], [5, 'services', -.1]], { end: 7 }),
  { fade: .6, say: ['*That’s {Kubernetes.|koo-ber-net-eez.}', BIO] },
] });

REEL(61, { slug: 'ten-thousand-kilometres', scenes: [
  { say: ['You open one photo.', '*It’s ten thousand kilometres away.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-home']], nums: [{ count: { from: 0, to: 10000, t: [at('ten', -.1), at('away')], fmt: (n) => Math.round(n / 100) / 10 + 'k' }, lab: 'kilometres away' }, { v: [[0, '?', '--mute2'], [at('away', .1), '40', '--second']], lab: 'photos on the page' }] }) },
  TALE(61, 0, ['Even light needs time for that.', '*And there are forty of them.'], [[.5, 'light', -.2], [2.8, 'time', .1], [4.9, 'forty', -.2]], { fade: .5, end: 7.2 }),
  TALE(61, 1, ['So put a shelf in every city.', '*The next person waits eight milliseconds.'], [[.4, 'shelf', -.4], [2.6, 'city', -.1], [4.8, 'next', -.1], [6, 'eight', -.1]]),
  TALE(61, 2, ['A new version? A new name.', '*No old copy can be wrong.'], [[1.7, 'version', -.2], [3.9, 'name', -.1], [6.3, 'wrong', -.4]]),
  TALE(61, 3, ['Photos, yes. A person’s bill?', '*A stranger might read it. Never.'], [[1.4, 'photos', .1], [3, 'bill', -.5], [4.2, 'bill', .1], [5.6, 'stranger', -.4], [6.8, 'read', -.1]]),
  { fade: .6, say: ['*That’s a {CDN.|C D N.}', BIO] },
] });
