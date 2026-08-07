import * as path from "node:path";
import * as vscode from "vscode";
import { getGitAPI } from "./gitApi";
import { buildPermalink, parseGitHubRemote } from "./githubPermalink";

export function activate(context: vscode.ExtensionContext) {
	context.subscriptions.push(
		vscode.commands.registerCommand(
			"gitassist.copyGitHubPermalink",
			copyGitHubPermalink,
		),
	);
}

export function deactivate() {}

async function copyGitHubPermalink() {
	const editor = vscode.window.activeTextEditor;
	if (!editor) {
		vscode.window.showErrorMessage("No active editor.");
		return;
	}

	const git = getGitAPI();
	if (!git) {
		vscode.window.showErrorMessage("Git extension is not available.");
		return;
	}

	const repository = git.getRepository(editor.document.uri);
	if (!repository || !repository.state.HEAD) {
		vscode.window.showErrorMessage(
			"Could not find a Git repository for this file.",
		);
		return;
	}

	const repo = repository.state.remotes
		.map((remote) => parseGitHubRemote(remote.fetchUrl))
		.find(
			(parsed): parsed is NonNullable<typeof parsed> => parsed !== undefined,
		);
	if (!repo) {
		vscode.window.showErrorMessage(
			"Could not find a GitHub remote for this repository.",
		);
		return;
	}

	const filePath = path
		.relative(repository.rootUri.fsPath, editor.document.uri.fsPath)
		.split(path.sep)
		.join("/");

	const permalink = buildPermalink(
		repo,
		repository.state.HEAD.commit,
		filePath,
		{
			startLine: editor.selection.start.line + 1,
			endLine: editor.selection.end.line + 1,
		},
	);

	await vscode.env.clipboard.writeText(permalink);
	vscode.window.setStatusBarMessage(
		`Copied GitHub permalink: ${permalink}`,
		3000,
	);
}
