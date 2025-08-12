import { Response, Request } from 'express'
import prisma from '../../prisma/client';

export async function userController(req: Request, res: Response) {
    const users = await prisma.user.findMany();
    res.json(users)
}

export async function createUser(req: Request, res: Response) {
    // const { name, age, status, dateOfBirth } = req.body

    try {
        const user = await prisma.user.create({
            data: { ...req.body }
        })

        res.json(user)
    } catch (error) {
        console.error("CREATE USER ERROR:", error)
        res.status(500).json({ error: "Internal Server Error" })
    }

}

export async function getUserById(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({
            where: { id: Number(id) },
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        console.error("GET USER BY ID ERROR:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function updateUser(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const user = await prisma.user.update({
            where: { id: Number(id) },
            data: { ...req.body },
        });

        res.json(user);
    } catch (error) {
        console.error("UPDATE USER ERROR:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function deleteUser(req: Request, res: Response) {
    try {
        const { id } = req.params;
        await prisma.user.delete({
            where: { id: Number(id) },
        });

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("DELETE USER ERROR:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}
