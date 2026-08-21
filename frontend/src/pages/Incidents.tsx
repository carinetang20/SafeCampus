import {useEffect, useState} from "react";
import {api} from "../services/api";

interface Incident {
    id: number;
    title: string;
    description: string;
    category: string;
    severity: string;
    status: string;
    latitude: number | null;
    longitude: number | null;
    createdAt: string;

    reportedBy: {
        id: number;
        name: string;
        email: string;
        role: string;
    };
}
export default function Incidents(){
    const [incidents,setIncidents] = useState<Incident[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    
    useEffect(() => {
        getIncidents();
    }, []);

    const getIncidents = async() => {
        try {
            const response = await api.get("/incidents");

            setIncidents(response.data);
        }catch(error){
            console.error(error);
            setError("Failed to load incidents.");
        }finally{
            setLoading(false);
        }
    };
    if (loading){
        return <p>Loading incidents...</p>;
    }
    if (error){
        return <p>{error}</p>
    }
    return (
        <div>
            <h1>Incidents</h1>
            <p>
                View reported safety incidents around campus.
            </p>
            {incidents.length === 0 ? (
                <p>No incidents reported.</p>
            ) : (
                <div>
                    {incidents.map((incident) => (
                        <div key={incident.id}>
                            <h2>
                                {incident.title}
                            </h2>
                            <p>
                                {incident.description}
                            </p>
                            <p>
                                Category: {incident.category}
                            </p>
                            <p>
                                Severity: {incident.severity}
                            </p>
                            <p>
                                Status: {incident.status}
                            </p>
                            <p>
                                Reported By : {incident.reportedBy.role}
                            </p>
                            {incident.latitude !== null && incident.longitude !== null && (
                                <p>
                                    Location: {incident.latitude},{" "} { incident.longitude}
                                </p>

                            )}
                            <hr/>
                    </div>
            ))}
        </div>
    )}
    </div>
    );
}