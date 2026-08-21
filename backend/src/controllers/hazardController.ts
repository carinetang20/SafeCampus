import express from "express";
import type { Request, Response } from "express";
import { prisma } from "../prisma.js";

//create hazard
export const createHazard = async(req: Request, res: Response) => {
    try{
        const{
            title,
            description,
            category,
            severity,
            latitude,
            longitude,
            reportedById,
        } = req.body;

        if (!title || !description || !category || !severity){
            return res.status(400).json({
                message: "Required fields are missing",
            });
        }
        const hazard = await prisma.hazard.create({
            data:{
                title,
                description,
                category,
                severity,
                latitude,
                longitude,
                reportedById,
            },
        });

        return res.status(201).json({
            message: "Hazard created successfully",
            hazard,
        });
    }catch(error){
        console.error("Create hazard error:",error);

        return res.status(500).json({
            message: "Failed to create hazard",
        });
    }
};

//get all hazards
export const getHazards = async(req: Request, res: Response) => {
    try {
        const hazards = await prisma.hazard.findMany({
            orderBy:{
                createdAt: "desc",
            },
            include:{
                reportedBy:{
                    select: {
                        id:true,
                        name: true,
                    },
                },
            },
        });
        return res.status(200).json(hazards);
    }catch(error){
        console.error("Get hazards error:",error);

        return res.status(500).json({
            message: "Failed to fetch hazards",
        });
    }
};
//get one hazard
export const getHazardById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const hazard = await prisma.hazard.findUnique({
            where: {
                id:id,
            },
            include: {
                reportedBy: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
        if (!hazard){
            return res.status(404).json({
                message: "Hazard not found",
            });
        }
        return res.status(200).json(hazard);
    }catch(error){
        console.error("Get hazard error:",error);

        return res.status(500).json({
            message: "Failed to fetch hazard",
        });
    }
};

//update hazard
export const updateHazard = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const {
            title,
            description,
            category,
            severity,
            latitude,
            longitude,
        } = req.body;

        const existingHazard = await prisma.hazard.findUnique({
            where: {id},
        });
        if (!existingHazard){
            return res.status(404).json({
                message: "Hazard not found",
            });
        }
        const hazard = await prisma.hazard.update({
            where: {id},
            data: {
                title,
                description,
                category,
                severity,
                latitude,
                longitude,
            },
        });
        return res.status(200).json({
            message: "Hazard updated successfully",
            hazard,
        });
    }catch(error){
        console.error("Update hazard error:",error);
        return res.status(500).json({
            message: "Failed to update hazard",
        });
    }
};

//delete hazard
export const deleteHazard = async( req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const existingHazard = await prisma.hazard.findUnique({
            where: {id : id},
        });
        if (!existingHazard){
            return res.status(404).json({
                message: "Hazard not found",
            });
        }
        await prisma.hazard.delete({
            where: {id},
        });
        return res.status(200).json({
            message: "Hazard deleted successfully",
        });
    }catch(error){
        console.error("Delete hazard error:",error);
        return res.status(500).json({
            message: "Failed to delete hazard",
        });
    }
};
