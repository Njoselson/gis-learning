# Learning without AI

Without an assistant to ask, you need three things: a way to get unstuck, a way to remember, and a way
to check yourself. This page covers all three.

## Getting unstuck

Work down this list in order. Most problems are solved by step 3.

1. **Read the whole error message.** In QGIS, open *View → Panels → Log Messages*: the real error is often there,
   not in the pop-up. In Python, read a traceback **from the bottom up**: the last line says what went wrong,
   and the lines above it say where.
2. **Read the tool's own help.** Every QGIS Processing tool has a help panel on the right of its dialog explaining
   each input. The QGIS User Manual (docs.qgis.org) has a page for every tool.
3. **Explain the problem in writing.** Write in your journal: what I did, what I expected, what happened instead.
   Half the time the answer turns up while you're writing it (it's called rubber-duck debugging).
4. **Search the error text in quotes** with "QGIS" or "geopandas" added. The best results are usually on
   **gis.stackexchange.com**, the QGIS docs, or GitHub issues.
5. **Shrink the problem.** Try the same step on 10 rows, or on one layer in a fresh project. If it works there,
   the problem is in your data, not your method.
6. **Ask a human.** GIS StackExchange (show what you tried), r/QGIS, r/gis, the QGIS mailing lists, or the Belgian
   OSGeo.be mailing list. A good question includes your QGIS version, the tool, the exact error and a screenshot.

**The 20-minute rule:** if you've been stuck for 20 minutes, move to the next step on the list. If you've been stuck
for an hour, write the problem down, move on to the next task, and come back tomorrow. Stuck problems often look
easy the next morning.

**If you get a free AI chat:** use it like a library, not like a ghostwriter. Ask it to explain a concept or an
error message. Never paste its code into your project; if it shows you code, close it and write your own version
from memory. You're here to be able to do this yourself.

## Free code generators that aren't AI

QGIS writes Python for you every time you click, and it's exact, because it's what really ran:

- **Processing → History** lists every tool you've run, with the full Python command for each.
- In any Processing tool dialog, **Advanced → Copy as Python Command** (or *Copy as qgis_process Command*).
- The **Graphical Modeler** (*Processing → Graphical Modeler*) chains tools into a workflow with no code,
  and can export the chain as a Python script.

In Weeks 5 and 6 you'll use these to move from clicking to code: do it by hand once, then read the Python QGIS wrote.

## Remembering

- **Recipe book** (`recipes.md`): every time you work out how to do something, write it down in 3–5 lines:
  the task, the menu path or command, and the gotcha. By Week 5 this is your own reference manual, and the
  closest thing you'll have to an assistant.
- **Recall questions:** at the end of each day, write 3 questions about what you learned in your journal.
  Next morning, answer them **without looking**, then check. Recall that takes effort is what makes
  things stick; re-reading doesn't.
- **Type, don't paste.** When a tutorial shows code, type it out. You'll make typos, and fixing them is
  how you learn the syntax.

## Checking yourself

- Every worked example has a "Check your answer" section with the numbers you should get. Open it only after you've finished.
- Each week ends with a self-quiz (answers hidden under "Show answers"). Answer it in your journal first.
- **Reproduce results two ways.** In Weeks 5 and 6 you'll redo your Day 10 analysis in SQL and in Python.
  If the numbers match QGIS, you understand it. If they don't, finding out why teaches you more than anything else.
- **Show your work to someone.** Explaining a map to a friend shows you where it's unclear.
- Use [map-checklist.md](map-checklist.md) on every map before you call it done.
