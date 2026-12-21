import * as vscode from 'vscode';

const API_URL = 'http://localhost:3000/api/chat/uploadContext';
const SECRET_KEY_NAME = 'vscode_upload_token';
const LAST_SIGNATURE_KEY = 'last_sent_code_signature';

export function activate(context: vscode.ExtensionContext) {
    const setApiKeyCmd = vscode.commands.registerCommand('code-context-handler.setApiKey', async () => {
        const apiKey = await vscode.window.showInputBox({
            title: 'Konfiguracja klucza API',
            prompt: 'Wklej klucz wygenerowany w panelu webowym (zaczyna się od vsc_)',
            placeHolder: 'vsc_...',
            password: true,
            ignoreFocusOut: true,
            validateInput: (value) => {
                if (!value || !value.trim().startsWith('vsc_')) {
                    return 'Klucz musi zaczynać się od prefiksu vsc_';
                }
                return null;
            }
        });

        if (apiKey) {
            await context.secrets.store(SECRET_KEY_NAME, apiKey.trim());
            await context.globalState.update(LAST_SIGNATURE_KEY, '');
            vscode.window.showInformationMessage('Klucz API został bezpiecznie zapisany!');
        }
    });

    const windowStateListener = vscode.window.onDidChangeWindowState(async (state) => {
        if (state.focused) {
            return;
        }

        const editor = vscode.window.activeTextEditor;
        if (!editor || editor.selection.isEmpty) {
            return;
        }

        const selectedText = editor.document.getText(editor.selection);
        if (!selectedText.trim()) {
            return;
        }

        const relativePath = vscode.workspace.asRelativePath(editor.document.uri.fsPath);
        const startLine = editor.selection.start.line + 1;
        const endLine = editor.selection.end.line + 1;

        const currentSignature = `${relativePath}:${startLine}-${endLine}:${selectedText}`;
        const lastSentSignature = context.globalState.get<string>(LAST_SIGNATURE_KEY, '');

        if (currentSignature === lastSentSignature) {
            return;
        }

        const token = await context.secrets.get(SECRET_KEY_NAME);
        if (!token) {
            const action = await vscode.window.showWarningMessage(
                'Brak klucza API dla wtyczki AI.',
                'Wklej klucz API'
            );
            if (action === 'Wklej klucz API') {
                vscode.commands.executeCommand('code-context-handler.setApiKey');
            }
            return;
        }

        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    fileName: `${relativePath} (lines ${startLine}-${endLine})`,
                    language: editor.document.languageId,
                    code: selectedText
                })
            });

            if (res.ok) {
                await context.globalState.update(LAST_SIGNATURE_KEY, currentSignature);
            } else if (res.status === 401 || res.status === 403) {
                const action = await vscode.window.showErrorMessage(
                    'Klucz API wygasł lub jest nieprawidłowy.',
                    'Wklej nowy klucz'
                );
                if (action === 'Wklej nowy klucz') {
                    vscode.commands.executeCommand('code-context-handler.setApiKey');
                }
            }
        } catch (err) {
            console.error('[AI Context] Błąd połączenia z Expressem:', err);
        }
    });

    context.subscriptions.push(setApiKeyCmd, windowStateListener);
}

export function deactivate() {}