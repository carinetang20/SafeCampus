import { useEffect, useState } from "react";
import {api} from "../services/api";

interface Hazard {
    id: number;
    title: string;
    description: string;
    category: string;
    severity: string;
    status: string;
}

export default function Hazards(){
    const [hazards, setHazards] = useState<Hazard[]>([]);

    useEffect(() => {
        getHazards();
    }, []);

    const getHazards = async () => {
        try {
            const response = await api.get("/hazards");

            setHazards(response.data);
        }catch(error){
            console.error(error);
        }
    };
    return (
        <div>
            <h1>Hazards</h1>
            {hazards.map((hazard) => (
                <div key={hazard.id}>
                    <h2>{hazard.title}</h2>

                    <p>{hazard.description}</p>

                    <p>Severity: {hazard.severity}</p>

                    <p>Status: {hazard.status}</p>
        </div>
            ))}
        </div>
    );
}