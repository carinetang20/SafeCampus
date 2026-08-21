import { Router } from "express";
import { prisma } from "../prisma.js";

const router = Router();


// ==========================
// CREATE HAZARD
// POST /api/hazards
// ==========================

router.post("/", async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            severity,
            latitude,
            longitude,
            reportedById
        } = req.body;

        const hazard = await prisma.hazard.create({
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

        res.status(201).json(hazard);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create hazard"
        });
    }
});


// ==========================
// GET ALL HAZARDS
// GET /api/hazards
// ==========================

router.get("/", async (req, res) => {
    try {
        const hazards = await prisma.hazard.findMany({
            include: {
                reportedBy: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            },

            orderBy: {
                createdAt: "desc"
            }
        });

        res.json(hazards);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve hazards"
        });
    }
});


// ==========================
// GET ONE HAZARD
// GET /api/hazards/:id
// ==========================

router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const hazard = await prisma.hazard.findUnique({
            where: {
                id: id
            },

            include: {
                reportedBy: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true
                    }
                }
            }
        });

        if (!hazard) {
            return res.status(404).json({
                message: "Hazard not found"
            });
        }

        res.json(hazard);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve hazard"
        });
    }
});


// ==========================
// UPDATE HAZARD
// PUT /api/hazards/:id
// ==========================

router.put("/:id", async (req, res) => {
    try {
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

        const hazard = await prisma.hazard.update({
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
                longitude
            }
        });

        res.json(hazard);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update hazard"
        });
    }
});


// ==========================
// DELETE HAZARD
// DELETE /api/hazards/:id
// ==========================

router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.hazard.delete({
            where: {
                id: id
            }
        });

        res.json({
            message: "Hazard deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete hazard"
        });
    }
});


export default router;