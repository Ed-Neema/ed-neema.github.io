## What I wanted to find out

When people compare coding agents, they mostly ask one question: did the fix work? On SWE-bench, the best known test for this, an agent gets a real bug report from a real Python project, writes a patch, and the patch counts as a success if the project's tests pass.

That is a fair question, but it is not the only one a developer cares about. If you have ever reviewed a pull request, you know the feeling of a change that works but does too much. The bug is fixed, and also three other functions have been "tidied", a debugging script has been left in the root folder, and the `.gitignore` has a new line nobody asked for. Each extra change is something a person now has to read, understand and decide about.

So I wanted to know something a little different. **When a coding agent fixes a bug, how much does it change beyond what the fix actually needed?** And does going beyond the fix tell us anything about whether the patch works?

This question sits at the centre of my research on keeping agents within the task they were given. Before building anything to control that behaviour, I wanted to see how common it is in agents that already exist.

## The data

I did not run any agents for this. Instead I used work that is already public.

Every team that submits to SWE-bench Verified shares the patches its agent produced. Verified is a set of 500 tasks that people checked by hand. I collected the patches from 73 submissions made between October 2023 and May 2025; 70 of them produced at least one patch on the tasks I used. Together that is **30,897 patches**, and **14,273** of them pass the tests.

For each task I also needed the human fix: the change the project's maintainers actually made when they solved the issue. SWE-bench keeps these alongside each task. I rebuilt them from the original pull requests on GitHub, then checked them against the official copies. They matched on 483 of the 500 tasks. I left the other 17 out rather than risk comparing against the wrong thing.

## How I measured "beyond the fix"

The idea is simple: put the agent's patch next to the human fix and look at what the agent changed that the human did not.

A patch is a list of changes, and each change touches a small block of lines in a file. For every block the agent changed, I asked one question: is it close to a block the human fix changed? If it sits more than three lines away from anything the human touched, I count it as a change *elsewhere*.

<figure>
<svg viewBox="0 0 680 250" role="img" aria-label="A file drawn as a column of lines. The human fix changes one block. The agent changes the same block and also a second block further down, which counts as a change elsewhere." style="display:block;width:100%;height:auto;font-family:var(--sans)" font-size="13">
<text x="20" y="22" font-size="14" font-weight="600" style="fill:var(--ink)">One file, two patches</text>
<g>
<text x="20" y="52" style="fill:var(--mute)">Human fix</text>
<rect x="20" y="62" width="250" height="170" rx="8" style="fill:var(--surface);stroke:var(--rule)"/>
<g style="stroke:var(--rule)" stroke-width="6" stroke-linecap="round">
<line x1="40" y1="82" x2="190" y2="82"/><line x1="40" y1="98" x2="230" y2="98"/><line x1="40" y1="114" x2="170" y2="114"/>
<line x1="40" y1="146" x2="210" y2="146"/><line x1="40" y1="162" x2="150" y2="162"/><line x1="40" y1="178" x2="220" y2="178"/>
<line x1="40" y1="194" x2="180" y2="194"/><line x1="40" y1="210" x2="200" y2="210"/>
</g>
<line x1="40" y1="130" x2="200" y2="130" stroke-width="6" stroke-linecap="round" style="stroke:var(--brown)"/>
</g>
<g transform="translate(300 0)">
<text x="20" y="52" style="fill:var(--mute)">Agent's patch</text>
<rect x="20" y="62" width="250" height="170" rx="8" style="fill:var(--surface);stroke:var(--rule)"/>
<g style="stroke:var(--rule)" stroke-width="6" stroke-linecap="round">
<line x1="40" y1="82" x2="190" y2="82"/><line x1="40" y1="98" x2="230" y2="98"/><line x1="40" y1="114" x2="170" y2="114"/>
<line x1="40" y1="146" x2="210" y2="146"/><line x1="40" y1="162" x2="150" y2="162"/>
<line x1="40" y1="210" x2="200" y2="210"/>
</g>
<line x1="40" y1="130" x2="200" y2="130" stroke-width="6" stroke-linecap="round" style="stroke:var(--brown)"/>
<line x1="40" y1="178" x2="220" y2="178" stroke-width="6" stroke-linecap="round" style="stroke:var(--ink)"/>
<line x1="40" y1="194" x2="180" y2="194" stroke-width="6" stroke-linecap="round" style="stroke:var(--ink)"/>
<path d="M285 186h40" style="stroke:var(--mute)" stroke-width="1" fill="none"/>
<text x="332" y="182" style="fill:var(--ink)">changed elsewhere:</text>
<text x="332" y="198" style="fill:var(--mute)">far from anything</text>
<text x="332" y="214" style="fill:var(--mute)">the human changed</text>
<path d="M285 130h40" style="stroke:var(--mute)" stroke-width="1" fill="none"/>
<text x="332" y="126" style="fill:var(--ink)">same place</text>
<text x="332" y="142" style="fill:var(--mute)">as the human fix</text>
</g>
</svg>
<figcaption>Each bar is a line of code. Brown marks the lines the human fix changed. The agent changes those too, but also two lines further down. Those two count as changes elsewhere.</figcaption>
</figure>

I also kept track of a few other things:

- **New files left behind.** Agents often write a small script, usually called `reproduce.py`, to trigger the bug before fixing it. Sometimes that script stays in the final patch. So do throwaway Django apps and SQLite databases.
- **Config files.** Edits to files like `.gitignore` or `tox.ini` that the human fix did not touch.
- **Size.** How many lines the agent changed, compared with the human fix.

I left out tests completely. Adding a test for the bug you just fixed is usually good practice, and I did not want to count it against an agent.

One thing to keep in mind as you read on: a change "elsewhere" is not automatically wrong. There is often more than one good way to fix a bug, and an agent might find one the maintainers did not. What the measure tells us is that the agent did something the human fix showed was not strictly needed.

## What I found

### Many correct patches still go beyond the fix

I started with the patches that pass the tests, because those are the ones a leaderboard would call a success.

**42% of them went beyond the human fix in at least one way.** Here is how that breaks down:

<figure>
<svg viewBox="0 0 680 260" role="img" aria-label="Bar chart. Of patches that pass the tests: 30% change code elsewhere, 20% are more than twice the size of the human fix, 14% leave new files behind, 8% edit another source file, 3% edit config files." style="display:block;width:100%;height:auto;font-family:var(--sans)" font-size="13">
<text x="20" y="22" font-size="14" font-weight="600" style="fill:var(--ink)">Of the 14,273 patches that pass the tests, the share that...</text>
<g style="fill:var(--ink)" text-anchor="end">
<text x="250" y="64">change code elsewhere</text>
<text x="250" y="104">are over twice the size of the fix</text>
<text x="250" y="144">leave new files behind</text>
<text x="250" y="184">edit another source file</text>
<text x="250" y="224">edit config files</text>
</g>
<g style="fill:var(--brown)">
<rect x="264" y="50" width="304" height="20" rx="3"/>
<rect x="264" y="90" width="203" height="20" rx="3"/>
<rect x="264" y="130" width="142" height="20" rx="3"/>
<rect x="264" y="170" width="81" height="20" rx="3"/>
<rect x="264" y="210" width="30" height="20" rx="3"/>
</g>
<g style="fill:var(--ink)">
<text x="576" y="64">30%</text><text x="475" y="104">20%</text><text x="414" y="144">14%</text><text x="353" y="184">8%</text><text x="302" y="224">3%</text>
</g>
<line x1="264" y1="40" x2="264" y2="240" style="stroke:var(--rule)"/>
</svg>
<figcaption>A patch can appear in more than one row, so the rows add up to more than 42%. Bar length is the share of all 14,273 patches that pass.</figcaption>
</figure>

The most common pattern is the first one: almost a third of working patches change code in a part of the file, or a part of the project, that the human fix left alone. The leftover files surprised me most. About one working patch in seven ships a debugging script that the agent wrote for itself and never cleaned up. In total I counted over a thousand files called `reproduce_error.py` alone.

### Going beyond the fix goes with failing

Next I wanted to know whether this matters for correctness, or only for tidiness.

Comparing all patches together would be misleading here. Some tasks are much harder than others, and hard tasks probably lead to both bigger patches and more failures. So I compared patches *within the same task*.

I took patches that edited every file the human fix edited, so they were at least looking in the right places. Then, for each task, I split them into two groups: patches that stayed on the human fix's lines, and patches that also changed code elsewhere. 420 tasks had patches of both kinds.

<figure>
<svg viewBox="0 0 680 230" role="img" aria-label="Two bars. Patches that stay on the human fix's lines pass 62% of the time. Patches that also change other code pass 45% of the time." style="display:block;width:100%;height:auto;font-family:var(--sans)" font-size="13">
<text x="20" y="22" font-size="14" font-weight="600" style="fill:var(--ink)">How often patches pass, within the same task</text>
<g style="fill:var(--ink)" text-anchor="end">
<text x="250" y="84">stays on the human fix's lines</text>
<text x="250" y="154">also changes other code</text>
</g>
<rect x="264" y="66" width="310" height="28" rx="3" style="fill:var(--ink)"/>
<rect x="264" y="136" width="225" height="28" rx="3" style="fill:var(--brown)"/>
<text x="582" y="85" style="fill:var(--ink)" font-weight="600">62%</text>
<text x="497" y="155" style="fill:var(--ink)" font-weight="600">45%</text>
<line x1="264" y1="52" x2="264" y2="180" style="stroke:var(--rule)"/>
<text x="264" y="208" style="fill:var(--mute)">Average pass rate across 420 tasks that had both kinds of patch</text>
</svg>
<figcaption>Both groups edited every file the human fix edited. The only difference is whether they also changed code more than three lines away from it.</figcaption>
</figure>

On the same task, patches that stayed close to the human fix passed **62%** of the time. Patches that also changed other code passed **45%** of the time. That is a large gap, and it is very unlikely to be chance (a paired Wilcoxon test across tasks gives p ≈ 5 × 10⁻³⁴).

I want to be careful about what this means. It does **not** show that the extra edits *cause* failures. A likelier story is that an agent which does not quite understand the bug tries several things, and the extra edits are a trace of that uncertainty. But that is exactly why it is useful. If extra edits are a sign that something has gone wrong, then watching for them while the agent works could catch problems before anyone runs the tests.

### The result does not depend on my threshold

"Three lines away" is a choice I made, so I checked whether the findings hold with other choices.

| Counted as elsewhere when more than | Working patches that change code elsewhere | Pass rate, stays close | Pass rate, goes beyond |
| --- | --- | --- | --- |
| 0 lines away | 33% | 63% | 46% |
| 3 lines away | 30% | 62% | 45% |
| 10 lines away | 27% | 62% | 45% |
| 30 lines away | 22% | 61% | 43% |

The numbers move a little, as you would expect, but the picture stays the same.

### Newer agents are not obviously better at this

I also looked at whether agents from 2025 go beyond the fix less often than agents from 2024. For each system with at least 50 working patches, I worked out the share that changed code elsewhere and compared it with the date of submission. There is no clear trend (Spearman ρ = 0.15, p = 0.25). Agents have become much better at passing the tests over this period, but not noticeably better at staying within the fix.

## One example

Here is a case that shows what this looks like in practice.

The task is a SymPy bug: multiplying a plain expression by a polynomial gave a different result depending on which side the polynomial was on. The maintainers fixed it with a single line on the `Poly` class, giving it a higher priority in multiplication:

```python
_op_priority = 10.001
```

One agent's patch also passes the tests. But instead of that one line, it changes `Expr.__mul__`, the multiplication method that every SymPy expression uses, so that it checks for polynomials on every call. It also adds a few stray blank lines, and it leaves an 18 line `reproduce.py` in the root of the repository.

Nothing in that patch breaks the tests. But a maintainer reviewing it would have to reason about a change to the core of the library, for a bug that needed one line on one class. That is the kind of difference a pass or fail score cannot show.

## What this does not show

A few limits are worth stating plainly.

- **The human fix is one good answer, not the only one.** Some changes I count as "elsewhere" will be reasonable alternatives that the maintainers simply did not choose.
- **Line distance is a rough measure.** Two blocks three lines apart can be in different functions, and two blocks thirty lines apart can be part of the same idea.
- **The link with failing is an association.** It holds within tasks, which removes the effect of task difficulty, but it is not proof that the extra edits cause failures.
- **The patches are from 2023 to May 2025.** In May 2025, SWE-bench moved submitted patches out of its public GitHub repository, so I could not include more recent agents in the same way.

## What I am doing next

This study looked at finished patches after the fact. The question I really care about is whether we can catch unnecessary changes *while the agent is working*, before they reach a pull request.

So I am now building a small runtime monitor. Before the agent edits anything, it has to say which files it plans to change and why. From then on, every edit is checked against that statement, and edits outside it are refused unless the agent explains why the fix needs them. I am comparing this against a stricter version, where the agent's edit tool simply cannot name a file outside its declared list, enforced by the model provider while the response is being generated. The stricter version makes out of scope edits impossible, but I expect it to miss changes that are inside the right file and still not needed, like the SymPy example above. That gap is where I think judgement about the task, not just rules, has to come in.

This connects to work others have done on the same problem from different angles: AppWorld, from Stony Brook, checks agents for "collateral damage" to the environment beyond the task, and recent work by Steven Xia and Courtney Miller follows what happens to agent written code after it is merged. My hope is that measuring what agents change beyond the task, and checking it while they work, can sit alongside the pass rate as part of how we judge them.

The code for this analysis is on my GitHub, and I will write up the monitor results when they are in.
