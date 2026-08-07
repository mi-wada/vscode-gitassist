import * as assert from "node:assert";
import * as vscode from "vscode";

suite("Extension Test Suite", () => {
	async function activateExtension() {
		const extension = vscode.extensions.getExtension("mi-wada.gitassist");
		assert.ok(extension, 'Extension "mi-wada.gitassist" is not found.');
		await extension.activate();
	}

	test("registers the copy GitHub permalink command", async () => {
		await activateExtension();
		const commands = await vscode.commands.getCommands(true);
		assert.ok(
			commands.includes("gitassist.copyGitHubPermalink"),
			'"gitassist.copyGitHubPermalink" command is not registered.',
		);
	});
});
