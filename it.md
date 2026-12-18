---
title: PandoPM security summary for IT
---

# PandoPM: security summary for IT

*Version 1.0. Updated 2026-12-18. Prepared by The Rhizome Fold, the developer.*

> **Correction, 2026-12-18.** PandoPM 1.0 doesn't read managed settings from `com.jlong741.PandoPM.managed`, the domain this page named. A Mac App Store app can read managed settings only under its own bundle ID, so 1.0 ignores the configuration profile and runs with its built-in safe defaults: every email is masked, feedback is on, and no backup copy is written. PandoPM 1.1 fixes this. It reads `com.jlong741.PandoPM` (the app) and `com.jlong741.PandoPM.Connector` (its AI connector helper). Put the same keys in both, with one settings payload per domain; in Jamf Pro, that's one Application & Custom Settings entry per domain. A profile set up that way can be deployed now and takes effect when the Mac updates to 1.1.

PandoPM is a project tracker for the Mac, distributed only through the Mac App Store. This page explains what it can and cannot do with company data.

## In one paragraph

PandoPM keeps every project as plain Markdown files in a folder the user picks on the Mac's own disk. The app has **no network access**: the sandbox gives it no network entitlement, so macOS blocks any connection it might try. It has no account, no server, no analytics, no crash-reporting SDK and no AI model of its own (from version 1.2 it can use Apple's on-device model, see below). Anything that leaves the Mac goes through another app the user already uses, and the user always takes the last step:
- an email draft opens in the user's mail app;
- a feedback form opens in the user's browser;
- the OneDrive app uploads the backup copy.

## Permissions (App Sandbox entitlements)

| Entitlement | Why |
|---|---|
| `com.apple.security.app-sandbox` | Runs sandboxed, as every Mac App Store app must. |
| `com.apple.security.files.user-selected.read-write` | Reads and writes only the folders the user picks in an Open panel: the projects folder and, on a company Mac, the OneDrive backup folder. |
| `com.apple.security.files.bookmarks.app-scope` | Remembers those folders across launches. |
| `com.apple.security.print` | Prints the status report. |

**Not requested:** network (client or server), camera, microphone, contacts, calendars, location, Apple Events, or access to other apps' data. The privacy manifest declares no tracking and no collected data. The App Store label is "Data Not Collected".

## Company settings, from your MDM only

You deploy a configuration profile with Jamf or another MDM, using the preferences domains `com.jlong741.PandoPM` and `com.jlong741.PandoPM.Connector`, one payload each (from 1.1; see the correction above). PandoPM reads **only forced values**, so a user can't change a company setting with `defaults write`. See `pando-sample.mobileconfig` and the table below.

| Key | Effect |
|---|---|
| `CompanyEmailDomain` | Turns on corporate mode. An email goes unmasked only if every recipient is at exactly this domain. |
| `MaskingRules` | Extra masking rules, run after the built-in ones. |
| `OneDriveBackupFolder` | The OneDrive folder PandoPM writes a backup copy to. |
| `FeedbackEnabled` | `false` hides Report a Problem, Suggest an Idea and the after-crash prompt. |
| `ApprovedDestinations` | Reserved for 1.1. Version 1.0 connects to nothing. |
| `AskPandoPM` | Version 1.2 and later. `false` hides the Ask PandoPM panel, which answers with Apple's on-device model. On when missing. |

## What protects company data

1. **Projects stay on the Mac.** Each project is a folder of Markdown files with its own history. The history uses an embedded git library built without network code, and it is never pushed anywhere. PandoPM won't keep a live project inside a cloud-synced folder.
2. **Corporate projects stay on corporate Macs.** A project created in corporate mode won't open in personal mode.
3. **Email outside the company is masked.** If any recipient is outside `CompanyEmailDomain`, the draft masks card numbers (16 digits), Social Security numbers (9) and account numbers (4 to 10), keeping only the last two digits. Your own rules are applied too. Dates, times and phone numbers are left alone. In personal mode every email is masked.
4. **Backups go only where you say.** PandoPM writes a copy of each project into the OneDrive folder from the profile and does nothing else. The OneDrive app, which you already manage, uploads it. The git history is not copied.
5. **Feedback carries no content.** Report a Problem fills in a GitHub form with only the app version, the macOS version, the kind of Mac and the mode. Anything the user types is masked, and email addresses, home folder paths and the company name are removed. The user sees the exact text first and submits it themselves in the browser. You can turn feedback off with `FeedbackEnabled`.
6. **Nothing changes without the user.** Updates pasted in from meeting notes show as "Reported done" until the user approves them. Every change is logged with who made it and why.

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

PandoPM is a free Mac App Store app with no installer, helper tool or separate download. To offer it in Self Service: get free licenses in Apple Business Manager (Apps and Books), add it in Jamf Pro as a Mac App Store app, set it to **Make Available in Self Service**, and scope the configuration profile to the same computers so it opens in corporate mode on first launch.

## Working with the company AI apps

PandoPM has no AI model of its own and, in version 1.0, no connection to any AI app. (From version 1.2 it can use Apple's on-device model, described above.) The user asks an AI assistant you approve, such as Claude, Microsoft 365 Copilot or ChatGPT, for "PandoPM updates" and pastes the text into PandoPM. The optional [PandoPM Updates skill](updates-skill.html) holds the instructions for that; it only writes text and makes no connections. A local connector for the Claude app is planned for a later version and will stay off on company Macs until you allow it in the configuration profile.

## Sample configuration profile

Email [pandopm@outlook.com](mailto:pandopm@outlook.com) for a sample configuration profile to edit and deploy.

## Contact

The Rhizome Fold, [pandopm@outlook.com](mailto:pandopm@outlook.com)
