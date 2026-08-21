import { Router } from "express";
import { prisma } from "../prisma.js";

const router = Router();

//create user
//POST /api/users
router.post("/",async(req,res) => {
    try {
        const {
            name,
            email,
            password,
            role
        } = req.body;

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password,
                role
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true
            }
        });
        res.status(201).json(user);
    }catch(error){
        console.error(error);

        res.status(500).json({
            message: "Failed to create user"
        });
    }
});

//GET all users
//GET /api/users
router.get("/",async(req, res) => {
    try{
        const users = await prisma.user.findMany({
            select: {
                id:true,
                name: true,
                email: true,
                role: true,
                createdAt: true
            },
            orderBy: {
                createdAt: "desc"
            }
        });
        res.json(users);
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve users"
        });
    }
});

//GET ONE user
//GET /api/users/:id
router.get("/:id",async(req,res) => {
    try{
        const id = Number(req.params.id);

        const user = await prisma.user.findUnique({
            where: {
                id: id
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true
            }
        });
        if (!user){
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.json(user);
    }catch(error){
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve user"
        });
    }
});
//update user
//PUT /api/users/:id
router.put("/:id",async(req,res) => {
    try{
        const id = Number(req.params.id);

        const {
            name,
            email,
            role
        } = req.body;

        const user = await prisma.user.update({
            where: {
                id: id
            },
            data: {
                name,
                email,
                role
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true
            }
        });
        res.json(user);
    }catch(error){
        console.error(error);

        res.status(500).json({
            message: "Failed to update user"
        });
    }
});

//delete user
//delete /api/users/:id
router.delete("/:id",async(req,res) => {
    try {
        const id = Number(req.params.id);

        await prisma.user.delete({
            where: {
                id: id
            }
        });
        res.json({
            message: "User deleted successfully"
        });
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to delete user"
        });
    }
});
export default router;