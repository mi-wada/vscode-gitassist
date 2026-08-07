import * as vscode from "vscode";

// Minimal subset of the built-in git extension API
// (https://github.com/microsoft/vscode/blob/main/extensions/git/src/api/git.d.ts)
export interface GitAPI {
	getRepository(uri: vscode.Uri): Repository | undefined;
}

export interface Repository {
	rootUri: vscode.Uri;
	state: RepositoryState;
}

export interface RepositoryState {
	HEAD: Branch | undefined;
	remotes: Remote[];
}

export interface Branch {
	commit: string;
}

export interface Remote {
	fetchUrl?: string;
}

export function getGitAPI(): GitAPI | undefined {
	const gitExtension = vscode.extensions.getExtension("vscode.git");
	if (!gitExtension) {
		return undefined;
	}
	const git = gitExtension.exports as
		| { getAPI(version: 1): GitAPI }
		| undefined;
	return git?.getAPI(1);
}
