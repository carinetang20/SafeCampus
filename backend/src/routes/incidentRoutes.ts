import { Router } from "express";
import { prisma } from "../prisma.js";


const router = Router();

router.post("/", async (req,res) =>{
    try {
        const{
            title,
            description,
            category,
            severity,
            latitude,
            longitude,
            reportedById
        } = req.body;

        const incident = await prisma.incident.create({
            data: {
                title,
                description,
                category,
                severity,
                latitude,
                longitude,
                reportedById
            }
        });
        res.status(201).json(incident);
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to create incident"
        });
    }
});

router.get("/",async(req,res) => {
    try {
        const incidents = await prisma.incident.findMany({
            include: {
                reportedBy: {
                    select: {
                        id:true,
                        name:true,
                        email: true,
                        role:true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });
        res.json(incidents);
    }catch(error){
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve incidents."
        });
    }
});

router.get("/:id",async(req,res) => {
    try{
        const id = Number(req.params.id);
        const incident = await prisma.incident.findUnique({
            where: {
                id: id
            },
            include: {
                reportedBy: {
                    select: {
                        id:true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });
        if (!incident){
            return res.status(404).json({
                message: "Incident not found"
            });
        }
        res.json(incident);
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve incident"
        });
    }
});

router.put("/:id",async(req,res) => {
    try{
        const id = Number(req.params.id);
        const {
            title,
            description,
            category,
            severity,
            status,
            latitude,
            longitude
        } = req.body;

        const incident = await prisma.incident.update({
            where: {
                id: id
            },
            data: {
                title,
                description,
                category,
                severity,
                status,
                latitude,
                longitude,
            }
        });
        res.json(incident);

    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to update incident"
        });
    }
});

router.delete("/:id",async (req,res) => {
    try {
        const id = Number(req.params.id);
        await prisma.incident.delete({
            where:{
                id:id
            }
        });
        res.json({
            message:"Incident deleted successfully"
        });
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to delete incident"
        });
    }
});

export default router;