import {Router} from "express";
import {prisma} from "../prisma.js";

const router = Router();

router.post("/",async(req,res) => {
    try {
        const {
            name,
            description,
            building,
            latitude,
            longitude
        } = req.body;
        const location = await prisma.location.create({
            data: {
                name,
                description,
                building,
                latitude,
                longitude
            }
        });
        res.status(201).json(location);

    }catch(error){
        console.error(error);

        res.status(500).json({
            message: "Failed to create location"
        });
    }
});

//get all locations
//get /api/locations

router.get("/",async(req,res) => {
    try {
        const locations = await prisma.location.findMany({
            orderBy:{
                name: "asc"
            }
        });
        res.json(locations);
    }catch(error){
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve locations"
        });
    }
});

//get one location
//GET /api/locations/:id

router.get("/:id",async(req,res) => {
    try{
        const id = Number(req.params.id);
        const location = await prisma.location.findUnique({
            where:{
                id:id
            }
        });

        if (!location){
            return res.status(404).json({
                message: "Location not found"
            });
        }
        res.json(location);
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to retrieve location"
        });
    }
});

//update location
//PUT /api/locations/:id
router.put("/:id",async(req,res) => {
    try {
        const id = Number(req.params.id);
        const {
            name,
            description,
            building,
            latitude,
            longitude
        } = req.body;
        const location = await prisma.location.update({
            where: {
                id : id
            },
            data: {
                name,
                description,
                building,
                latitude,
                longitude
            }
        });
        res.json(location);
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to update location"
        });
    }
});
//delete location
//delete /api/locations/:id
router.delete("/:id",async(req,res) => {
    try{
        const id = Number(req.params.id);
        await prisma.location.delete({
            where: {
                id: id
            }
        });
        res.json({
            message: "Location deleted successfully"
        });
    }catch(error){
        console.error(error);
        res.status(500).json({
            message: "Failed to delete location"
        });
    }
});
export default router;