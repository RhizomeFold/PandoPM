---
title: PandoPM security summary for IT
---

# PandoPM: security summary for IT

*Version 1.2. Updated 2026-12-18. Prepared by The Rhizome Fold, the developer. Changes from 1.0 are marked **New in 1.1** or **New in 1.2**.*

PandoPM is a project tracker for the Mac, distributed only through the Mac App Store. This page explains what it can and cannot do with company data.

## In one paragraph

PandoPM keeps every project as plain Markdown files in a folder the user picks on the Mac's own disk. The app has **no network access**: the sandbox gives it no network entitlement, so macOS blocks any connection it might try. It has no account, no server, no analytics, no crash-reporting SDK and no built-in AI. Anything that leaves the Mac goes through another app the user already uses, and the user always takes the last step:
- an email draft opens in the user's mail app;
- a feedback report opens as an email in the user's mail app (**new in 1.1**) or as a form in the user's browser;
- the OneDrive app uploads the backup copy;
- **New in 1.1:** an AI app the user paired (such as the company Claude app) can read the projects the user shares through a helper inside PandoPM, on the Mac itself, with no network connection. It is off until the user turns it on, and your profile can keep it off or limit it.

## Permissions (App Sandbox entitlements)

| Entitlement | Why |
|---|---|
| `com.apple.security.app-sandbox` | Runs sandboxed, as every Mac App Store app must. |
| `com.apple.security.files.user-selected.read-write` | Reads and writes only the folders the user picks in an Open panel: the projects folder and, when your profile sets one, the OneDrive backup folder. |
| `com.apple.security.files.bookmarks.app-scope` | Remembers those folders across launches. |
| `com.apple.security.print` | Prints the status report. |
| `com.apple.security.application-groups` (`GJ466S2CM2.com.jlong741.PandoPM`) | **New in 1.1.** A folder on the Mac shared by PandoPM and its AI connector helper: the connector's settings, read-only copies of shared projects, proposed updates and an activity log. |

**The AI connector helper (new in 1.1)** is a command-line program inside the app at `PandoPM.app/Contents/Helpers/pandopm-connector`. It has its own sandbox with only two entitlements: `com.apple.security.app-sandbox` and the same application group. It can't open the user's projects folder, only the copies PandoPM puts in the shared folder.

**Not requested, in the app or the helper:** network (client or server), camera, microphone, contacts, calendars, location, Apple Events, or access to other apps' data. The privacy manifest declares no tracking and no collected data. The App Store label is "Data Not Collected".

## Company settings, from your MDM only

You deploy a configuration profile with Jamf or another MDM. Put the same keys in two preference domains: `com.jlong741.PandoPM`, which the app reads, and `com.jlong741.PandoPM.Connector`, which the AI connector helper reads. macOS lets a Mac App Store app, and a helper inside it, read only the managed preferences of its own bundle ID. Give each domain its own preferences payload (in Jamf Pro, one Application & Custom Settings entry per domain): when one payload lists both domains, macOS applies only one of them. PandoPM reads **only forced values**, so a user can't change a company setting with `defaults write`.

**Changed in 1.2: the preference domains.** Earlier versions of this page named the domain `com.jlong741.PandoPM.managed`. A Mac App Store build can't read that domain, so a profile that used only it had no effect: PandoPM behaved as if there were no profile. Copy its keys into the two domains above. PandoPM 1.2 still reads `com.jlong741.PandoPM.managed` after its own domain, but on its own it won't take effect.

**New in 1.2: one setting at a time, no mode.** PandoPM no longer has a "personal mode" and a "corporate mode". Each key controls only the protection it names, and a key you leave out takes the safe default in the last column: exactly what PandoPM does on a Mac with no profile. PandoPM reads the profile when it starts, whenever it becomes the active app and whenever it reloads, so installing, changing or removing the profile takes effect without a restart. Settings > Privacy > Set by your IT team shows the user what your profile sets.

**Masking is always on.** No key and no switch turns it off. `CompanyEmailDomain` only widens what goes unmasked, and `MaskingRules` only add rules.

| Key | If you set it | If you leave it out (safe default) |
|---|---|---|
| `CompanyEmailDomain` | An email goes unmasked only if every recipient is at exactly this domain (subdomains count as outside). Projects created while it is set open only on Macs whose profile sets a company domain. | Every email is masked. |
| `MaskingRules` | Extra masking rules, on every masked email and on feedback text. **New in 1.2:** they run after the card and Social Security rules and before the general rule for any run of 4 or more digits, so their matches keep your rule's name. | Only the built-in rules. |
| `OneDriveBackupFolder` | PandoPM writes a backup copy of each project to this OneDrive folder. | No backup copies. |
| `FeedbackEnabled` | `false` hides Report a Problem, Suggest an Idea and the after-crash prompt, and stops keeping crash reports at once. | Feedback on. |
| `ConnectorAccess` | **New in 1.1.** `off`, `read-only` or `read-and-propose`: the most an AI app may do through the connector. The user can choose less, never more. An unreadable value counts as `off`. | The user decides; the connector starts off. **Changed in 1.2:** in 1.1 a company Mac with no `ConnectorAccess` kept the connector off. Set `off` to keep it off. |
| `ApprovedAIApps` | **New in 1.1.** The only AI apps the connector answers: names, or dictionaries with `Name`, `BundleID` and optionally `TeamID`. With a `BundleID`, PandoPM checks the calling app's code signature, and refuses a caller it can't identify. **New in 1.2:** an empty list refuses every AI app. | Any app with the one-time pairing code. |
| `SystemIntegrations` | **New in 1.2.** `false` turns off and locks the five features below at once. | Each feature follows its own key. |
| `ShortcutsProjectText`, `SpotlightItems`, `WidgetTitles`, `WritingTools`, `AskPandoPM` | **New in 1.2.** Locks the feature on or off: item titles for Shortcuts, titles in the Mac's Spotlight index, meeting titles in the widget, Apple's Writing Tools, and Ask PandoPM (Apple's on-device model only). | On; the user can turn each off. |
| `ApprovedDestinations` | Reserved. PandoPM syncs to no destination of its own. | Nothing. |

## What protects company data

1. **Projects stay on the Mac.** Each project is a folder of Markdown files with its own history. The history uses an embedded git library built without network code, and it is never pushed anywhere. PandoPM won't keep a live project inside a cloud-synced folder.
2. **Company projects stay on company Macs.** A project created while your profile sets `CompanyEmailDomain` opens only on a Mac whose profile sets one. Elsewhere PandoPM lists it as unavailable and never shares it with an AI app.
3. **Email outside the company is masked.** If any recipient is outside `CompanyEmailDomain`, the draft masks card numbers (15 or 16 digits), Social Security numbers (9 digits, with dashes, spaces or neither), your own rules, and then any other run of 4 or more digits, in that order, keeping only the last two digits of each. **New in 1.2:** digits next to letters count too (`ACCT12345678` becomes `ACCT••••••78`), and an unformatted 11-digit number is masked. Real dates (year-first, month-first or day-first, such as 2026-12-25, 12/25/2026 or 25.12.2026), real times and formatted phone numbers are left alone; look-alikes that can't be dates, such as `Ref 12-34-5678`, are masked. Without `CompanyEmailDomain` every email is masked.

   A recipient counts as inside only if the address is valid and has a single `@` followed by exactly your domain: subdomains, look-alikes and addresses such as `someone@example.com@yourdomain.org` count as outside, and mask the whole draft.
4. **Backups go only where you say.** When the profile sets `OneDriveBackupFolder`, PandoPM writes a copy of each project there and does nothing else. The OneDrive app, which you already manage, uploads it. The git history is not copied.
5. **Feedback carries no content.** Report a Problem fills in a report with only the app version, the macOS version, the kind of Mac and whether IT set any PandoPM settings (never which ones). **New in 1.1:** the user can send it as an email from their own mail app, to support@pandopm.app (1.1 addresses it to the earlier mailbox, pandopm@outlook.com), or, as in 1.0, open it as a GitHub form in the browser. Anything the user types is masked, and email addresses, home folder paths and the company name are removed. The user sees the exact text first and sends it themselves, with Send in the mail app or Submit on GitHub. You can turn feedback off with `FeedbackEnabled`.
6. **Nothing changes without the user.** Updates pasted in from meeting notes show as "Reported done" until the user approves them. Every change is logged with who made it and why, and (new in 1.1) which AI app wrote it.
7. **New in 1.1: the AI connector is local, narrow and yours to allow.** See [the AI connector in detail](#the-ai-connector-in-detail) below. In short: off until the user turns it on, and never past your `ConnectorAccess`; no network entitlement in the app or the helper; only projects the user shares; read only unless you set `read-and-propose`, and even then proposals wait for the user; a pairing code plus, when you list them, a code-signature check against `ApprovedAIApps`; a local log of every read and proposal.

## Installing through Jamf Self Service+

PandoPM is a free Mac App Store app with no installer or separate download; the 1.1 connector helper is inside the App Store app itself. To offer it like the other pilot apps: get free licenses in Apple Business Manager (Apps and Books), add it in Jamf Pro as a Mac App Store app, set it to **Make Available in Self Service**, and scope the configuration profile to the same computers so your settings apply on first launch.

## Working with the company AI apps

PandoPM has no AI of its own. The user can still ask Claude, Copilot or ChatGPT for "PandoPM updates" and paste the text into PandoPM, choosing which app wrote it. The optional [PandoPM Updates skill](updates-skill.html) holds the instructions for that; it only writes text and makes no connections.

New in 1.1, the company Claude app can instead connect to PandoPM directly through the local connector, once you allow it. The user sets it up with **Install in Claude**, which hands the Claude app a small extension file describing the connector and holding a one-time pairing code (no copy of the helper and no project data); the Claude app asks the user to confirm. If you set `ConnectorAccess` to `off`, it stays off. Inside the app, a blocked user gets an "Ask IT to Approve" button that drafts a Helpdesk email describing exactly this.

## The AI connector in detail

From version 1.1, the company Claude app can read PandoPM projects and suggest updates through a small connector built into PandoPM. It is **off until the user turns it on**, and your configuration profile can keep it off (`ConnectorAccess` = `off`), cap it, and name the only AI apps allowed.

### How it works

1. PandoPM ships a helper program inside the app: `PandoPM.app/Contents/Helpers/pandopm-connector`.
2. The user clicks **Install in Claude** in PandoPM, and the Claude app asks them to confirm. PandoPM makes a small Claude extension file (`PandoPM.mcpb`) on the Mac for this: a description of the connector, a one-time pairing code, and a two-line launcher that starts the helper inside PandoPM.app. It contains no copy of the helper and no project data. **New in 1.2:** PandoPM deletes the file again when the user makes a new code, unpairs, turns the connector off or quits PandoPM, and at the next launch if PandoPM didn't quit normally. Users can also add the helper to Claude's settings by hand (Claude > Settings > Developer > Edit Config).
3. When Claude needs it, Claude starts the helper and exchanges messages with it over **standard input and output** (the MCP "stdio" transport). That is a pipe between two processes on the same Mac.

There is no server, port or socket. Neither PandoPM nor the helper has a network entitlement, so macOS blocks any connection either might try, and no other program or computer can reach the helper.

```
Claude app  ──starts, stdin/stdout──▶  pandopm-connector (sandboxed, inside PandoPM.app)
                                              │ reads / writes
                                              ▼
                         Shared folder on the Mac (app group GJ466S2CM2.com.jlong741.PandoPM)
                           settings · read-only copies of shared projects · proposals · log
                                              ▲
PandoPM app  ── writes copies and settings, picks up proposals for the user to review ──┘
```

### What Claude can see and do

| Setting (`ConnectorAccess`) | Claude can |
|---|---|
| `off` | Nothing. Every request is refused with a message pointing to the IT Helpdesk. |
| *(key missing)* | Whatever the user chooses, starting with nothing. |
| `read-only` | List the shared projects; read a project's status report, next meeting agenda, open questions, tasks, and one document at a time. |
| `read-and-propose` | All of the above, plus propose updates (tasks reported done, questions, decisions, action items). Proposals wait in PandoPM; the user adds or discards each set. A reported completion then still waits for the user's approval. |

- **Only shared projects.** The user picks each project to share. PandoPM copies only those projects' documents (no history, no app cache) into the shared folder, and deletes the copies when sharing stops, the connector is turned off, or your company domain, `ConnectorAccess` or `ApprovedAIApps` change.
- **Never a direct change.** The helper cannot write to the user's projects at all.
- **Company projects stay on company Macs.** A project made while `CompanyEmailDomain` is set never opens, and so is never shared, on a Mac without it.
- **No passwords.** PandoPM never asks for, stores or passes on a Microsoft 365, single sign-on or AI app password.

### Who can connect

1. The connector answers only while it is on: the user's choice, never past your `ConnectorAccess`.
2. The calling program must present the current pairing code. PandoPM stores only a SHA-256 hash of it; making a new code ends the old pairing.
3. When you set `ApprovedAIApps`, PandoPM checks the app that started the helper against it. **New in 1.2, this check fails closed:**
   - With no `ApprovedAIApps` key, any app with the pairing code may connect.
   - With entries that have a `BundleID`, PandoPM validates the calling app's code signature, which must have both a bundle ID and a team ID, and must match an entry. A caller whose signature can't be read or validated is refused. Because the sandboxed helper can't inspect an app outside `/Applications`, install approved AI apps in `/Applications`.
   - With names only, the names are shown to the user and the pairing code is the check.
   - With the key present but empty, every AI app is refused.
4. **New in 1.2:** a change to `CompanyEmailDomain`, `ConnectorAccess` or `ApprovedAIApps` (including installing or removing the profile) ends every pairing and deletes every copy. The user pairs again under the new rules. The helper itself only ever applies your current keys on top of what PandoPM wrote; it never refuses because it reads the profile differently from the app.

### What it records

A log on the Mac of every read, proposal and refusal: the time, the tool, the project and the calling app. No project content. The user sees it under Settings > Privacy > AI Connections.

### What to set

In the PandoPM profile (in both domains, `com.jlong741.PandoPM` and `com.jlong741.PandoPM.Connector`, forced values only), for example:

```xml
<key>ConnectorAccess</key>
<string>read-only</string>
<key>ApprovedAIApps</key>
<array>
  <dict>
    <key>Name</key>
    <string>Claude</string>
    <key>BundleID</key>
    <string>com.anthropic.claudefordesktop</string>
  </dict>
</array>
```

To confirm the Claude app's identifiers on a Mac: `codesign -dv /Applications/Claude.app` shows `Identifier` and `TeamIdentifier`; add the latter as `TeamID` to pin the signer.

Start with `read-only` if you want the smallest first step; `read-and-propose` keeps the user's approval for every change.

### Turning it off

Set `ConnectorAccess` to `off`. (Removing the key leaves the choice to the user, from 1.2.) The helper reads your profile itself on every request, so the next request is refused even if PandoPM isn't running, and PandoPM deletes the shared copies the next time it runs or becomes active.

## Sample configuration profile

Email [support@pandopm.app](mailto:support@pandopm.app) for a sample configuration profile to edit and deploy.

## Contact

The Rhizome Fold, [support@pandopm.app](mailto:support@pandopm.app)
