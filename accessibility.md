---
title: PandoPM accessibility
---

<!-- BEGIN generated accessibility sha256=74567f121677d7bddaaea79f80c5b5313559cad59cd488112c5d12bc1d05c9c2 (made from PandoPM's accessibility text; do not edit by hand) -->
# Accessibility in PandoPM

_Updated 2026-12-28 for PandoPM 1.2._

## Our commitment to accessibility

PandoPM is for everyone who keeps projects moving, including people who use VoiceOver, Voice Control, the keyboard alone, larger text or other accessibility settings on their Mac.

We build PandoPM with the Mac's own controls, so the features in System Settings \> Accessibility work in it the way they work in Apple's apps. Where PandoPM draws something itself, we make it work with those features too.

We check every feature by hand before each release, and we say PandoPM supports a feature only when the everyday tasks in PandoPM can be done with it from start to finish. If a feature doesn't work for you, that's a bug, and we want to hear about it.

### The everyday tasks we check

- Open a project and move between its views
- Find an item and open it
- Create a task, a meeting and a decision
- Change a task's state and owner
- Add, tick and reorder a task's steps
- Paste updates and review them
- Approve a task reported done
- Read, print or copy a status report
- Change settings

## Roadmap

PandoPM 1.2 is our major accessibility release, planned for February 2027. It is the first version we build and check against all nine accessibility features, and it adds Help \> Accessibility, where you can read this text in PandoPM.

What this guide says about each feature describes PandoPM 1.2. Until 1.2 is out, the version in the App Store may not do all of it yet. We will mark a feature supported only when our hand check of 1.2 passes.

### Version 1.2

- [VoiceOver](#voiceOver): Coming in version 1.2, being checked now
- [Voice Control](#voiceControl): Coming in version 1.2, being checked now
- [Larger Text](#largerText): Coming in version 1.2, being checked now
- [Dark Interface](#darkInterface): Coming in version 1.2, being checked now
- [Differentiate Without Color Alone](#differentiateWithoutColor): Coming in version 1.2, being checked now
- [Sufficient Contrast](#sufficientContrast): Coming in version 1.2, being checked now
- [Reduced Motion](#reducedMotion): Coming in version 1.2, being checked now
- [Full Keyboard Access](#fullKeyboardAccess): Coming in version 1.2, being checked now
- [Keyboard Shortcuts](#keyboardShortcuts): Coming in version 1.2, being checked now

## Tell us what doesn't work

If an accessibility feature doesn't work in PandoPM, or works in a way that could be better, please tell us. Say which feature you were using, what you were doing and what happened. Ideas are as welcome as problems.

In PandoPM, choose Help \> Report a Problem or Help \> Suggest an Idea, or email [support@pandopm.app](mailto:support@pandopm.app).

## Primary Accessibility Features

Apple's App Store shows which of these nine features an app supports. Apple explains what each one means for an app: [Overview of Accessibility Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels/).

### VoiceOver
{: #voiceOver}

**Coming in version 1.2, being checked now.** The Mac's screen reader reads what's on screen aloud, so you can use PandoPM without seeing it.

**In PandoPM**

- Every button and control has a name, and pictures that are only decoration are hidden from VoiceOver.
- Items on the Board, in the Outline and on the Timeline are read with their title, state, owner and due date.
- Moving a card between Board columns doesn't need dragging: VoiceOver's Actions list and the Item menu set its state.

**Turn it on:** Press Command-F5, or choose System Settings \> Accessibility \> VoiceOver.

**Learn more from Apple:** [VoiceOver User Guide for Mac](https://support.apple.com/guide/voiceover/welcome/mac) · [What VoiceOver support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/voiceover-evaluation-criteria/)

### Voice Control
{: #voiceControl}

**Coming in version 1.2, being checked now.** Voice Control lets you use your Mac by speaking commands.

**In PandoPM**

- Every button and control has a name you can say, and the name matches the words on screen. Say "Show names" or "Show numbers" to see them.
- The buttons inside rows, such as those in Activity and the Agenda, have their own names.
- You can dictate and edit text by voice in every text field.

**Turn it on:** Choose System Settings \> Accessibility \> Voice Control.

**Learn more from Apple:** [Use Voice Control commands on Mac](https://support.apple.com/guide/mac-help/use-voice-control-commands-mh40719/mac) · [What Voice Control support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/voice-control-evaluation-criteria)

### Larger Text
{: #largerText}

**Coming in version 1.2, being checked now.** Larger text makes words easier to read.

**In PandoPM**

- PandoPM has five text sizes. The largest is twice the default size.
- All the text PandoPM draws grows with the size you choose: every view, the sidebar, the details panel, Settings and PandoPM's own windows and boxes, with their buttons, pop-up menus, date fields and switches.
- What macOS draws for PandoPM follows the Mac's own text size settings: the window's toolbar, menus once they open, alerts, file panels, the widget and Finder previews. A printed or copied status report keeps a document's usual size.

**Turn it on:** In PandoPM, choose View \> Larger Text (Command-plus). View \> Actual Size (Command-0) goes back to the default.

**Learn more from Apple:** [Increase font size and icons on Mac](https://support.apple.com/guide/mac-help/increase-font-size-and-icons-mchld786f2cd/mac) · [What Larger Text support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria/)

### Dark Interface
{: #darkInterface}

**Coming in version 1.2, being checked now.** A dark look is easier on the eyes for many people, especially in low light.

**In PandoPM**

- PandoPM follows the Mac's Light and Dark appearance.
- Every window, box and view PandoPM draws has its own dark colors, with no large bright areas.
- Each color also has a version for Increase Contrast, in Light and in Dark.

**Turn it on:** Choose System Settings \> Appearance \> Dark.

**Learn more from Apple:** [Use a light or dark appearance on Mac](https://support.apple.com/guide/mac-help/use-a-light-or-dark-appearance-mchl52e1c2d2/mac) · [What Dark Interface support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/dark-interface-evaluation-criteria)

### Differentiate Without Color Alone
{: #differentiateWithoutColor}

**Coming in version 1.2, being checked now.** Information is never shown by color alone, so it's clear to people who see color differently.

**In PandoPM**

- Every state, status, category and level has a word or a symbol as well as a color.
- On the Board and the Timeline, each state is shown with its name and its own symbol.

**Turn it on:** PandoPM does this all the time. Your Mac's own setting is in System Settings \> Accessibility \> Display \> Differentiate without color.

**Learn more from Apple:** [Change Display settings for accessibility on Mac](https://support.apple.com/guide/mac-help/change-display-settings-for-accessibility-unac089/mac) · [What this support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/differentiate-without-color-alone-evaluation-criteria/)

### Sufficient Contrast
{: #sufficientContrast}

**Coming in version 1.2, being checked now.** Text and controls stand out clearly from what's behind them.

**In PandoPM**

- Text has a contrast of at least 4.5 to 1, and icons and the edges of controls at least 3 to 1, in Light and Dark. These are the WCAG 2.2 AA figures.
- With Increase Contrast on, PandoPM's colors get stronger still.
- With Reduce Transparency on, PandoPM draws solid backgrounds.
- Every change to PandoPM's code is checked against these figures automatically.

**Turn it on:** PandoPM meets these figures with no setting turned on. For more contrast, choose System Settings \> Accessibility \> Display \> Increase contrast.

**Learn more from Apple:** [Change Display settings for accessibility on Mac](https://support.apple.com/guide/mac-help/change-display-settings-for-accessibility-unac089/mac) · [What Sufficient Contrast support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/sufficient-contrast-evaluation-criteria/)

### Reduced Motion
{: #reducedMotion}

**Coming in version 1.2, being checked now.** Less movement on screen, for people who feel dizzy or distracted by animation.

**In PandoPM**

- With Reduce Motion on, PandoPM's own animations become a simple fade or stop.
- Nothing in PandoPM moves on its own, slides past or zooms.

**Turn it on:** Turn on Reduce motion in System Settings \> Accessibility \> Motion, or in Accessibility \> Display on macOS 15 and earlier.

**Learn more from Apple:** [Change Motion settings for accessibility on Mac](https://support.apple.com/guide/mac-help/change-motion-settings-for-accessibility-mchla3c4f1da/mac) · [What Reduced Motion support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/reduced-motion-evaluation-criteria)

### Captions
{: #captions}

**Doesn't apply.** Captions show spoken words and sounds in video as text.

**In PandoPM**

- PandoPM plays no video or audio, so there is nothing to caption.
- If a later version adds video or audio, it will have captions, and this page will say so.

**Turn it on:** Choose System Settings \> Accessibility \> Captions.

**Learn more from Apple:** [Change Captions settings for accessibility on Mac](https://support.apple.com/guide/mac-help/change-captions-settings-for-accessibility-mh43180/mac) · [What Captions support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/captions-evaluation-criteria)

### Audio Descriptions
{: #audioDescriptions}

**Doesn't apply.** Audio descriptions tell you what happens on screen in a video.

**In PandoPM**

- PandoPM plays no video, so there is nothing to describe.
- If a later version adds video, it will have audio descriptions, and this page will say so.

**Turn it on:** Choose System Settings \> Accessibility \> Audio Descriptions.

**Learn more from Apple:** [Change Audio Descriptions settings on Mac](https://support.apple.com/guide/mac-help/change-audio-descriptions-settings-mchl2a14f1c5/mac) · [What Audio Descriptions support means for an app](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/audio-descriptions-evaluation-criteria/)

## Additional Accessibility Features

### Full Keyboard Access
{: #fullKeyboardAccess}

**Coming in version 1.2, being checked now.** Move to and use every control with the keyboard alone, without a mouse or trackpad.

**In PandoPM**

- In the toolbar, the arrow keys move between New Item, each view name and the icon buttons, and Space presses the one that is outlined.
- Every field you can change in the inspector can be reached with Tab.
- In each of the five views, the arrow keys move from item to item, and Home and End go to the first and last item.
- PandoPM uses none of the keys Full Keyboard Access needs, so they always do what macOS says they do.

**Turn it on:** Choose System Settings \> Accessibility \> Keyboard, then turn on Full Keyboard Access.

**Learn more from Apple:** [Navigate your Mac using Full Keyboard Access](https://support.apple.com/guide/mac-help/use-full-keyboard-access-mchlc06d1059/mac)

### Keyboard Shortcuts
{: #keyboardShortcuts}

**Coming in version 1.2, being checked now.** Press a key combination to choose a command without opening a menu.

**In PandoPM**

- Every command in PandoPM's menus has its own shortcut, shown beside it in the menu.
- No shortcut uses a key that macOS keeps for Full Keyboard Access, VoiceOver or editing text.
- Command-1 to Command-5 open the Agenda, Outline, Board, Activity and Timeline.
- Option-Command-F puts the cursor in the sidebar's Filter field.
- The shortcuts for Delete and Remove from PandoPM do nothing while the cursor is in a text field, so a stray key can't delete your work.

**Turn it on:** Shortcuts work without any setting. To change one, choose System Settings \> Keyboard \> Keyboard Shortcuts \> App Shortcuts.

**Learn more from Apple:** [Mac keyboard shortcuts](https://support.apple.com/en-us/102650) · [Create keyboard shortcuts for apps on Mac](https://support.apple.com/guide/mac-help/create-keyboard-shortcuts-for-apps-mchlp2271/mac)
<!-- END generated accessibility -->
