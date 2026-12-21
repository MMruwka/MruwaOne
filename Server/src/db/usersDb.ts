import { Decimal, PrismaClientKnownRequestError } from "@prisma/client/runtime/client"
import prisma from "./prisma.ts"

class UsersDB {
    public async addUser(email: string, sub: Decimal) {
        const newUser = await prisma.users.create({
            data: {
                email: email,
                sub: sub,
            }
        })

        return newUser.id
    }

    public async getUser(email: string, sub: Decimal) {
        try {
            const user = await prisma.users.findFirstOrThrow({
                where: {
                    email: email,
                    sub: sub
                }
            })
            return user
        }
        catch (err) {
            return -1
        }
    }
}

const usersDb = new UsersDB()
export default usersDb