# Learning with free AI

This plan uses free AI assistants, but never pays for one: nothing here needs a credit card. Used well, an assistant
is a patient tutor that's awake at midnight. Used badly, it does the thinking for you and you learn nothing. This page
is about the difference, and about the other three things self-study needs: a way to get unstuck, a way to remember,
and a way to check yourself.

## The order: you, then the AI, then the check

1. **You first.** Try the step yourself, with the course and your recipe book, for 20 minutes. Struggling a little is
   how a skill gets into your hands.
2. **Then the AI, as a tutor.** Ask it to explain: why your step failed, what an error means, what a tool's option
   does. Ask for a hint before you ask for the answer.
3. **Then the check.** Treat what it says as a lead, the way you treat EXIF data: check it against the QGIS manual,
   the plan's *Check your answer* numbers, or what happens when you try it.

In Weeks 5 and 6 the order stays the same, but the AI gets a bigger job: once you've written an exercise yourself, a
free coding agent can extend it while you review its work (see the last section).

## Free AI tools

Checked in December 2026. Free plans change, so check the limits when you sign up, and never enter a card: free
trials that ask for one turn into subscriptions.

| Tool | What it's for | Free plan |
| --- | --- | --- |
| **Claude**, **ChatGPT** or **Gemini** (free accounts) | Explaining concepts and errors. The Python course recommends a free Claude account | Free plans with usage limits; no card needed |
| **Google Colab** with Gemini, in **Learn Mode** | Python practice in the browser. Learn Mode makes Gemini guide you step by step instead of writing the code | Free with a Google account |
| **GitHub Copilot Free** in VS Code | Code suggestions, chat, and *agent mode*, which edits files in your project for you (Weeks 5 and 6) | $0, no card: 2,000 completions a month and a limited allowance for chat and agent mode |
| **Google Antigravity** (Individual plan) | A free coding agent, as an app or in the terminal, for when Copilot's allowance runs out | $0, with an agent quota that refills weekly |
| **OpenAI Codex** (with a free ChatGPT account) | Another coding agent, for quick tasks | Included in ChatGPT Free, with limits |

## Getting unstuck

Work down this list in order. Most problems are solved by step 4.

1. **Read the whole error message.** In QGIS, open *View → Panels → Log Messages*: the real error is often there,
   not in the pop-up. In Python, read a traceback **from the bottom up**: the last line says what went wrong,
   and the lines above it say where.
2. **Read the tool's own help.** Every QGIS Processing tool has a help panel on the right of its dialog explaining
   each input. The QGIS User Manual (docs.qgis.org) has a page for every tool.
3. **Explain the problem in writing.** Write in your journal: what I did, what I expected, what happened instead.
   Half the time the answer turns up while you're writing it (it's called rubber-duck debugging).
4. **Ask a free AI tutor**, starting from what you just wrote (see *Asking well*, below).
5. **Search the error text in quotes** with "QGIS" or "geopandas" added. The best results are usually on
   **gis.stackexchange.com**, the QGIS docs, or GitHub issues.
6. **Shrink the problem.** Try the same step on 10 rows, or on one layer in a fresh project. If it works there,
   the problem is in your data, not your method.
7. **Ask a human.** GIS StackExchange (show what you tried), r/QGIS, r/gis, the QGIS mailing lists, or the Belgian
   OSGeo.be mailing list. A good question includes your QGIS version, the tool, the exact error and a screenshot.

**The 20-minute rule:** if you've been stuck for 20 minutes, move to the next step on the list. If you've been stuck
for an hour, write the problem down, move on to the next task, and come back tomorrow. Stuck problems often look
easy the next morning.

## Asking well

- **Give the context:** "QGIS 3.44 on a Mac (or Windows), menus in English", the tool, the exact error, and what you
  tried. Assistants often describe menus from other QGIS versions; if a menu doesn't exist, say which version you have.
- **Ask for an explanation or a hint, not a fix:** "Why does my buffer cover the whole world?" teaches you more than
  "fix my buffer".
- **Ask it to quiz you:** "Ask me five questions about coordinate systems, one at a time, and tell me what I got
  wrong." It makes a good partner for the morning recall questions, after you've answered them alone.
- **Check before you trust:** ask where a menu path or a number comes from, then look it up.

## What stays out of AI chats

What you type or upload may be stored, and sometimes used to train models. Leave out:

- unpublished photos, and anything showing identifiable people who haven't agreed
- sources' names and details, and anything an editor would call confidential
- exact locations that could harm someone (your Day 22 ethics policy applies here too)
- photos that still carry GPS data: strip them first (Day 22)

Course data, open data and error messages are fine.

## Coding with a free agent (Weeks 5 and 6)

A coding agent reads your files, changes them and can run commands. That makes it powerful, and easy to trust too
much. The rules:

1. **Write the exercise yourself first.** The `TODO` files are how you learn the code; the agent comes after.
2. **Save a copy before you start** (a git commit, or a copy of the folder), so you can undo anything.
3. **Ask for one change at a time**, and say what "done" looks like: "add a bar chart of the 10 highest rates, saved
   as a PNG; don't change the calculation".
4. **Read every changed line before you accept it.** If you can't explain a line, ask the agent to explain it, or
   reject the change.
5. **Run it and check the numbers** against an answer you already know. If the numbers moved, find out why.
6. **Say so in your methods note:** which tool, what it did, and how you checked it.

## Free code generators that aren't AI

QGIS writes Python for you every time you click, and it's exact, because it's what really ran:

- **Processing → History** lists every tool you've run, with the full Python command for each.
- In any Processing tool dialog, **Advanced → Copy as Python Command** (or *Copy as qgis_process Command*).
- The **Graphical Modeler** (*Processing → Graphical Modeler*) chains tools into a workflow with no code,
  and can export the chain as a Python script.

In Weeks 5 and 6 you'll use these to move from clicking to code: do it by hand once, then read the Python QGIS wrote.

## Remembering

- **Recipe book** (`recipes.md`): every time you work out how to do something, write it down in 3–5 lines:
  the task, the menu path or command, and the gotcha. By Week 5 this is your own reference manual. Write recipes in
  your own words, even when an AI helped: that's what makes them stick.
- **Recall questions:** at the end of each day, write 3 questions about what you learned in your journal.
  Next morning, answer them **without looking or asking**, then check. Recall that takes effort is what makes
  things stick; re-reading doesn't.
- **Type, don't paste.** When a tutorial shows code, type it out. You'll make typos, and fixing them is
  how you learn the syntax.

## Checking yourself

- Every worked example has a "Check your answer" section with the numbers you should get. Open it only after you've finished.
- Each week ends with a self-quiz (answers hidden under "Show answers"). Answer it in your journal first, without help.
- **Reproduce results two ways.** In Weeks 5 and 6 you'll redo your Day 10 analysis in SQL and in Python.
  If the numbers match QGIS, you understand it. If they don't, finding out why teaches you more than anything else.
- **Show your work to someone.** Explaining a map to a friend shows you where it's unclear.
- Use [map-checklist.md](map-checklist.md) on every map before you call it done.
