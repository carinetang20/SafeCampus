import { router } from "expo-router";
import { Button, ScrollView,View,Text } from "react-native";
import {useState, useEffect} from "react";
type Hazard = {
    id: string;
    title: string;
    description: string;
    severity: string;
};
export default function Incidents(){
    const [hazards, setHazards] = useState<Hazard[]>([]);
    useEffect(() => {
        getHazards();
    }, []);
    const getHazards = async () => {
        try {
        const response = await fetch (
            "http://YOUR_IP_ADDRESS:3000/api/hazards"
            );
            const data = await response.json();
            setHazards(data);
        }catch(error){
            console.error("Error fetching hazzards:",error);
        }
    };
    return (
        <ScrollView>
            {hazards.map((hazard) => (
                <View key={hazard.id}>
                    <Text>{hazard.title}</Text>
                    <Text>{hazard.description}</Text>
                    <Text>{hazard.severity}</Text>
                </View>
            ))}
        </ScrollView>
    );
}
            <Button title="Open Camera" onPress={() => router.push("/camera")}/>