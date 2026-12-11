# SignSwitch: the published pages

Generated from `relay/src/pages.js`, which is the copy the website uses. The privacy policy and terms are legal statements in the publisher's name (Navin Singh).

---

## SignSwitch privacy policy

Address: `/privacy`

Last updated 4 December 2026.

SignSwitch is a plugin for OBS Studio that brings the video of Zoom meeting participants into OBS on your own computer. It is published by Navin Singh, an individual developer in the United Kingdom, who is the data controller for the small amount of data described below.

SignSwitch is free software, licensed under GPL-2.0. It is not affiliated with Zoom or the OBS Project.

### The short version

Your meetings stay on your computer. The publisher never receives your video, audio, chat, participant names, Zoom password or Zoom access tokens.

The only thing the publisher's server ever holds is a one-time sign-in code, for at most five minutes.

There is no analytics, no advertising and no sale or sharing of data.

### What stays on your computer

**Meeting content.** Video, audio, screen shares, chat messages and participant names are received from Zoom by the plugin and passed to OBS on the same computer. They are not sent to the publisher or to any other service by the plugin. What you choose to stream or record from OBS is under your control.

**Your Zoom profile.** After you sign in, the plugin asks Zoom for your display name and personal meeting number so it can show who is signed in. These stay on your computer.

**Your Zoom sign-in.** The access and refresh tokens Zoom issues are stored in Windows Credential Manager under your Windows account. They are sent only to Zoom.

**Recordings.** If you use the recording feature, the files are saved on your own computer.

### What reaches the publisher's server

Signing in uses a small relay at this address. When you approve the sign-in, Zoom sends your browser here with a one-time authorization code and a random identifier created by the plugin. The relay keeps the code for at most five minutes and deletes it the moment the plugin collects it.

The code cannot be used on its own. Exchanging it for access needs a second secret value that is created by the plugin and never leaves your computer.

The relay is hosted on Cloudflare. As with any website, Cloudflare processes your IP address and the time of the request in order to deliver the page. The publisher does not keep request logs for this service.

### Other services the plugin talks to

**Zoom.** The plugin contains Zoom's Meeting SDK, which connects to Zoom to sign in and to join meetings. Zoom's handling of that data is covered by Zoom's own privacy statement.

**YouTube and Twitch.** Only if you enter a channel in the chat feature, the plugin connects directly to that service to read its public chat.

### Permissions requested from Zoom

View your user profile, to show who is signed in.

View your Zoom access key, so the plugin can join or start a meeting as you.

Create a meeting, used only when you choose to start a new meeting from the plugin.

### Other people in your meetings

Zoom tells participants when the plugin is given access to the meeting's video, and the host has to allow it. You are responsible for telling participants how you use their video, and for having a lawful basis to record or broadcast them.

### Keeping and deleting data

Sign-in codes on the relay are deleted when collected, or after five minutes.

To remove everything on your computer, log out from the plugin's menu, which deletes the stored tokens, and uninstall the plugin.

To withdraw the plugin's access to your Zoom account, remove the app under Added Apps in the Zoom App Marketplace.

### Your rights

Under UK data protection law you can ask for a copy of personal data held about you, or for it to be corrected or deleted, and you can complain to the Information Commissioner's Office. Because the relay holds only a short-lived code, there is normally nothing held about you to provide.

### Children

SignSwitch is not directed at children and is intended for use by adults.

### Changes

If this policy changes, the new version will be published on this page with a new date.

### Contact

Email navinsinghonline@hotmail.com.

---

## SignSwitch terms of use

Address: `/terms`

Last updated 4 December 2026.

These terms apply to SignSwitch, published by Navin Singh. By installing or using it you agree to them.

### The software and its licence

SignSwitch is free software, licensed under the GNU General Public License, version 2. It includes work by other authors, whose copyright notices are kept in the source code. You may use, copy, modify and redistribute it under that licence, and you may ask the publisher for the corresponding source code.

Zoom's Meeting SDK, which is included in the installed program, belongs to Zoom and is covered by Zoom's own terms, not by the GPL.

### Your responsibilities

Use the software only with Zoom accounts and meetings you are entitled to use, and in line with Zoom's terms of service.

Tell meeting participants if you record or broadcast them, and obtain any consent the law requires.

You are responsible for what you stream or record with OBS.

### No affiliation

SignSwitch is an independent project. It is not affiliated with, endorsed by or supported by Zoom Communications, Inc. or the OBS Project. Their names are trademarks of their owners.

### No warranty

The software is provided as it is, without warranty of any kind, to the extent the law allows. It may stop working if Zoom or OBS change their software.

### Liability

To the extent the law allows, the publisher is not liable for loss of data, loss of income, or any indirect or consequential loss arising from use of the software. Nothing in these terms limits liability that cannot legally be limited.

### Ending use

You can stop at any time by uninstalling the software and removing the app from your Zoom account.

### Governing law

These terms are governed by the law of England and Wales.

### Contact

Email navinsinghonline@hotmail.com.

---

## SignSwitch support

Address: `/support`

### Getting help

Email navinsinghonline@hotmail.com.

Support is provided by one person on a best-effort basis. Expect a reply within five working days.

Please include your OBS version, your Windows version, the step where things went wrong, and the exact message shown.

### Common problems

**The sign-in page does not finish.** Check that this site, zoom.us and api.zoom.us are reachable on port 443, then start the sign-in again from OBS.

**No video appears.** The meeting host has to allow the request to livestream. Ask the host to check for the prompt in Zoom.

**A participant's source is empty after they rejoin.** Sources are matched by exact display name. Make sure the name has not changed and is not shared by two people.

### Reporting a security problem

Use the contact address above and put Security in the subject. Please do not publish details until there has been a chance to fix the problem.

### More

See the documentation (/docs), the privacy policy (/privacy) and the terms of use (/terms).

---

## SignSwitch documentation

Address: `/docs`

### What it does

SignSwitch gives OBS Studio a separate video source for each participant in a Zoom meeting, so you can build scenes and switch between them with OBS hotkeys.

### What you need

A Windows 10 or Windows 11 PC, 64-bit.

OBS Studio 32 or later.

A Zoom account.

### Adding the app

Close OBS and run the SignSwitch installer.

Open OBS and choose **Docks, SignSwitch Controls**.

Click the login button. Your browser opens Zoom: sign in and choose **Allow**. That adds the app to your Zoom account.

When the browser says you are signed in, return to OBS.

### Using it

In the SignSwitch Controls dock, start a new meeting or join one by its number or link.

If you are not the host, the host sees a request to livestream and must choose **Allow**.

In the OBS Sources panel, add a **SignSwitch Participant** source and choose a participant.

Add one source per person you want on screen. Put them in different scenes and assign **Switch to scene** hotkeys under **Settings, Hotkeys**.

### Removing the app

In OBS, open the **SignSwitch** menu and choose **Logout**. This deletes the stored sign-in from your PC.

Uninstall **SignSwitch for OBS** from Windows Settings, Apps.

Sign in to the Zoom App Marketplace, open **Manage, Added Apps**, and choose **Remove** next to SignSwitch. This withdraws its access to your Zoom account.

### More

See support (/support), the privacy policy (/privacy) and the terms of use (/terms).
