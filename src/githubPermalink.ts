export interface GitHubRepo {
	owner: string;
	repo: string;
}

const HTTPS_REMOTE_PATTERN = /^(?:https?:\/\/)(?:www\.)?github\.com\/(.+)$/;
const SSH_REMOTE_PATTERN =
	/^(?:git@|ssh:\/\/git@)(?:www\.)?github\.com[:/](.+)$/;

export function parseGitHubRemote(
	url: string | undefined,
): GitHubRepo | undefined {
	if (!url) {
		return undefined;
	}

	const match = HTTPS_REMOTE_PATTERN.exec(url) ?? SSH_REMOTE_PATTERN.exec(url);
	if (!match) {
		return undefined;
	}

	const segments = match[1]
		.replace(/\.git\/?$/, "")
		.replace(/\/+$/, "")
		.split("/")
		.filter((segment) => segment.length > 0);

	if (segments.length < 2) {
		return undefined;
	}

	return { owner: segments[0], repo: segments[1] };
}

export interface SelectionRange {
	startLine: number;
	endLine: number;
}

export function buildPermalink(
	repo: GitHubRepo,
	ref: string,
	filePath: string,
	selection: SelectionRange,
): string {
	const base = `https://github.com/${repo.owner}/${repo.repo}/blob/${ref}/${filePath}`;
	if (selection.startLine === selection.endLine) {
		return `${base}#L${selection.startLine}`;
	}
	return `${base}#L${selection.startLine}-L${selection.endLine}`;
}
