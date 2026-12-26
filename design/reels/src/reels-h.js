// reels 45 to 50: money and shops
REEL(45, { slug: 'where-the-money-went', scenes: [
  { say: ['Twenty thousand left your wallet.', '*Where did it go?'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-shop']], nums: [{ count: { from: 50, to: 30, t: [.3, 1.2], fmt: (n) => Math.round(n) + 'k' }, lab: 'left in the wallet' }, { v: [[0, '20k', '--mute2'], [at('where', -.05), '?', '--bad', 'bad']], lab: 'went where?' }] }) },
  TALE(45, 0, ['The wallet only knows the total.', '*It can’t tell you the story.'], [[1.8, 'wallet'], [3.8, 'total', .1], [4.9, 'tell', -.1]], { fade: .5, end: 7.4 }),
  TALE(45, 1, ['So write every move twice.', '*Out of here, and into there.'], [[1.4, 'move', -.2], [2.8, 'twice', .3], [4.6, 'into', -.1]], { end: 7.6 }),
  TALE(45, 2, ['Add it up. It must come to zero.', '*It doesn’t? Then save nothing.'], [[.4, 'add'], [2.6, 'zero', -.6], [3.8, "doesn't"], [6.2, 'nothing', .4]]),
  TALE(45, 3, ['A mistake? Never erase it.', '*Turn it round, and write the right one.'], [[.4, 'mistake'], [2, 'turn'], [4.7, 'write', .1], [6.8, 'one', .2]]),
  { fade: .6, say: ['*That’s a double-entry ledger.', BIO] },
] });

REEL(46, { slug: 'paid-but-nobody-heard', scenes: [
  { say: ['You paid.', '*The shop never heard about it.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy'], [at('paid', .1), 'l-m-done']], nums: [{ v: [[0, '?', '--mute2'], [at('paid', .05), 'Paid', '--accent', 'win']], lab: 'says the bank' }, { v: [[0, '?', '--mute2'], [at('never', -.05), 'Wait', '--bad', 'bad']], lab: 'says the shop' }] }) },
  TALE(46, 0, ['The bank has the money. You close the app.', '*And the message to the shop is gone.'], [[1.2, 'bank'], [2.7, 'close', -.1], [4, 'message'], [5.6, 'gone', -.2]], { fade: .5 }),
  TALE(46, 1, ['So let the bank call the shop.', '*Say thanks first. Work later.'], [[1, 'bank'], [2.8, 'thanks', -.2], [4.8, 'work', -.1]], { end: 7.4 }),
  TALE(46, 2, ['Anyone can knock on that door.', '*So check the signature, every time.'], [[.4, 'anyone'], [1.9, 'door', .1], [3.3, 'check'], [4.6, 'signature', .3], [6.8, 'time', .1]]),
  TALE(46, 3, ['And if the call never comes?', '*Wait two minutes, then ask yourself.'], [[.4, 'call'], [1.6, 'wait'], [2.9, 'then'], [5, 'yourself', .1]], { end: 7.6 }),
  { fade: .6, say: ['*That’s a webhook.', BIO] },
] });

REEL(47, { slug: 'two-payments-missing', scenes: [
  { say: ['The bank says one hundred.', '*We say ninety-eight.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-done']], nums: [{ v: [[0, '100', '--second']], lab: 'payments, says the bank' }, { v: [[0, '?', '--mute2'], [at('ninetyeight', -.05), '98', '--bad', 'bad']], lab: 'payments, we say' }] }) },
  TALE(47, 0, ['Somewhere, two people paid', '*and got nothing for it.'], [[1.4, 'two'], [4, 'paid', .1], [5, 'nothing', -.2]], { fade: .5, end: 7.4 }),
  TALE(47, 1, ['Put the two lists side by side.', '*Match the numbers. One is left over.'], [[.8, 'two'], [1.9, 'side'], [3.9, 'match'], [5, 'left', -.1]]),
  TALE(47, 2, ['They have it, you don’t? Finish the order.', '*You have it, they don’t? Stop.'], [[1.8, "don't", -.2], [3.2, 'you', -.1, 1], [5.4, 'stop', .2]], { end: 7.6 }),
  TALE(47, 3, ['Do it every night, while it’s fresh.', '*A boring list is good news.'], [[1.2, 'every'], [3.4, 'fresh', -.2], [5.4, 'boring', -.4], [6, 'list']]),
  { fade: .6, say: ['*That’s reconciliation.', BIO] },
] });

REEL(48, { slug: 'the-last-phone', scenes: [
  { say: ['One phone left.', '*Two people press buy.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-product']], taps: [[at('press', .1), .5, .86]], nums: [{ v: [[0, '1', '--second']], lab: 'left on the shelf' }, { v: [[0, '?', '--mute2'], [at('two', -.05), '2', '--bad', 'bad']], lab: 'people who want it' }] }) },
  TALE(48, 0, ['Both of them see one. Both of them buy.', '*One phone, two owners.'], [[.6, 'both'], [1.7, 'one'], [2.8, 'buy', -.2], [4.4, 'phone', -.2]], { fade: .5, end: 7 }),
  TALE(48, 1, ['So look and take in one step.', '*The second one hears: none left.'], [[.5, 'look'], [1.4, 'one', -.1], [2.6, 'second', -.2], [4.4, 'none']], { end: 7 }),
  TALE(48, 2, ['Paying? It’s yours for ten minutes.', '*Then it goes back on the shelf.'], [[1.2, "it's"], [4.6, 'goes', -.1], [6.6, 'shelf', .3]]),
  TALE(48, 3, ['Hold it in the cart? Too early.', '*After the payment? Too late.'], [[1.4, 'cart'], [3.4, 'after', .2], [5, 'late', .1]], { end: 7.4 }),
  { fade: .6, say: ['*Hold it when the paying starts.', BIO] },
] });

REEL(49, { slug: 'pay-in-four', scenes: [
  { say: ['Take it today.', '*Pay in four parts.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-product']], nums: [{ v: [[0, '100k', '--second']], lab: 'the price' }, { v: [[0, '?', '--mute2'], [at('four', -.05), '4×25k', '--main', 'win']], lab: 'one part a month' }] }) },
  TALE(49, 0, ['The shop gets its money today.', '*A lender carries the risk.'], [[1.3, 'shop'], [3.4, 'money', .1], [4.4, 'lender', -.2], [5.6, 'risk', -.1]], { fade: .5, end: 7.8 }),
  TALE(49, 1, ['It decides in two seconds.', '*Your limit, what you owe, anything late.'], [[.4, 'decides'], [1.3, 'seconds', .2], [2.3, 'owe', -.3], [3.3, 'anything'], [4.6, 'late', .1]], { end: 7.6 }),
  TALE(49, 2, ['One part is late?', '*Then only that part is late.'], [[2.2, 'part'], [4, 'late', -.1], [6, 'only', .3]], { from: .8 }),
  TALE(49, 3, ['And if the phone comes back?', '*Cancel three parts. Return the first.'], [[.6, 'phone', -.1], [1.8, 'back', .1], [3.2, 'cancel', -.1], [4.6, 'return', -.1]], { end: 7.4 }),
  { fade: .6, say: ['*That’s behind the button “pay later”.', BIO] },
] });

REEL(50, { slug: 'a-hundred-phones-at-noon', scenes: [
  { say: ['A hundred phones.', '*Ten thousand people, at noon.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-home']], nums: [{ v: [[0, '100', '--second']], lab: 'phones, half price' }, { count: { from: 0, to: 10000, t: [at('ten', -.1), at('noon', .1)], fmt: (n) => Math.round(n / 100) / 10 + 'k' }, lab: 'people waiting' }] }) },
  TALE(50, 0, ['Twelve o’clock. Everyone comes in.', '*The shop falls over, with every phone unsold.'], [[1.4, 'twelve'], [3.3, 'falls', -.1], [4.6, 'unsold', -.7]], { fade: .5, end: 7.2 }),
  TALE(50, 1, ['So put a waiting room in front.', '*Two hundred at a time.'], [[.6, 'waiting'], [1.5, 'front', -.1], [3.2, 'hundred', .1]], { end: 7.6 }),
  TALE(50, 2, ['Fifty windows? Still one ticket.', '*And the numbers are drawn at noon.'], [[2.4, 'fifty'], [3.3, 'ticket', -.3], [5.6, 'drawn', -.1]], { from: .9 }),
  TALE(50, 3, ['And when it’s over,', '*say so. Right away.'], [[1.5, "it's", -.2], [3.8, 'over', .1], [5.6, 'away', -.1]], { end: 7.6 }),
  { fade: .6, say: ['*You don’t need a bigger shop. You need a door.', BIO] },
] });
