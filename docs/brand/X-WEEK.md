# @Swornfund: Dec 1–7 posting plan (for your OK)

Everything below goes out from @Swornfund in Claude's browser. Times are Lagos (WAT).
Facts only: every number is true on mainnet today (8 funds, 3 USDG in "Ai", 1 rebalance, contracts on Sourcify, app on DeWEB).

---

## Today, Tue Dec 1

### A. Article (publish now, ~12:30)
**Cover:** x-week/article-cover.jpg (the wordmark frame, 5:2).
**Title:** Why we sealed a fund's rules in a chip

**Body:**

Every fund makes a promise. "We hold big tech." "We cut losers fast." "We go to cash when everything falls." You read the promise, you put money in, and then you hope the manager keeps it.

Most of the time nothing stops them from changing course. Strategies drift. A rule that sounded firm in the pitch quietly becomes a suggestion. You find out after the fact, if at all.

Sworn is our answer to that. It's live on @XLayerOfficial mainnet today.

**What Sworn does**

Anyone can launch a fund that holds up to four tokenized stocks on X Layer: NVIDIA, the S&P 500, SpaceX, Microsoft, Meta, gold, BTC and ETH. You write the rules in plain words, for example:

"Hold 60% NVDA and 40% SPY. If NVDA falls 5%, cut it to half. Stop-loss at 15%, and stay out until it recovers. If everything falls, go to cash."

Sworn compiles those rules into a chip: a circuit of NAND gates and memory latches. Then it tapes that chip out on a @TapeOutWorld processor on X Layer. Once it's taped out, nobody can edit it. Not investors, not us, not even the person who launched the fund.

[image: posts/post-09.png]

**How the fund runs**

Anyone can deposit USDG and get shares at today's value. Prices come from 30-minute Uniswap averages, so one big trade can't move them.

Once a period, anyone can press Rebalance. The fund turns prices into yes-or-no signals ("did NVDA fall 5% since last time?"), feeds them to its chip, and the chip answers with a weight for each stock. The fund trades toward those weights on Uniswap and logs everything on chain: the prices, the bits the chip saw, its answer and the trades. Whoever presses the button can't steer the result.

Anyone can withdraw their exact slice of every holding at any time. A withdrawal doesn't need a price, so it always works.

[image: posts/post-02.png]

**Why a chip and not a normal contract**

A contract with an owner can be upgraded or paused. A taped-out circuit can't. Its whole logic is a few dozen gates that anyone can read, draw and run again. That's what turns the rules into a promise you can check.

The memory matters too. A stop-loss that forgets will sell on a dip, buy back on a 1% bounce, and sell again. A Sworn chip has a latch: when the stop fires, it stays out until the stock recovers past the line set at launch.

**The chip is the business**

Every fund's chip is an NFT. Whoever holds it earns half the yearly fee (set at launch, 1% on our demo funds). Because the rules can never change, the NFT is the strategy plus its track record, and it can be sold.

Any fund can be forked. A fork runs its parent's chip inside its own, untouched, through a TapeOut REF, and adds new rules on top. It sends 20% of its own chip holder's share of the fee to the parent chip's holder, for as long as it runs. "AI + Market, Safer" on mainnet does exactly that.

[image: posts/post-03.png]

**Don't trust us**

Every fund page has a Chip Lab: move a price and watch the real chip decide, gate by gate, in your browser. Then TapeOut's evaluator on X Layer runs the same chip and returns the same bits.

There's also a "Check it yourself" button that re-runs every claim from chain data, and one command does it for every fund: node scripts/verify.mjs --all. The contracts are verified on Sourcify, and the app itself is published on X Layer through TapeOut DeWEB as 1.2.445.tape.

[image: posts/post-05.png]

**Where it stands**

8 funds are live on mainnet. The first real money went in today, from two wallets, and the first rebalance is on chain. It's early and small on purpose: we wanted every piece real before we asked anyone to trust it.

Sworn is our entry to X Layer TapeOut Accelerate. If you trade by a rule, try typing it in. You'll see the chip it becomes.

App: sworn.nerom.site
DeWEB: 1.2.445.tape
Code: github.com/neromtoobad/sworn

Rules, not advice. Tokenized stocks can fall. Read a fund's rules before you invest.

---

### B. Quote @TapeOutWorld (right after the article)
**Quotes:** https://x.com/TapeOutWorld/status/2127353476925825124 ("Building an application is only the beginning. What service does it actually provide? Who are the real users? Why would they pay…")
**Image:** post-04 (Every fund is a chip NFT)

> Our answers, for Sworn:
>
> Service: a stock fund whose rules are a @TapeOutWorld chip, so nobody can change them after launch.
> Users: traders who already post their rules, and people who want to read the rules before they invest.
> Why pay: the chip NFT earns half the fee, forks pay the parent chip 20% of their holder's share.
> Why come back: it rebalances every day.

### C. Quote @XLayerOfficial (right after B)
**Quotes:** https://x.com/XLayerOfficial/status/2127689676815217002 ("$420M in DeFi TVL…")
**Image:** post-02 (Move a price. Watch the chip decide.)

> That liquidity is what makes Sworn work. Every Sworn fund prices its stocks from 30-minute Uniswap averages on @XLayerOfficial and trades there when its chip says so.
>
> Stock funds that keep their word: sworn.nerom.site

### D. Replies (right after C)
1. **To** https://x.com/TapeOutWorld/status/2127673154046931298 (simplicity, not complexity). **Image:** x-week/reply1-rules.jpg
   > Agreed. On Sworn you write a fund's rules in plain words ("if NVDA falls 5%, cut it to half") and we compile them into the circuit. Nobody has to see a gate unless they want to.
2. **To** https://x.com/TapeOutWorld/status/2127708505998324077 (bring blockchain to apps people already need). **Image:** x-week/reply2-check.jpg
   > A stock fund is an app people already use. What the chain adds is a promise you can check: on Sworn the rules are a TapeOut chip that can't be changed after launch.
3. **To** https://x.com/XLayerOfficial/status/2122993256497590324 (Morpho + xStocks). **Image:** x-week/reply3-league.jpg
   > Tokenized stocks on X Layer are getting real uses. We built funds on them: pick up to 4, set the rules, and the rules are sealed in a TapeOut chip. sworn.nerom.site

### E. Demo video (scheduled 18:00 today)
**Video:** sworn-demo.mp4 (2:30)
**Quotes:** our launch post https://x.com/Swornfund/status/2127321317636477292

> Sworn in 2:30, with Chinese subtitles: launch a stock fund, watch its chip decide, put real money in, fork it, and check every claim yourself.
>
> Built on @XLayerOfficial with @TapeOutWorld circuits.
>
> sworn.nerom.site

---

## Scheduled, Dec 2–7 (3 a day: 09:00, 15:00, 20:00)
Every post carries media. posts/ = the brand kit; x-week/ = clean stills from the demo video (no subtitles).

| When | Post | Image |
|---|---|---|
| Wed 2, 09:00 | **How a rebalance works** | x-week/wed2-0900-rebalance.jpg |
| Wed 2, 15:00 | **Real money** | x-week/wed2-1500-real-money.jpg |
| Wed 2, 20:00 | **The chip owns the fund** | post-04 |
| Thu 3, 09:00 | **Fork a fund** | post-03 |
| Thu 3, 15:00 | **Spotlight: AI + Market, Safer** | post-06 |
| Thu 3, 20:00 | **Check it yourself** | post-05 |
| Fri 4, 09:00 | **A stop-loss with memory** | post-08 |
| Fri 4, 15:00 | **Your rule as a fund** | post-09 |
| Fri 4, 20:00 | **Prices nobody can push** | x-week/fri4-2000-prices.jpg |
| Sat 5, 09:00 | **Withdraw any time** | x-week/sat5-0900-withdraw.jpg |
| Sat 5, 15:00 | **The app lives on X Layer** | x-week/sat5-1500-deweb.jpg |
| Sat 5, 20:00 | **One command checks every fund** | x-week/sat5-2000-verify.jpg |
| Sun 6, 09:00 | **Why a chip, not a contract** | x-week/sun6-0900-chip.jpg |
| Sun 6, 15:00 | **Same answer on chain** | x-week/sun6-1500-same-answer.jpg |
| Sun 6, 20:00 | **Launch in a minute** | x-week/sun6-2000-launch.jpg |
| Mon 7, 09:00 | **Read the source** | x-week/mon7-0900-sourcify.jpg |
| Mon 7, 15:00 | **Who earns** | x-week/mon7-1500-who-earns.jpg |
| Mon 7, 20:00 | **Our Accelerate entry** | post-01 |

**Wed 2, 09:00: How a rebalance works**
> What happens when anyone presses Rebalance on a Sworn fund:
>
> 1. The fund reads 30-minute prices from Uniswap
> 2. It turns them into bits and feeds them to its chip on @TapeOutWorld
> 3. The chip returns the weights
> 4. The fund trades toward them and logs every bit on chain
>
> No manager. No override.

**Wed 2, 15:00: Real money**
> The first real money is in a Sworn fund on @XLayerOfficial mainnet.
>
> Two wallets put 1 and 2 USDG into "Ai", a fund whose rules are sealed in chip #12. Small on purpose: we wanted the whole loop real before asking anyone else to trust it.
>
> Each wallet can withdraw its exact slice at any time.

**Wed 2, 20:00: The chip owns the fund**
> Every Sworn fund is a chip NFT.
>
> Whoever holds it earns half the fund's yearly fee. The rules can never change, so the NFT is the strategy plus its track record.
>
> A strategy with a good record is something you can sell.

**Thu 3, 09:00: Fork a fund**
> You can fork any Sworn fund.
>
> Your chip runs the parent's chip inside it, untouched, through a @TapeOutWorld REF, then adds your rules. You only pay for your own gates.
>
> 20% of your chip's share of the fee goes to whoever holds the parent chip, for as long as your fork runs. Live on @XLayerOfficial mainnet.

**Thu 3, 15:00: Spotlight: AI + Market, Safer**
> Fund: AI + Market, Safer
> Holds: NVDA + SPY
> Rules: runs "AI + Market"'s chip first, untouched. Then holds less NVDA, more SPY, a 15% stop-loss, and goes to cash if everything falls 5%.
>
> Sealed in chip #9. Rules, not advice. Read them before you invest: sworn.nerom.site

**Thu 3, 20:00: Check it yourself**
> Don't trust our page. Every Sworn fund has a "Check it yourself" button.
>
> Your browser reads the chip from chain, checks it matches the written rules on every input, asks @TapeOutWorld's evaluator to run it, and replays every rebalance from its logged prices.

**Fri 4, 09:00: A stop-loss with memory**
> Most stop-loss rules forget. The price dips, you sell, it bounces 1%, the rule buys back in, and you sell again.
>
> A Sworn chip has memory: a latch gate. When the stop fires, the latch flips and the fund stays out until the stock recovers past the line set at launch.
>
> It's logic in a @TapeOutWorld circuit, not a setting anyone can switch off.

**Fri 4, 15:00: Your rule as a fund**
> Got a rule you trade by? "Sell half of NVDA if it drops 5%." "Go to cash if everything falls."
>
> Type it into Sworn in plain words. You'll see the chip it becomes, and you can launch it as a fund other people can join.
>
> Reply with your rule and we'll post its chip.

**Fri 4, 20:00: Prices nobody can push**
> Sworn funds don't read a single live price. They read 30-minute averages from Uniswap pools on @XLayerOfficial, so one big trade can't push a fund into selling.
>
> And a withdrawal doesn't need a price at all, so it always works.

**Sat 5, 09:00: Withdraw any time**
> On Sworn you never wait for a manager to let you out.
>
> Burn your shares and you get your exact slice of every holding the fund has, at any time. No price check, no queue, no lockup.

**Sat 5, 15:00: The app lives on X Layer**
> The Sworn app isn't only on our server. The whole build is published on @XLayerOfficial through @TapeOutWorld DeWEB.
>
> Open 1.2.445.tape (or 1-2-445.tapekit.org) and you get the same app, served from chain.

**Sat 5, 20:00: One command checks every fund**
> One command checks every Sworn fund from chain data:
>
> node scripts/verify.mjs --all
>
> It reads each chip, runs its rules on every input, compares with @TapeOutWorld's evaluator on chain, and replays every logged rebalance.
>
> github.com/neromtoobad/sworn

**Sun 6, 09:00: Why a chip, not a contract**
> Why put a fund's rules in a chip instead of a normal smart contract?
>
> A contract with an owner can be upgraded or paused. A taped-out @TapeOutWorld circuit can't. No admin key, no upgrade, no pause.
>
> And its whole logic is a few dozen gates anyone can read.

**Sun 6, 15:00: Same answer on chain**
> In the Sworn Chip Lab you move a price and the chip decides, gate by gate, in your browser.
>
> Then @TapeOutWorld's evaluator on @XLayerOfficial runs the same chip with the same inputs. Same bits back, every time.
>
> Try it, no wallet needed: sworn.nerom.site

**Sun 6, 20:00: Launch in a minute**
> Launching a Sworn fund:
>
> 1. Pick up to 4 tokenized stocks
> 2. Write the rules in plain words
> 3. Check the chip it becomes
> 4. Launch, and the chip NFT is yours
>
> After that, the rules are sealed. sworn.nerom.site

**Mon 7, 09:00: Read the source**
> Every Sworn contract on @XLayerOfficial is verified on Sourcify: exact match, so the code you read is the code that runs.
>
> The chips are public too. Read the source, then read the rules.

**Mon 7, 15:00: Who earns**
> Who earns on Sworn:
>
> - Half of each fund's yearly fee goes to whoever holds its chip NFT
> - Half goes to the Sworn treasury
> - A fork sends 20% of its holder's half to the parent chip's holder
>
> The fee is set at launch and sealed with the rules.

**Mon 7, 20:00: Our Accelerate entry**
> Sworn is our entry to @XLayerOfficial × @TapeOutWorld Accelerate.
>
> Stock funds whose rules are sealed in a chip, live on mainnet, with forks, chip NFTs and checks anyone can run.
>
> App: sworn.nerom.site
> Code: github.com/neromtoobad/sworn

---

## Not scheduled, posted live when it happens
- **First real swap** (after a rebalance on "Ai" from 09:28 Lagos on Wed 2): the decision log row and the swap tx, quoting the Wed 2 15:00 "Real money" post.
