import prisma from "./prisma.ts";
import type { InputJsonValue } from "@prisma/client/runtime/client";

class JobsDb {
    public async getNextJob() {
        const res = await prisma.agent_jobs.findFirst({
            select: {
                id: true,
                step_id: true,
                next_step_id: true,
                payload: true
            },
            where: {
                locked_at: null,
                status: 'pending'
            },
            orderBy: {
                id: 'asc'
            }
        })

        if (!res) {
            return null
        }
        const date = new Date()
        const updated = await prisma.agent_jobs.update({
            data: {
                locked_at: date,
                status: 'running'
            },
            where: {
                id: res.id
            }
        })

        return res
    }
    public async getJob(jobId: number | bigint) {
        const res = await prisma.agent_jobs.findFirst({
            where: {
                id: jobId
            }
        })
        return res
    }

    public async retryJob(jobId: number | bigint, errMessage?: string) {
        const job = await this.getJob(jobId)
        if (!job) {
            console.error(`job with id ${jobId} not found`)
            return
        }
        if (job.attempts >= 2) {
            await prisma.agent_jobs.updateMany({
                data: {
                    status: 'failed',
                    error: `${job.error} ${errMessage ? ", " + errMessage : ""}`
                },
                where: {
                    id: job.id
                }
            })
        }
        else {
            await prisma.agent_jobs.updateMany({
                data: {
                    attempts: job.attempts + 1,
                    status: 'pending',
                    locked_at: null
                },
                where: {
                    id: job.id
                }
            })
        }
    }

    public async completeJob(jobId: number | bigint, payload: InputJsonValue) {
        const job = await this.getJob(jobId)
        if (!job) {
            console.error(`job with id ${jobId} not found`)
            return
        }
        const _completed = await prisma.agent_jobs.updateMany({
            data: {
                status: 'completed'
            },
            where: {
                id: job.id
            }
        })
        if (_completed.count <= 0) {
            console.error("failed completing job")
            return
        }
        if (!job.next_step_id) {
            console.log("Job completed")
            console.log(payload)
            return
        }

        const _newJob = await prisma.agent_jobs.create({
            data: {
                step_id: job.next_step_id,
                next_step_id: job.next_step_id == 2 ? null : 2,
                payload: payload,
                status: 'pending',
                attempts: 0,
            }
        })

    }
}

const jobsDb = new JobsDb()
export default jobsDb