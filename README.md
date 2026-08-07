# Git Assist

Git/GitHub helper commands for VS Code.

## Features

- **Copy GitHub Permalink**: Copy a GitHub permalink for the current line or selection.

## Usage

1. Place your cursor on a line, or select a range of lines
2. Open the command palette (`Cmd+Shift+P` on Mac, `Ctrl+Shift+P` on Windows/Linux)
3. Run the command "gitassist: Copy GitHub Permalink"

Alternatively, you can use the default keyboard shortcut `Ctrl+; Ctrl+C` (Mac: `Cmd+; Cmd+C`), or right-click the line number gutter.

The copied permalink looks like:

```
https://github.com/owner/repo/blob/0123456789abcdef/src/extension.ts#L5-L8
```

### Customizing Keyboard Shortcut

If you prefer a different shortcut, you can customize it in your `keybindings.json`:

```json
[
  {
    "key": "cmd+k cmd+c",
    "command": "gitassist.copyGitHubPermalink",
    "when": "editorTextFocus && resourceScheme == file"
  }
]
```

## Requirements

- Visual Studio Code 1.125.0 or later.

## Install

```shell
code --install-extension mi-wada.gitassist
```

## Known Issues

- Only GitHub remotes are supported. GitLab and other remote hosts are not detected.
