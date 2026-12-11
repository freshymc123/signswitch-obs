// Public pages for SignSwitch: privacy policy, terms of use, support and
// documentation. Zoom's Marketplace listing links to these.
//
// Everything stated here must stay true of the code. If the plugin or this
// relay starts handling data differently, change the privacy policy first.

// The privacy policy and terms are statements made in the publisher's name.
// The publisher read and approved this text on 22 November 2026, on 4 December
// 2026 asked for the upstream project's name to be taken out of it, and on
// 6 December 2026 asked for the privacy policy to be updated for the move to
// signswitch.signreachapp.cc. Any further change to the privacy policy or terms
// needs their approval again before it is deployed.
export const PAGES_PUBLISHED = true;

export const PUBLISHER = "Navin Singh";
export const PRODUCT = "SignSwitch";
export const LAST_UPDATED = "6 December 2026";
export const SITE_HOST = "signswitch.signreachapp.cc";

// Shown on the support, privacy and terms pages. Chosen by the publisher on
// 22 November 2026: the email of the Zoom account that owns the app.
export const CONTACT_EMAIL = "navinsinghonline@hotmail.com";

function contactLine() {
  return CONTACT_EMAIL
    ? `Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`
    : "A contact address will be published here before the app is listed.";
}

export const PAGES = {
  "/privacy": {
    title: `${PRODUCT} privacy policy`,
    sections: [
      [null, [
        `Last updated ${LAST_UPDATED}.`,
        `${PRODUCT} is a plugin for OBS Studio that brings the video of Zoom meeting participants into OBS on your own computer. It is published by ${PUBLISHER}, an individual developer in the United Kingdom, who is the data controller for the small amount of data described below.`,
        `${PRODUCT} is free software, licensed under GPL-2.0. It is not affiliated with Zoom or the OBS Project.`,
      ]],
      ["The short version", [
        "Your meetings stay on your computer. The publisher never receives your video, audio, chat, participant names, Zoom password or Zoom access tokens.",
        "The only thing the publisher's server ever holds is a one-time sign-in code, for at most five minutes.",
        "There is no analytics, no advertising and no sale or sharing of data.",
      ]],
      ["What stays on your computer", [
        "<strong>Meeting content.</strong> Video, audio, screen shares, chat messages and participant names are received from Zoom by the plugin and passed to OBS on the same computer. They are not sent to the publisher or to any other service by the plugin. What you choose to stream or record from OBS is under your control.",
        "<strong>Your Zoom profile.</strong> After you sign in, the plugin asks Zoom for your display name and personal meeting number so it can show who is signed in. These stay on your computer.",
        "<strong>Your Zoom sign-in.</strong> The access and refresh tokens Zoom issues are stored in Windows Credential Manager under your Windows account. They are sent only to Zoom.",
        "<strong>Zoom on the same computer.</strong> So that it can join a meeting you already have open, the plugin checks whether the Zoom app on your PC has a meeting window open and reads the meeting number from the Zoom app's start-up details. If you click the button to join the meeting on this PC, it also looks for a Zoom meeting link on your clipboard. This is used only to join that meeting. It is not stored and is not sent to the publisher.",
        "<strong>Other windows.</strong> If you use the JW Library window chooser, the plugin reads the titles, sizes and positions of JW Library's windows and brings the one you choose to the front. Your choice of display is kept in OBS's settings on your computer.",
      ]],
      ["What reaches the publisher's server", [
        `Signing in uses a small relay at ${SITE_HOST}. When you approve the sign-in, Zoom sends your browser here with a one-time authorization code and a random identifier created by the plugin. The relay keeps the code for at most five minutes and deletes it the moment the plugin collects it.`,
        "The code cannot be used on its own. Exchanging it for access needs a second secret value that is created by the plugin and never leaves your computer.",
        "The relay, this website and the installer download are hosted on Cloudflare. As with any website, Cloudflare processes your IP address and the time of the request in order to deliver the page or file. The publisher does not keep request logs for this service.",
      ]],
      ["Other services the plugin talks to", [
        "<strong>Zoom.</strong> The plugin contains Zoom's Meeting SDK, which connects to Zoom to sign in and to join meetings. Zoom's handling of that data is covered by Zoom's own privacy statement.",
      ]],
      ["Permissions requested from Zoom", [
        "View your user profile, to show who is signed in.",
        "View your Zoom access key, so the plugin can join or start a meeting as you.",
        "Create a meeting, used only when you choose to start a new meeting from the plugin.",
      ]],
      ["Other people in your meetings", [
        "The plugin joins the meeting as a participant named OBS. Zoom tells participants when the plugin is given access to the meeting's video, and the host has to allow it. You are responsible for telling participants how you use their video, and for having a lawful basis to record or broadcast them.",
      ]],
      ["Keeping and deleting data", [
        "Sign-in codes on the relay are deleted when collected, or after five minutes.",
        "To remove everything on your computer, log out from the plugin's menu, which deletes the stored tokens, and uninstall the plugin.",
        "To withdraw the plugin's access to your Zoom account, remove the app under Added Apps in the Zoom App Marketplace.",
      ]],
      ["Your rights", [
        "Under UK data protection law you can ask for a copy of personal data held about you, or for it to be corrected or deleted, and you can complain to the Information Commissioner's Office. Because the relay holds only a short-lived code, there is normally nothing held about you to provide.",
      ]],
      ["Children", [`${PRODUCT} is not directed at children and is intended for use by adults.`]],
      ["Changes", ["If this policy changes, the new version will be published on this page with a new date."]],
      ["Contact", [contactLine()]],
    ],
  },

  "/terms": {
    title: `${PRODUCT} terms of use`,
    sections: [
      [null, [
        `Last updated ${LAST_UPDATED}.`,
        `These terms apply to ${PRODUCT}, published by ${PUBLISHER}. By installing or using it you agree to them.`,
      ]],
      ["The software and its licence", [
        `${PRODUCT} is free software, licensed under the GNU General Public License, version 2. It includes work by other authors, whose copyright notices are kept in the source code. You may use, copy, modify and redistribute it under that licence, and you may ask the publisher for the corresponding source code.`,
        "Zoom's Meeting SDK, which is included in the installed program, belongs to Zoom and is covered by Zoom's own terms, not by the GPL.",
      ]],
      ["Your responsibilities", [
        "Use the software only with Zoom accounts and meetings you are entitled to use, and in line with Zoom's terms of service.",
        "Tell meeting participants if you record or broadcast them, and obtain any consent the law requires.",
        "You are responsible for what you stream or record with OBS.",
      ]],
      ["No affiliation", [
        `${PRODUCT} is an independent project. It is not affiliated with, endorsed by or supported by Zoom Communications, Inc. or the OBS Project. Their names are trademarks of their owners.`,
      ]],
      ["No warranty", [
        "The software is provided as it is, without warranty of any kind, to the extent the law allows. It may stop working if Zoom or OBS change their software.",
      ]],
      ["Liability", [
        "To the extent the law allows, the publisher is not liable for loss of data, loss of income, or any indirect or consequential loss arising from use of the software. Nothing in these terms limits liability that cannot legally be limited.",
      ]],
      ["Ending use", ["You can stop at any time by uninstalling the software and removing the app from your Zoom account."]],
      ["Governing law", ["These terms are governed by the law of England and Wales."]],
      ["Contact", [contactLine()]],
    ],
  },

  "/support": {
    title: `${PRODUCT} support`,
    sections: [
      ["Getting help", [
        contactLine(),
        "Support is provided by one person on a best-effort basis. Expect a reply within five working days.",
        "Please include your OBS version, your Windows version, the step where things went wrong, and the exact message shown.",
      ]],
      ["Common problems", [
        `<strong>The sign-in page does not finish.</strong> Check that ${SITE_HOST}, zoom.us and api.zoom.us are reachable on port 443, then start the sign-in again from OBS.`,
        "<strong>No video appears.</strong> The meeting host has to allow the request to livestream. Ask the host to check for the prompt in Zoom.",
        "<strong>A participant's source is empty after they rejoin.</strong> Sources are matched by exact display name. Make sure the name has not changed and is not shared by two people.",
      ]],
      ["Reporting a security problem", ["Use the contact address above and put Security in the subject. Please do not publish details until there has been a chance to fix the problem."]],
      ["More", ['See the <a href="/docs">documentation</a>, the <a href="/privacy">privacy policy</a> and the <a href="/terms">terms of use</a>.']],
    ],
  },

  "/docs": {
    title: `${PRODUCT} documentation`,
    sections: [
      ["What it does", [
        `${PRODUCT} is a plugin for OBS Studio on Windows, made for sign-language meetings. It joins your Zoom meeting and gives OBS a separate video source for each participant you choose, so an operator can put the right signer on screen and switch between people with keyboard shortcuts.`,
        "The audience watches what OBS sends out: a stream, a recording or a screen in the room. People in the Zoom meeting see Zoom as usual.",
      ]],
      ["What you need", [
        "A Windows 10 or Windows 11 PC, 64-bit.",
        "OBS Studio 32 or later.",
        "A Zoom account to sign in with.",
        "A meeting whose host will allow the request to livestream. See <strong>Host approval</strong> below.",
      ]],
      ["Installing", [
        `<strong>1.</strong> Download the installer from <a href="https://${SITE_HOST}/">${SITE_HOST}</a>.`,
        "<strong>2.</strong> Close OBS and run the installer. It is not code-signed, so Windows SmartScreen shows a warning: choose <strong>More info</strong>, then <strong>Run anyway</strong>.",
        "<strong>3.</strong> Keep the suggested folder, which is where OBS Studio is installed, and finish the installer.",
        "<strong>4.</strong> Open OBS. A <strong>SignSwitch</strong> menu appears in the menu bar. Choose <strong>Docks, SignSwitch Controls</strong> if the dock is not already showing.",
        "To update, run a newer installer over the top. It replaces the old files, and you stay signed in.",
      ]],
      ["Signing in", [
        "<strong>1.</strong> In the SignSwitch Controls dock, click <strong>Sign in to Zoom</strong>.",
        "<strong>2.</strong> Your browser opens Zoom. Sign in and choose <strong>Allow</strong>. The first time, this also adds the app to your Zoom account.",
        "<strong>3.</strong> When the browser says you are signed in, return to OBS. The dock shows your name within a few seconds.",
        "You stay signed in between sessions. The sign-in is stored in Windows Credential Manager on your PC.",
      ]],
      ["Joining a meeting", [
        "<strong>The meeting already open on this PC.</strong> If the Zoom app on the same PC is in a meeting, SignSwitch offers to join it. Click <strong>Join the Zoom meeting on this PC</strong>. When it can read the meeting number from Zoom, it joins by itself; otherwise copy the meeting's invite link first and click the button.",
        "<strong>Any other meeting.</strong> Click <strong>Start or join a Zoom meeting</strong>, then enter a meeting number or paste an invite link, or start a new meeting.",
        "SignSwitch joins as a separate participant named <strong>OBS</strong>. It has no camera or microphone of its own, and its Zoom window stays hidden.",
        "When the dock shows <strong>Connected to a meeting</strong>, you are ready to choose participants.",
      ]],
      ["Host approval", [
        "Zoom only hands video to SignSwitch once the meeting host agrees. If you are the host, this happens without a prompt. If you are not, the host sees a request to allow livestreaming and must choose <strong>Allow</strong>.",
        "Zoom shows everyone in the meeting that livestreaming is in use.",
        "Until Zoom has approved SignSwitch for general use, it can only join meetings hosted by the Zoom account it was built for.",
      ]],
      ["Putting people on screen", [
        "<strong>1.</strong> In the dock, each row is one <strong>SignSwitch Participant</strong> source. Use the drop-down under its name to choose who it shows.",
        "<strong>2.</strong> Choose a person by name, or <strong>[Active Speaker]</strong> to follow whoever Zoom treats as speaking.",
        "<strong>3.</strong> Click <strong>Add Participant</strong> for each further person you want available.",
        "<strong>4.</strong> Use the buttons at the end of a row to add that source to a scene.",
        "You can also add a source from the OBS Sources panel: <strong>Add, SignSwitch Participant</strong>.",
        "A source follows its person by display name. If they leave and rejoin with the same name, the source reconnects by itself. If two people share a name, or someone renames themselves, choose them again.",
      ]],
      ["Switching with keyboard shortcuts", [
        "Put each person, or each layout, in its own OBS scene. Then give each scene a shortcut.",
        "<strong>1.</strong> Click <strong>Scene hotkeys</strong> in the dock, or choose <strong>SignSwitch, Scene Hotkeys</strong>.",
        "<strong>2.</strong> Click the box beside a scene and press the keys that should switch to it. Press Backspace to clear one.",
        "<strong>3.</strong> Close the window. The shortcuts are saved with OBS.",
        "These are OBS's own scene hotkeys. They also appear under <strong>Settings, Hotkeys</strong> in OBS and work while another application is in front.",
      ]],
      ["JW Library window", [
        "JW Library can have two windows with the same name, and OBS's Window Capture may pick the wrong one. SignSwitch lets you choose.",
        "<strong>1.</strong> Add a normal OBS <strong>Window Capture</strong> source for JW Library.",
        "<strong>2.</strong> Click <strong>JW Library window</strong> in the dock, or choose <strong>SignSwitch, JW Library Window</strong>.",
        "<strong>3.</strong> Pick the window by its size and display, then click <strong>Use this window</strong>.",
        "Tick <strong>Choose the window on this display automatically when OBS starts</strong> to have it chosen for you next time.",
      ]],
      ["Sound", [
        "SignSwitch brings in video. For sound, use OBS's <strong>Desktop Audio</strong>, which captures what the PC plays, including the Zoom app's meeting audio.",
        "To send your OBS picture back into the meeting, start OBS's <strong>Virtual Camera</strong> and choose it as the camera in the Zoom app.",
      ]],
      ["If something goes wrong", [
        `<strong>The sign-in page does not finish.</strong> Check that ${SITE_HOST}, zoom.us and api.zoom.us are reachable on port 443, then start the sign-in again from OBS.`,
        "<strong>The message says the app must be published before joining external meetings.</strong> The meeting is hosted by a different Zoom account from the one SignSwitch was built for. This limit goes once Zoom approves the app.",
        "<strong>Connected, but a source is black.</strong> The host has not allowed livestreaming yet, or the person has their camera off.",
        "<strong>The drop-down says Waiting for participants.</strong> SignSwitch is not in a meeting, or nobody else has joined yet.",
        "<strong>A source is empty after someone rejoins.</strong> Their display name changed, or two people share it. Choose them again.",
        "<strong>The SignSwitch menu is missing.</strong> The plugin was installed to a different folder from OBS. Run the installer again and choose the OBS Studio folder.",
        "<strong>Join the Zoom meeting on this PC does nothing.</strong> Copy the meeting's invite link in Zoom, then click the button again.",
        'For anything else, see <a href="/support">support</a>.',
      ]],
      ["Removing the app", [
        "<strong>1.</strong> In OBS, open the <strong>SignSwitch</strong> menu and choose <strong>Logout of Zoom</strong>. This deletes the stored sign-in from your PC.",
        "<strong>2.</strong> Uninstall <strong>SignSwitch for OBS</strong> from Windows Settings, Apps.",
        "<strong>3.</strong> Sign in to the Zoom App Marketplace, open <strong>Manage, Added Apps</strong>, and choose <strong>Remove</strong> next to SignSwitch. This withdraws its access to your Zoom account.",
      ]],
      ["More", ['See <a href="/support">support</a>, the <a href="/privacy">privacy policy</a> and the <a href="/terms">terms of use</a>.']],
    ],
  },
};
