# First-use check: Landing page

Run on 2026-12-30 on the approved screen, in Storybook, at 390 × 844 and
1440 × 900.

**Limits of this check**
- The Playwright browser server in `.mcp.json` wasn't connected, so flow's
  `first-time-user` agent couldn't start. Two general agents followed its
  instructions through a scripted browser instead.
- Both reported that project background was in their context before they saw the
  page. They knew it was an espresso journal. "I understood it at once" is
  therefore weak evidence; what confused them anyway is stronger.
- "Start your journal" leads nowhere on this screen, so what follows wasn't
  tested.

## Summary

Both visitors completed all four goals, with no blockers. Both said the example
shot explained Tare better than the text, and that saying when to choose
something else made them trust the page.

| Severity | Problem | Seen by | Suggested change |
| --- | --- | --- | --- |
| Major | "Sour and bitter at once" answers "Add a puck screen next time". Neither knew what that is, and it sounds like a purchase. | Both | Take this taste out of the example. The other three give a clear change. |
| Major | The page never says whether a scale and timer are needed. The app saves dose, yield and time with every shot. | Phone | Say so in the last step: "Weigh and time a shot, then say how it tasted". |
| Major | "Is Tare right for you?" speaks to people with a notebook or an app, not to someone who goes by feel. | Phone | Add "If you go by feel" as the first row. |
| Major | Someone without a machine has nowhere to go after the page. | Laptop | A filled-in sample journal. New scope: a feature of its own, not part of this page. |
| Minor | Dose, yield and 1 : 2.1 are large and unexplained. | Both | One line under the example's title: coffee in, espresso out, and how long it took. |
| Minor | The advice card repeats the taste and never says why. | Both | A change to the app's own card, so not part of this page. |
| Minor | "Burrs" and "re-dial" read as insider words. | Both | Reword that section in plain language. |
| Minor | On a phone the taste buttons are below the first screen. | Phone | None: the headline and the line under it carry the first screen. |
| Minor | The note on where the journal is kept doesn't say what could be lost. | Phone | "Link a Google account to keep your journal if you change phone or clear this browser." |

## Compared with intent

| Point in the spec | What they understood | Group |
| --- | --- | --- |
| An espresso journal, from the headline and the line under it | Both said so, but both had background | Understood as intended (weak evidence) |
| Works towards your taste | Both: say the taste, get one change | Understood as intended |
| Works with your own equipment | Phone: "I don't need fancy gear". Laptop: the headline alone "could be selling a machine, beans or a course" | Understood as intended, with the line under it |
| One change to try after an off shot | Both, except for the puck screen | Understood as intended |
| Grind follows the beans' age | Both followed the 15.0 to 14.5 example | Understood as intended |
| Recipes follow a grinder service | Laptop understood it; phone skimmed it as "not for me" | Understood, but not valued by a beginner |
| Separate recipes for each person | Both | Understood as intended |
| When to choose something else | Both, and it earned trust | Understood as intended |
| How to start | Both know the steps; neither knows if measuring is needed | Never discovered: the page doesn't say |

## The phone visitor's report

**Independence note:** Project background was in my context and did give things away. It said Tare is an espresso journal with dial-in advice for home enthusiasts, that it adjusts for grind drift, that it uses anonymous accounts linkable to Google, and that this page was meant to explain what the tool is and why to pick it. It also included feedback that an earlier wording was off-putting. So my first impression is not truly blind. I based everything below on what was on screen, but treat "I understood it immediately" as weaker evidence than usual. I opened only the instructions file and the screenshots.

### 1. First impression (first screen only, before scrolling)

**In one sentence:** it's a free espresso diary for people who make coffee at home, where I record a cup, say how it tasted, and it tells me one thing to change next time.

- **Who it's for:** home espresso makers, so probably me. "On your own machine" suggests I don't need fancy gear.
- **What I can do:** start a journal, or try an example.
- **What I'd try first:** the example, not the button. The four big numbers looked a bit technical. I couldn't yet see what I was supposed to "try", because the taste buttons were below the edge of the screen.

### 2. Goals

#### Goal 1: What is this, and is it for me? Done (2 steps)
1. Read the headline and the paragraph under it. "Log a shot, say how it tasted, and Tare suggests one change" was clear. "Log a shot" is slightly insider, but I got it.
2. Much later I reached "Is Tare right for you?". It covers people with a notebook and people with another app. I'm neither: I adjust by feel and write nothing down. I expected an entry for me and didn't find one.

#### Goal 2: What would it do for me? Done (8 steps)
1. Scrolled to the example. "Much too sour" was already selected, with "Grind 2 steps finer, 15 → 13".
2. Tapped "A bit bitter". It changed to "Grind 1 step coarser, 15 → 16". This is where it clicked: I say the taste, it gives me one instruction.
3. Tapped "Much too weak". Got "Stop at 34 g instead of 38 g". I worked out that means less coffee in the cup, but only by matching 38 with "Yield" above. It also assumes I weigh my cup as it pours, and I don't necessarily do that.
4. Tapped "Sour and bitter at once". Got "Add a puck screen next time". I don't know what that is. It sounds like something I'd have to buy. There is no explanation.
5. Each answer only repeats the taste I tapped underneath. I hoped for a short "because…". I'd be following orders without learning anything.
6. Read "Beans age, and your grind follows". The idea is useful, and may explain why my good cups stop being good. The 15.0 → 14.5 card was easy to follow. "Once you've saved a recipe and measured a few shots" tells me this comes later, not on day one.
7. Read "Service the grinder, re-dial one coffee". I have never changed burrs and have one bag open at a time. I skimmed it as not for me.
8. Read "One kitchen, different tastes". Clear, and nice if someone else drinks my coffee. The row "18.0 g → 36.0 g · 29.0s" took a second look.

#### Goal 3: Why this over what I do now, or other things? Done with difficulty (4 steps)
1. Looked for a comparison and found "Is Tare right for you?" about three-quarters of the way down.
2. "If you keep a notebook": not me, but I took from it that it suggests what to try next and remembers what worked.
3. "If you use another espresso app": the difference given is the grinder servicing and separate recipes per person. Neither matters much to me.
4. "When to choose something else": honest, and it made me trust the page more. I don't use Bluetooth scales or pressure graphs, so I'm not ruled out.

I had to build my own reason: right now I guess and forget, and this would remember and give me one change. The page never says that to someone who goes by feel. It also doesn't answer why I wouldn't just look up "espresso too sour".

#### Goal 4: Would I go ahead, what must I do, what does it cost? Done with difficulty (4 steps)
1. "Free, in your browser, with no sign-up" is under both buttons. Very clear on money.
2. The three steps at the bottom (add machine, grinder and basket; add the bag; pull a shot and say how it tasted) are short and doable. I'm unsure about "basket": I don't know which one I have or whether I'd need its size.
3. Hesitated over effort. The example has weights to a tenth of a gram and a time. Step 3 only says "pull a shot and say how it tasted", with nothing about weighing or timing. **I don't know whether I need a scale and timer.** Nobody tells me.
4. Tapped "Start your journal" at the bottom. Nothing happened, as I'd been told to expect. I expected a screen asking for my machine and grinder.

**Decision:** yes, I'd probably try it once, because it's free and there's no sign-up. If the first screen demanded numbers I don't measure, I'd leave.

### 3. How I understand the product

Tare is a free web page that works as a coffee diary with advice. I tell it my equipment and beans, record what I did for each espresso and how it tasted, and it suggests one change for the next. Over time it learns how my beans change as they age and shifts my grind setting. It can hold separate recipes for other people at home.

I only saw one page:
- **Top:** what it is, and a start button.
- **Example:** shows how a taste turns into advice.
- **Middle:** three things it does over time.
- **"Is Tare right for you?":** comparison with other options.
- **Bottom:** how to start and where my data lives.

### 4. Words and icons

| Term | What I guessed | How sure |
|---|---|---|
| Tare (name) | The zero button on a scale | Guessing |
| Logo (rounded shape with a wavy line) | A coffee bean | Guessing |
| Log a shot | Write down an espresso I made | Sure |
| Grind 15 | The number on my grinder's dial | Sure |
| "Steps" finer/coarser | Clicks or numbers on my dial; mine may not match | Guessing |
| Dose | Ground coffee going in | Fairly sure (Guessing) |
| Yield | Coffee that ends up in the cup | Guessing |
| 1 : 2.1 | Some ratio, unlabelled; perhaps coffee in to coffee out | Guessing |
| Puck screen | Some accessory | No idea |
| Recipe | My saved settings for a coffee | Sure |
| Burrs | The grinding parts inside the grinder | Guessing |
| Re-dial | Find the right setting again | Guessing |
| Washed / natural | Types of bean | No idea |
| Basket | The metal cup the coffee sits in | Guessing |
| Pressure graphs | Something fancy machines do | Guessing |
| "Belongs to this browser" | Only on this phone; lost if I clear it or change phone | Guessing |

### 5. Problems

**Blocker:** none.

**Major**
1. **Doesn't say whether I need a scale or timer.** Example and three steps (Goal 4, step 3). The example depends on weights and seconds, but the steps don't mention measuring. This is the real cost to me and the main thing that could stop me. *Heuristic: match between system and the real world / help and documentation.*
2. **No case for someone who goes by feel.** "Is Tare right for you?" (Goal 3, steps 1–4). It speaks to notebook and app users only, so I had to work out my own reason. *Heuristic: match between system and the real world.*
3. **"Add a puck screen next time" is unexplained.** Example, fourth taste (Goal 2, step 4). Unknown term, sounds like a purchase, and gives me nothing to do tomorrow morning. It breaks the simple "one change" promise. *Heuristic: match between system and the real world / help and documentation.*

**Minor**

4. **The advice has no reason.** Example card (Goal 2, step 5). It repeats my taste instead of saying why. *Heuristic: visibility of system status / help and documentation.*
5. **"Stop at 34 g instead of 38 g" doesn't say grams of what.** Example (Goal 2, step 3). I had to connect it to "Yield". *Heuristic: recognition rather than recall.*
6. **"Dose", "Yield" and "1 : 2.1" have no plain-language hint.** Example. The ratio has no label at all. *Heuristic: match between system and the real world.*
7. **The part you can try is cut off on the first screen.** "Try it on an example shot" shows four big numbers that look like the thing to use, while the taste buttons are out of sight. I only knew once I scrolled. *Heuristic: visibility of system status.*
8. **Only four tastes, with uneven strengths.** "Much too sour" and "A bit bitter", but no "a bit sour" and no "it was good". I wondered what it says when a cup is great, which is half my mornings. *Heuristic: match between system and the real world.*
9. **The grinder servicing section is aimed at someone keener than me.** "New burrs", "re-dial", three coffees with bean types (Goal 2, step 7). It made me briefly wonder if this is for hobbyists. *Heuristic: match between system and the real world.*
10. **The data note is small, last, and doesn't say what I'd lose.** Bottom of page. "Belongs to this browser until you link a Google account" hints at losing everything but doesn't say so. *Heuristic: error prevention.*

**What worked, and why:** the first paragraph says what it is and what I get in two sentences. The tappable example explained the product better than any text. The "choose something else" part made me believe the rest. Price and sign-up are answered right next to the button.

### 6. Would I come back?

I'd give it one go, probably tomorrow morning, because it costs nothing and the sour/bitter example is exactly the help I lack. Being told one thing to change beats me fiddling at random. Whether I'd come back depends on how much I have to type while half awake. If it wants grams and seconds for every cup, I'd need to start weighing and timing, and nobody warned me about that. I've never kept notes, so "journal" sounds a bit like homework. If I can just enter my grind number and "too sour", I'd likely stick with it. If the advice tells me to buy things I've never heard of, or gives orders without reasons, I'd drift back to doing it by feel within a week.

## The laptop visitor's report

**Was I a fresh visitor? No.** Project background was in my context before I saw the page. It said this is an espresso journal, a portfolio prototype, that it follows how beans change and gives advice, that it supports households, and that its rules are not AI. It also included the owner's wish for a landing page explaining the value. So my "I got it immediately" is weaker evidence than a real stranger's. I based everything below on what the page says, and I opened no code or docs.

### 1. First impression (first screen only, before scrolling)

**In one sentence:** this is a free browser journal for people who make espresso at home; you record a cup, say how it tasted, and it tells you one thing to change next time.

- **Who it's for:** home espresso makers, so not me.
- **What I can do:** start a journal, or play with the example on the right.
- **What I'd try first:** the taste buttons. They're the only part of the card I can use without knowing espresso.
- **What did the explaining:** the paragraph under the headline. "Espresso the way you like it, on your own machine" could be selling a machine, beans or a course.
- **What I didn't follow:** the four big numbers. They take up most of the card and mean little to me.

### 2. Goals

#### Goal 1: What is it, and who is it for? Done (1 step)
1. Read the headline, paragraph and button note. Clear within about ten seconds.

#### Goal 2: What problem does it solve, and how? Done with difficulty (5 steps)
1. "Much too sour" was already selected, with "Grind 2 steps finer, 15 → 13". I saw the pattern: taste in, one instruction out.
2. Clicked "A bit bitter". It changed to "Grind 1 step coarser, 15 → 16". It's the opposite direction and a smaller step for a milder complaint. This was the most convincing moment on the page.
3. Clicked "Sour and bitter at once". It said "Add a puck screen next time". I have no idea what that is. The line below only repeated "Sour and bitter at once", so I got no reason for it. I didn't try "Much too weak".
4. Scrolled. "How finely you grind, how much coffee you use and how much you let run decide the taste" finally explained the numbers, one screen after I needed it. The same paragraph holds the real problem: the right settings keep moving.
5. Read "Beans age, and your grind follows". The 15.0, 0.5 finer, 14.5 sum was easy to follow. The grinder section was harder because of "burrs" and "re-dial", but the three rows all dropping by 3 made the point.

I know what it does. I had to infer how annoying the problem is, because the page never says what goes wrong without the tool (wasted coffee, bad cups, guesswork).

#### Goal 3: What sets it apart? Done (2 steps)
1. Read "One kitchen, different tastes". It needed no espresso knowledge.
2. Read "Is Tare right for you?". Compared with a notebook, it suggests the next step. Compared with other apps, it moves all your recipes together after grinder work and keeps separate recipes per person.

It admits that other apps also suggest changes, and it tells some people to go elsewhere. As someone who hires PMs, I found that the strongest product thinking here. But no app is named and there's no evidence, so I'm taking the claims on trust. The bean-ageing adjustment looked like the cleverest feature, yet the "another espresso app" row doesn't mention it. I can't tell whether it's unique.

#### Goal 4: Is it worth a closer look? Done (2 steps)
**Yes, a short one.** The working example and the honest comparison earn it.

1. Reached the end and pressed the lower "Start your journal". Nothing happened apart from a slight shade change. I expected a first setup screen asking for my machine, grinder and basket. As instructed, I don't count this as a problem.
2. Noticed that all three starting steps need equipment I don't own. Even with a working button, I expect I'd get stuck at step 1.

**What I'd want next:**
- A filled-in example journal I can look around without a machine.
- Who made this, what their role was, and whether it's a real product.
- Why these decisions were made, whether anyone uses it, and what was learned.

#### Where I would really have left
- **Not on the first screen.** The example held me.
- **Most likely at "Service the grinder, re-dial one coffee"**, about a screen and a half down. By then I had the idea, and this section is for insiders. I'd have skimmed to the bottom or closed the tab, and could easily have missed the comparison, which is the best part for me.
- **Certainly at the end**, since nothing there is for someone without a machine.

### 3. How I understand the product

Tare is a free web journal for people with an espresso machine and grinder at home. You record how you made a cup and how it tasted, and it suggests one adjustment. Over time it saves recipes, nudges the grind setting as beans get older, shifts all recipes together after grinder work, and keeps separate recipes for each person in the home.

**The parts of the page:**
- **Top:** says what it is and lets me try the core idea.
- **"Keep it tasting the way you like":** explains why you'd keep using it after the first good cup.
- **Three feature rows:** ageing beans, a serviced grinder, several people.
- **"Is Tare right for you?":** compares it with a notebook and other apps, and says who shouldn't use it.
- **"Start with your next shot":** what setup involves, and the button again.

### 4. Words and icons

| Term | My guess | How sure |
|---|---|---|
| Shot | One espresso | Sure |
| Grind 15 | A setting on the grinder; no unit or scale shown | Guessing |
| Finer / coarser, "steps" | Finer or chunkier grounds; a step is one notch. Finer seems to mean a lower number | Fairly sure (Guessing) |
| Dose | Coffee going in | Guessing |
| Yield | Coffee coming out | Guessing |
| Time 27.6 s | How long the machine runs | Guessing |
| 1 : 2.1 | Unlabelled; perhaps 18 against 38 | Guessing |
| Puck screen | Some accessory | No idea |
| Burrs | Grinder parts that wear out | Guessing |
| Re-dial | Find the right setting again | Guessing |
| Washed / natural | Types of bean | No idea |
| Basket | Part of the machine | Guessing |
| Pressure graphs | Something advanced machines produce | Guessing |
| "18.0 g → 36.0 g · 29.0s" | Coffee in, coffee out, time | Guessing |
| Name "tare" | Possibly the zero button on a scale; not explained | Guessing |
| Logo | A coffee bean in a rounded box | Guessing |

### 5. Problems

**Blocker:** none.

**Major**
1. **No way deeper for someone without a machine** (end of page, goal 4 step 2). The only onward action is starting your own journal, which begins with equipment I don't have. I saw no sample journal. *Match between system and the real world; flexibility and efficiency of use.*
2. **The puck screen suggestion is a dead end** (example card, goal 2 step 3). It's an unknown object with no explanation, and the line below just echoes my click. It also breaks the pattern of adjusting a number, so it looked almost like an accessory plug. *Match with the real world; help and documentation.*

**Minor**
3. **The example never says why** (example card, goal 2 steps 1 to 3). Under each suggestion it repeats the taste I picked. "Finer grounds make it less sour", or similar, would teach me something and show the thinking. *Visibility of system status; help and documentation.*
4. **The numbers come before their explanation** (first screen, goal 2 step 4). Grind, dose, yield and 1 : 2.1 are large and unexplained until a screen later. *Recognition rather than recall.*
5. **The problem is underplayed** (top and second section). The page describes features well but never says what goes wrong today. *Match with the real world.*
6. **Insider wording in the grinder section** (goal 2 step 5). "Burrs" and "re-dial" made me slow down, and this is where I'd likely leave. *Match with the real world.*
7. **The comparison comes late and is vague** (goal 3 step 2). It's most of the way down, names no alternatives, and leaves out bean ageing in the row about other apps. *Aesthetic and minimalist design (priority of information).*
8. **Nothing about who made it or why** (whole page). This may be deliberate for a product page, but I arrived from a portfolio with no explanation. *Help and documentation.*

### 6. Would I come back?

As a user, no: I don't own a machine, and the page is honest that it isn't for me. As someone hiring, I'd keep the tab open for another minute or two, which is more than most portfolio links get. The one-taste, one-change example showed me the idea faster than text could, and telling people when to choose something else suggests someone with judgement. It looks calm and finished. But the page only shows me a product, not how the candidate thinks, and its one button leads to something I can't use. If I couldn't find a sample journal or a short write-up quickly, I'd note "clear, focused, good taste" and move on to the next portfolio.
