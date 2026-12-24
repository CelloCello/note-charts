# Security policy

Please report suspected vulnerabilities privately. Examples include a note executing code, unexpected network activity, or changes to files outside the intended note.

## Report a vulnerability

Open the repository’s **Security** tab and select **Report a vulnerability** if available. If the button is missing, open a public issue titled **Private security contact requested** with no vulnerability details. Wait for a private channel before sharing the report.

Include the affected Note Charts and Obsidian versions, operating system, impact, and the smallest safe reproduction using fictional data. Do not send a vault, account credentials, tokens or personal notes.

Please test against the latest available release or, before the first release, the current default branch. If you can only reproduce the issue on an older version, include that version too.

## What runs locally

Note Charts renders Markdown locally and stores its animation preference in Obsidian’s plugin settings. It has no built-in AI client, telemetry or network service. The AI integration copies text on request. Review any text before sharing it with an external assistant.

The optional skill command creates a symbolic link in your home directory only if you run it yourself. Review the command and the source checkout first. Changes to the linked directory affect the installed skill.
