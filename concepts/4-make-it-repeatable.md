# Concept 4: make it repeatable

**Weeks 5 and 6** · in practice from Day 1 (folders, journal, recipe book)

**Someone else, or you in six months, should be able to repeat your work and get the same answer.** That's what makes
a map trustworthy, and it's what editors and employers look for.

## The shape of repeatable work

The original data is never changed. Every step is recorded, so every output can be made again from the originals:

```mermaid
flowchart LR
    R["Raw data<br/>data/raw/<br/>never edited"] --> S["Recorded steps<br/>QGIS Processing History,<br/>a model, SQL or Python"]
    S --> O["Outputs<br/>data/processed/<br/>can be remade any time"]
    O --> M["Map + methods note<br/>portfolio/"]
    S -.->|"same answer three ways"| X["QGIS = SQL = Python"]
```

## How this plan builds the habit

- **Raw data stays raw.** Downloads go in `data/raw/` and are never edited.
- **Every step is recorded.** QGIS writes the Python for every tool you run (*Processing → History*). The Graphical
  Modeler chains steps into a workflow you can run again. In Weeks 5 and 6 you'll write the same analysis in SQL and Python.
- **Checks with known answers.** The worked examples tell you what number to expect. In Weeks 5 and 6 you'll get the same
  number three ways: clicking in QGIS, SQL in DuckDB, and Python.
- **Methods notes.** Each portfolio piece says where the data came from, what you did to it, and what it can't tell you.
- **Version history.** If you cloned this folder with GitHub Desktop (Day 0), commit at the end of each day, so you
  can go back to any earlier version. If you downloaded the ZIP, your journal is the record.

## Common mistakes

1. **"I'll remember what I did."** You won't, not in detail. Write it down while you work: journal, recipe book, methods note.
2. **Editing the original download** to fix something. Fix a copy, and write down the fix.
3. **"Clicking can't be repeated."** It can: Processing History has the Python for every click.
4. **"The AI wrote it, so it's fine."** Code you can't explain isn't repeatable: you can't check it, fix it or defend
   it. Read it, run it against a known answer, and record it like any other step.

## Check yourself

1. Where does QGIS show you the Python for a tool you just ran?
2. Your SQL count for one sector is 14, but QGIS says 15. Name two things to check.
3. What goes in a methods note?

<details>
<summary>Answers</summary>

1. *Processing → History*, or *Advanced → Copy as Python Command* in a tool's dialog.
2. Any two of: a point lying exactly on the sector boundary (the two tools may treat it differently); a filter you
   applied in one tool but not the other; layers in different CRSs; different versions of the input file.
3. The question; each dataset with its source and date; every processing step; your decisions and why (thresholds,
   classes); and the limits of what the map can tell you.

</details>
