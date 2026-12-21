import { spawn, execSync, type ChildProcess } from "node:child_process";
import modelsDb from "../db/modelsDb.ts";

const LLAMA_PATH = "C:/Users/Mateusz.Maj/Desktop/Mruwa One/Llama-cpp/"

export class LlamaProcessService {
    private activeProcess: ChildProcess | null = null;
    public modelId: number | null = null;
    public isReady: boolean = false;
    private isWin: boolean = process.platform === "win32";

    constructor() {
        this.registerExitHandlers();
    }


    private killOrphanedProcesses(): void {
        try {
            if (this.isWin) {
                execSync("taskkill /F /IM llama-server.exe /T", { stdio: "ignore" });
            } else {
                execSync("pkill -9 -f llama-server", { stdio: "ignore" });
            }
        } catch {

        }
    }

    public async startModel(modelId: number): Promise<void> {
        if (this.activeProcess) {
            this.stopModel();
        }
        this.killOrphanedProcesses();
        this.isReady = false;

        const model = await modelsDb.getModelWithId(modelId);
        const startParams = model?.startParams
        if (!startParams || startParams == null) {
            throw new Error("model not found");
        }
        console.log("loading model: ",model.modelName)
        return new Promise((resolve, reject) => {
            const proc = spawn(startParams, { shell: true,cwd: LLAMA_PATH });
            this.activeProcess = proc;
            this.modelId = modelId;

            proc.stderr?.on("data", (chunk: Buffer) => {
                const logText = chunk.toString();
                console.log(`[LLAMA LOG]: ${logText.trim()}`);

                if (!this.isReady && logText.includes("listening on")) {
                    this.isReady = true;
                    resolve();
                }
            });

            proc.stdout?.on("data", (chunk: Buffer) => {
                console.log(`[LLAMA OUT]: ${chunk.toString().trim()}`);
            });

            proc.on("close", (code) => {
                console.log(`llama-server zamknięty z kodem: ${code}`);
                const wasReady = this.isReady;

                this.activeProcess = null;
                this.modelId = null;
                this.isReady = false;

                if (!wasReady) {
                    reject(new Error(`llama-server padł podczas startu (kod: ${code})`));
                }
            });

            proc.on("error", (err) => {
                this.activeProcess = null;
                this.modelId = null;
                this.isReady = false;
                reject(err);
            });
        });
    }

    public stopModel(): void {
        if (!this.activeProcess || !this.activeProcess.pid) return;

        try {
            if (this.isWin) {
                execSync(`taskkill /PID ${this.activeProcess.pid} /T /F`, { stdio: "ignore" });
            } else {
                this.activeProcess.kill("SIGKILL");
            }
        } catch {

        } finally {
            this.activeProcess = null;
            this.modelId = null;
            this.isReady = false;
        }
    }

    private registerExitHandlers(): void {
        const cleanup = (signal: string, exitCode = 0) => {
            console.log(`\n[SYSTEM] Otrzymano ${signal}. Zwalniam VRAM...`);
            this.stopModel();
            process.exit(exitCode);
        };

        process.on("SIGINT", () => cleanup("SIGINT", 0));
        process.on("SIGTERM", () => cleanup("SIGTERM", 0));

        process.on("uncaughtException", (err) => {
            console.error("[CRASH] Nieobsłużony wyjątek:", err);
            cleanup("uncaughtException", 1);
        });

        process.on("unhandledRejection", (reason) => {
            console.error("[CRASH] Nieobsłużony Promise:", reason);
            cleanup("unhandledRejection", 1);
        });

        process.on("exit", () => {
            this.stopModel();
        });
    }
}

export const llamaService = new LlamaProcessService();