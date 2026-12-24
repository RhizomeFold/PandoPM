---
title: PandoPM security summary for IT
---

# PandoPM: security summary for IT

*Version 1.1. Prepared 2026-12-02, updated 2026-12-23, by The Rhizome Fold, the developer. Changes from 1.0 are marked **New in 1.1**. Version 1.1 follows 1.0 on the Mac App Store.*

> **Correction, 2026-12-18: where the configuration profile goes.** Earlier versions of this page and of the IT packet told you to put PandoPM's settings in the preferences domain `com.jlong741.PandoPM.managed`. A test with a real profile on a Mac showed that the Mac App Store app can't read that domain: macOS lets a sandboxed app, and the sandboxed helper inside it, read managed preferences only under their own bundle IDs. Please put the same keys in two domains in one profile: `com.jlong741.PandoPM`, which the app reads, and `com.jlong741.PandoPM.Connector`, which the AI connector helper reads. The sample profile below now does.
>
> **Which builds read it.** Version 1.0, as published, reads only the old domain, so it ignores every profile and behaves as if there were none (every email masked, feedback on, no backup, no corporate mode). Version 1.1 reads the new domains first and the old one after them; a signed 1.1 build was checked against a real profile on 2026-12-18. Until 1.1 is on the Mac, PandoPM 1.0 runs as if there were no profile. A profile in the new domains can be deployed now and takes effect when the Mac updates to 1.1.

PandoPM is a project tracker for the Mac, distributed only through the Mac App Store. This page explains what it can and cannot do with company data.

## In one paragraph

PandoPM keeps every project as plain Markdown files in a folder the user picks on the Mac's own disk. The app has **no network access**: the sandbox gives it no network entitlement, so macOS blocks any connection it might try. It has no account, no server, no analytics, no crash-reporting SDK and no AI model of its own (from version 1.2 it can use Apple's on-device model, see below). Anything that leaves the Mac goes through another app the user already uses, and the user always takes the last step:
- an email draft opens in the user's mail app;
- a feedback report opens as an email in the user's mail app (**new in 1.1**) or as a form in the user's browser;
- the OneDrive app uploads the backup copy;
- **New in 1.1:** an AI app the user paired (such as the Claude app your company provides) can read the projects the user shares through a helper inside PandoPM, on the Mac itself, with no network connection. It is off on company Macs until you allow it.

## Permissions (App Sandbox entitlements)

| Entitlement | Why |
|---|---|
| `com.apple.security.app-sandbox` | Runs sandboxed, as every Mac App Store app must. |
| `com.apple.security.files.user-selected.read-write` | Reads and writes only the folders the user picks in an Open panel: the projects folder and, on a company Mac, the OneDrive backup folder. |
| `com.apple.security.files.bookmarks.app-scope` | Remembers those folders across launches. |
| `com.apple.security.print` | Prints the status report. |
| `com.apple.security.application-groups` (`GJ466S2CM2.com.rhizomefold.PandoPM`) | **New in 1.1.** A folder on the Mac shared by PandoPM and its AI connector helper: the connector's settings, read-only copies of shared projects, proposed updates and an activity log. |

**The AI connector helper (new in 1.1)** is a command-line program inside the app at `PandoPM.app/Contents/Helpers/pandopm-connector`. It has its own sandbox with only two entitlements: `com.apple.security.app-sandbox` and the same application group. It can't open the user's projects folder, only the copies PandoPM puts in the shared folder.

**Not requested, in the app or the helper:** network (client or server), camera, microphone, contacts, calendars, location, Apple Events, or access to other apps' data. The privacy manifest declares no tracking and no collected data. The App Store label is "Data Not Collected".

## Company settings, from your MDM only

You deploy a configuration profile with Jamf or another MDM. Put the same keys in two preferences domains in one profile: `com.jlong741.PandoPM` for the app and `com.jlong741.PandoPM.Connector` for the AI connector helper (see the correction above). PandoPM reads **only forced values**, so a user can't change a company setting with `defaults write`. See the [sample profile](#sample-configuration-profile) and the table below.

**One settings payload per domain.** Give each domain its own payload in the profile; in Jamf Pro, that is one Application & Custom Settings entry per domain. The sample profile does this. A real profile test showed that when one payload lists both domains, macOS applies only one of them.

**Put every key in both domains, with the same values.** In 1.1 the connector helper works out on its own whether the Mac is a company Mac, from its own domain. If the two domains disagree (for example `CompanyEmailDomain` only in `com.jlong741.PandoPM`), the helper sees a different mode from the app and refuses every request until they match. A profile that leaves out `com.jlong741.PandoPM.Connector` entirely has the same effect on a company Mac.

| Key | Effect |
|---|---|
| `CompanyEmailDomain` | Turns on corporate mode. An email goes unmasked only if every recipient is at exactly this domain. |
| `MaskingRules` | Extra masking rules, run after the built-in ones. |
| `OneDriveBackupFolder` | The OneDrive folder PandoPM writes a backup copy to. |
| `FeedbackEnabled` | `false` hides Report a Problem, Suggest an Idea and the after-crash prompt. |
| `ConnectorAccess` | **New in 1.1.** `off` (the default when missing), `read-only` or `read-and-propose`. The most an AI app may do through the connector on a company Mac. |
| `ApprovedAIApps` | **New in 1.1.** The AI apps the connector answers on a company Mac: names, or dictionaries with `Name`, `BundleID` and optionally `TeamID`. With a `BundleID`, PandoPM checks the calling app's code signature and refuses a caller whose signature it can't read. |
| `ApprovedDestinations` | Reserved. PandoPM syncs to no destination of its own. |
| `AskPandoPM` | Version 1.2 and later. `false` hides the Ask PandoPM panel, which answers with Apple's on-device model. On when missing. |

## What protects company data

1. **Projects stay on the Mac.** Each project is a folder of Markdown files with its own history. The history uses an embedded git library built without network code, and it is never pushed anywhere. PandoPM won't keep a live project inside a cloud-synced folder.
2. **Corporate projects stay on corporate Macs.** A project created in corporate mode won't open in personal mode.
3. **Email outside the company is masked.** If any recipient is outside `CompanyEmailDomain`, the draft masks card numbers (16 digits), Social Security numbers (9) and account numbers (4 to 10), keeping only the last two digits. Your own rules are applied too. Dates, times and phone numbers are left alone. In personal mode every email is masked.
4. **Backups go only where you say.** PandoPM writes a copy of each project into the OneDrive folder from the profile and does nothing else. The OneDrive app, which you already manage, uploads it. The git history is not copied.
5. **Feedback carries no content.** Report a Problem fills in a report with only the app version, the macOS version, the kind of Mac and the mode. **New in 1.1:** the user can send it as an email to pandopm@outlook.com from their own mail app, or, as in 1.0, open it as a GitHub form in the browser. Anything the user types is masked, and email addresses, home folder paths and the company name are removed. The user sees the exact text first and sends it themselves, with Send in the mail app or Submit on GitHub. You can turn feedback off with `FeedbackEnabled`.
6. **Nothing changes without the user.** Updates pasted in from meeting notes show as "Reported done" until the user approves them. Every change is logged with who made it and why, and (new in 1.1) which AI app wrote it.
7. **New in 1.1: the AI connector is local, narrow and yours to allow.** See [the AI connector in detail](#the-ai-connector-in-detail) below. In short: off until `ConnectorAccess` allows it; no network entitlement in the app or the helper; only projects the user shares; read only unless you set `read-and-propose`, and even then proposals wait for the user; a pairing code plus a code-signature check against `ApprovedAIApps`; a local log of every read and proposal.

## Ask PandoPM and Apple's on-device model (version 1.2 and later)

From version 1.2, PandoPM can answer questions about the open project with **Apple's on-device model** (Apple's Foundation Models framework, part of Apple Intelligence in macOS). PandoPM still has no AI model of its own, no network entitlement and no third-party AI code.

- **On the Mac only.** PandoPM calls only the on-device model. It never uses Private Cloud Compute, Apple's server models, other online models or the new Siri. Apple: on-device models "run entirely on device so that a task can be completed without data leaving your device" ([Apple Intelligence & Privacy](https://www.apple.com/legal/privacy/data/en/intelligence-engine/); [Apple Intelligence and privacy on Mac](https://support.apple.com/guide/mac-help/apple-intelligence-and-privacy-mchlfc0d4779/mac)).
- **No new permission.** Using the on-device model adds no entitlement. The list above is unchanged.
- **Narrow access.** The model reads project items only through tools inside PandoPM that read the open project. It can't open files, reach other apps or use the network.
- **Nothing changes without the user.** Each answer links to the items it used and is labelled "Apple Intelligence". Suggested changes go to the review inbox and wait for the user, like pasted updates.
- **Not used for training.** Apple says it does not use people's private personal data or interactions to train its foundation models, unless the user opts in to help improve them ([Apple Machine Learning Research](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)).
- **Where it appears.** Only on Macs with Apple silicon, macOS 26 or later and Apple Intelligence turned on. Elsewhere it is hidden.
- **Your switch.** It starts on. Set `AskPandoPM` to `false` in the configuration profile to hide it and lock it off.

## Installing through Jamf Self Service+

PandoPM is a free Mac App Store app with no installer or separate download; the 1.1 connector helper is inside the App Store app itself. To offer it in Self Service: get free licenses in Apple Business Manager (Apps and Books), add it in Jamf Pro as a Mac App Store app, set it to **Make Available in Self Service**, and scope the configuration profile to the same computers so it opens in corporate mode on first launch (once the Mac has a version that reads the new domains; see the correction above).

## Working with the company AI apps

PandoPM has no AI model of its own. (From version 1.2 it can use Apple's on-device model, described above.) The user can still ask an AI app the company provides, such as Claude, Copilot or ChatGPT, for "PandoPM updates" and paste the text into PandoPM, choosing which app wrote it. An optional Claude skill, `pandopm-updates.zip`, holds the instructions for that; it only writes text and makes no connections.

New in 1.1, the Claude app can instead connect to PandoPM directly through the local connector, once you allow it. The user sets it up with **Install in Claude**, which hands the Claude app a small extension file describing the connector and holding a one-time pairing code (no copy of the helper and no project data); the Claude app asks the user to confirm. It stays off until you set `ConnectorAccess`. Inside the app, a blocked user gets an "Ask IT to Approve" button that drafts an email to the IT help desk describing exactly this.

## The AI connector in detail

From version 1.1, the Claude app can read PandoPM projects and suggest updates through a small connector built into PandoPM. Because it lets an AI app read company projects, it is **off on company Macs until you turn it on** in PandoPM's configuration profile.

### How it works

1. PandoPM ships a helper program inside the app: `PandoPM.app/Contents/Helpers/pandopm-connector`.
2. The user clicks **Install in Claude** in PandoPM, and the Claude app asks them to confirm. PandoPM makes a small Claude extension file (`PandoPM.mcpb`) on the Mac for this: a description of the connector, a one-time pairing code, and a two-line launcher that starts the helper inside PandoPM.app. It contains no copy of the helper and no project data. Users can also add the helper to Claude's settings by hand (Claude > Settings > Developer > Edit Config).
3. When Claude needs it, Claude starts the helper and exchanges messages with it over **standard input and output** (the MCP "stdio" transport). That is a pipe between two processes on the same Mac.

There is no server, port or socket. Neither PandoPM nor the helper has a network entitlement, so macOS blocks any connection either might try, and no other program or computer can reach the helper.

```
Claude app  ──starts, stdin/stdout──▶  pandopm-connector (sandboxed, inside PandoPM.app)
                                              │ reads / writes
                                              ▼
                         Shared folder on the Mac (app group GJ466S2CM2.com.rhizomefold.PandoPM)
                           settings · read-only copies of shared projects · proposals · log
                                              ▲
PandoPM app  ── writes copies and settings, picks up proposals for the user to review ──┘
```

### What Claude can see and do

| Setting (`ConnectorAccess`) | Claude can |
|---|---|
| `off` (default, also when the key is missing) | Nothing. Every request is refused with a message pointing to the IT help desk. |
| `read-only` | List the shared projects; read a project's status report, next meeting agenda, open questions, tasks, and one document at a time. |
| `read-and-propose` | All of the above, plus propose updates (tasks reported done, questions, decisions, action items). Proposals wait in PandoPM; the user adds or discards each set. A reported completion then still waits for the user's approval. |

- **Only shared projects.** The user picks each project to share. PandoPM copies only those projects' documents (no history, no app cache) into the shared folder, and deletes the copies when sharing stops, the connector is turned off, or the Mac's mode changes.
- **Never a direct change.** The helper cannot write to the user's projects at all.
- **Company projects stay on company Macs.** A project made on a company Mac never opens, and so is never shared, in personal mode.
- **No passwords.** PandoPM never asks for, stores or passes on a Microsoft 365, single sign-on or AI app password.

### Who can connect

1. The connector answers only while it is on (your setting on a company Mac, the user's choice on a personal Mac).
2. The calling program must present the current pairing code. PandoPM stores only a SHA-256 hash of it; making a new code ends the old pairing.
3. On a company Mac, PandoPM reads the code signature of the app that started the helper and checks it against `ApprovedAIApps`. The Claude desktop app starts the helper through a small program inside Claude.app, so PandoPM checks the app that contains that program when the same developer signed both. When an entry has a `BundleID` and the signature can't be read (for example when a system tool sits in between), PandoPM refuses the connection and notes why in the log. When the list has names only, the pairing code is the check.
4. Changing between personal and corporate mode removes every pairing and every copy.

### What it records

A log on the Mac of every read, proposal and refusal: the time, the tool, the project and the calling app. No project content. The user sees it under Settings > Privacy > AI Connections.

### What to set

In the PandoPM profile, as forced values, in **both** preference domains: `com.jlong741.PandoPM` (the app) and `com.jlong741.PandoPM.Connector` (the helper, which checks every request itself). For example, in each:

**One settings payload per domain.** Give each domain its own payload in the profile; in Jamf Pro, that is one Application & Custom Settings entry per domain. The sample profile does this. A real profile test showed that when one payload lists both domains, macOS applies only one of them.

**Put every key, not only these two, in both domains, with the same values.** In 1.1 the connector helper works out on its own whether the Mac is a company Mac, from its own domain. If the two domains disagree (for example `CompanyEmailDomain` only in `com.jlong741.PandoPM`), the helper sees a different mode from the app and refuses every request until they match. A profile that leaves out `com.jlong741.PandoPM.Connector` entirely has the same effect on a company Mac.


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

To confirm the Claude app's identifiers on a Mac: `codesign -dv /Applications/Claude.app` shows `Identifier` and `TeamIdentifier`; add the latter as `TeamID` to pin the signer. List Claude itself (`com.anthropic.claudefordesktop`, team `Q6L2SF6YDW`), not the small program inside it.

Start with `read-only` if you want the smallest first step; `read-and-propose` keeps the user's approval for every change.

### Turning it off

Set `ConnectorAccess` to `off` or remove it, in both domains. The helper reads its own domain on every request, so the next request is refused even if PandoPM isn't running, and PandoPM deletes the shared copies the next time it runs. (To be confirmed on a managed Mac during 1.1 testing.)

## Sample configuration profile

Download the [sample configuration profile for 1.1](it/pando-sample-1.1.mobileconfig) to edit and deploy. It has one settings payload for each of the two domains, with the same keys in both. Replace `example.com`, the example masking rule and the OneDrive folder with your own, and set `ConnectorAccess` and `ApprovedAIApps` to what you allow.

## The IT packet

Everything on this page as files, for an approval file or a ticket: [PandoPM IT packet 1.1](it/PandoPM-IT-packet-1.1.zip) (zip). It holds:

- `PandoPM-security-summary.md` and `.pdf`: the first part of this page
- `PandoPM-claude-connector.md` and `.pdf`: the AI connector in detail
- `pando-sample.mobileconfig`: the sample configuration profile
- `pandopm-updates.zip`: the optional Claude skill that writes updates for PandoPM ([about the skill](updates-skill.html))

## Contact

The Rhizome Fold, [pandopm@outlook.com](mailto:pandopm@outlook.com)

© The Rhizome Fold LLC. All rights reserved.
