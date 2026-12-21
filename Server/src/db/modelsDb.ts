import prisma from "./prisma.ts";

class ModelsDb{
    public async getAllModels()
    {
        const res  = await prisma.models.findMany({
            select:{
                id: true,
                modelName: true
            }
        })
        return res
    }

    public async getModelWithId(id:number)
    {
        const res = await prisma.models.findUnique({
            where:{
                id: id
            }
        })
        return res
    }
}

const modelsDb = new ModelsDb()
export default modelsDb