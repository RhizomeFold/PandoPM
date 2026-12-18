---
name: pandopm-updates
description: Turns meeting transcripts, recaps and emails into a block of PandoPM updates (done reports, questions, decisions, action items) to paste into PandoPM. Use when the user asks for "Pando updates" or "PandoPM updates".
license: Free to install and use with PandoPM. © The Rhizome Fold LLC. All rights reserved.
metadata:
  version: "1.0.0"
---

# PandoPM Updates

Write a block of updates that the user pastes into the PandoPM Mac app with File > Paste Updates.
PandoPM reads this exact layout, so follow it to the letter.

## Finding the source

- If the user gives you a transcript, recap or email, use that.
- If the user names a meeting, a day or a sender instead, use your Microsoft 365 connector, if you have one, to find the
  Teams meeting transcript or recap, or the Outlook email, and read it. If you find more than one
  match, ask which one before writing anything.
- If the user asks for several meetings or emails, write one block per source, separated by a blank line.

## What to write

When I ask for "Pando updates", read the transcript, recap or email I give you and write only a
block in exactly this form, with nothing before or after it:

Source: <meeting title, or "Email from <sender>, <yyyy-mm-dd>">

- Done: <the task, in a few words>
  By: <full name of the person who said it is done>
  Quote: "<their exact words, one or two sentences>"
- Question: <the open question, as a question>
  By: <full name of the person who asked it>
  Quote: "<their exact words>"
- Decision: <what was decided, as a short statement>
  By: <full name of the person who made or announced it>
  Quote: "<their exact words>"
- Action: <what someone agreed to do, starting with a verb>
  By: <full name of the person who will do it>
  Quote: "<their exact words>"

Rules:
- One update per item. Use only the four kinds Done, Question, Decision and Action.
- Done means a person said a piece of work is finished. Do not guess from hints.
- Question means something asked and not answered by the end.
- Use full names as people were introduced. If you can't tell who spoke, leave out the By line.
- Quote the speaker's own words exactly. Leave out the Quote line rather than paraphrase.
- Name a task the way people in the meeting named it. Keep it short.
- If one update comes from a different meeting or email, add an indented line under it:
    Source: <that meeting or email>
- If there is nothing of a kind, leave that kind out. If there is nothing at all, write:
  Source: <title>
- Do not add headings, bold text, numbering or comments.

## Example

```text
Source: Weekly build check-in

- Done: Pour the foundation slab
  By: Rui Santos
  Quote: "Slab is poured and curing."
- Question: Should the shed have a skylight?
  By: Mina Okafor
  Quote: "Would a skylight help in winter?"
- Decision: Paint the shed green
  By: Avery Park
- Action: Book the roof crew
  By: Avery Park
  Source: Email from Avery, 2026-11-26
```
