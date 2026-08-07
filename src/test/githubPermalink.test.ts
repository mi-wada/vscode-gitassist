import * as assert from "node:assert";
import { buildPermalink, parseGitHubRemote } from "../githubPermalink";

suite("githubPermalink", () => {
	test("parses https remote", () => {
		assert.deepStrictEqual(
			parseGitHubRemote("https://github.com/mi-wada/vscode-gitassist.git"),
			{ owner: "mi-wada", repo: "vscode-gitassist" },
		);
	});

	test("parses https remote without .git", () => {
		assert.deepStrictEqual(
			parseGitHubRemote("https://github.com/mi-wada/vscode-gitassist"),
			{ owner: "mi-wada", repo: "vscode-gitassist" },
		);
	});

	test("parses ssh remote", () => {
		assert.deepStrictEqual(
			parseGitHubRemote("git@github.com:mi-wada/vscode-gitassist.git"),
			{ owner: "mi-wada", repo: "vscode-gitassist" },
		);
	});

	test("parses ssh:// remote", () => {
		assert.deepStrictEqual(
			parseGitHubRemote("ssh://git@github.com/mi-wada/vscode-gitassist.git"),
			{ owner: "mi-wada", repo: "vscode-gitassist" },
		);
	});

	test("parses www.github.com remote", () => {
		assert.deepStrictEqual(
			parseGitHubRemote("https://www.github.com/foo/bar.git"),
			{ owner: "foo", repo: "bar" },
		);
	});

	test("rejects non-GitHub remote", () => {
		assert.strictEqual(
			parseGitHubRemote("https://gitlab.com/foo/bar.git"),
			undefined,
		);
	});

	test("rejects undefined remote", () => {
		assert.strictEqual(parseGitHubRemote(undefined), undefined);
	});

	test("builds a single-line permalink", () => {
		assert.strictEqual(
			buildPermalink(
				{ owner: "mi-wada", repo: "gitassist" },
				"0123456789abcdef",
				"src/extension.ts",
				{ startLine: 5, endLine: 5 },
			),
			"https://github.com/mi-wada/gitassist/blob/0123456789abcdef/src/extension.ts#L5",
		);
	});

	test("builds a multi-line permalink", () => {
		assert.strictEqual(
			buildPermalink(
				{ owner: "mi-wada", repo: "gitassist" },
				"0123456789abcdef",
				"src/extension.ts",
				{ startLine: 5, endLine: 8 },
			),
			"https://github.com/mi-wada/gitassist/blob/0123456789abcdef/src/extension.ts#L5-L8",
		);
	});
});
