import {router} from "expo-router";
import {StyleSheet,Text,TouchableOpacity,View,ScrollView,} from "react-native";
import {useEffect, useState} from "react";

type Hazard = {
    id: number;
    title: string;
    description: string;
    category: string;
    severity: string;
    status: string;
    latitude: number;
    longitude: number;
    reportedById: number;
    createdAt: string;
};
export default function index(){
    const [hazards,setHazards] = useState<Hazard[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHazards();
    }, []);
    const fetchHazards = async () => {
        try {
            const response = await fetch(
                "http://YOUR_IP_ADDRESS:3000/api/hazards"
            );
            if (!response.ok){
                throw new Error("Failed to fetch hazards");
            }
            const data = await response.json();

            setHazards(data);
        }catch(error){
            console.error("Error fetching hazards:",error);
        }finally {
            setLoading(false);
        }
    };
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Good morning</Text>
                    <Text style={styles.name}></Text>
                </View>
                <TouchableOpacity style={styles.profileButton} onPress={() => router.push("/profile")}>
                    <Text style={styles.profileText}></Text>
                </TouchableOpacity>
            </View>
            <View style={styles.safetyCard}>
                <Text style={styles.safetyTitle}>Campus Safety</Text>
                <Text style={styles.safetyStatus}>School is a safe place</Text>

                <Text style={styles.safetyDescription}>
                    No major hazards have been reported near you.
                </Text>
            </View>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
                <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/report-hazard")}>
                    <Text style={styles.icon}></Text>
                    <Text style={styles.actionTitle}>Report Hazard</Text>
                    <Text style={styles.actionDescription}>Report a safety issue</Text>
                </TouchableOpacity>
                <TouchableOpacity
                style={styles.actionCard} onPress={() => router.push("/map")}>
                    <Text style={styles.icon}>
                    </Text>
                    <Text style={styles.actionTitle}>Safety Map</Text>
                    <Text style={styles.actionDescription}>View nearby hazards</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.actionCard}
                    onPress={() => router.push("/incidents")}>
                        <Text style={styles.icon}></Text>
                        <Text style={styles.actionTitle}>Incidents</Text>
                        <Text style={styles.actionDescription}>View Reported incidents</Text>
                    </TouchableOpacity>
                <TouchableOpacity
                style={styles.actionCard}
                onPress={() => router.push("/profile")}>
                    <Text style={styles.icon}></Text>
                    <Text style={styles.actionTitle}>My Profile</Text>
                    <Text style={styles.actionDescription}>Manage your account</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>My reports</Text>
                <TouchableOpacity onPress={() => router.push("/incidents")}>
                    <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity>
            </View>
            {loading ? (<Text>Loading reports...</Text>) : hazards.length === 0 ? (<Text>No reports yet.</Text>) : (<>{hazards.slice(0,2).map((hazard) => (

            <View style={styles.reportCard} key={hazard.id}>
                <View>
                    <Text style={styles.reportTitle}>{hazard.title}</Text>
                    <Text style={styles.reportLocation}>{hazard.description}</Text>
                </View>
                <View
                style={hazard.status === "RESOLVED" ? styles.resolvedBadge : styles.pendingBadge}> 
                <Text style={hazard.status === "RESOLVED" ? styles.resolvedText : styles.pendingText}>{hazard.status}</Text>
                </View>
            </View>
            ))}
            </>
            )}
                 
                    <TouchableOpacity style={styles.emergencyButton}>
                        <Text style={styles.emergencyIcon}></Text>
                        <View>
                            <Text style={styles.emergencyTitle}></Text>
                            <Text style={styles.emergencyDescription}>Contact campus security</Text>
                        </View>
            </TouchableOpacity>
        </ScrollView>
                    
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
        padding: 20,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 35,
        marginBottom: 25,
    },
    greeting: {
        fontSize: 15,
        color: "#777",
    },
    name: {
        fontSize: 15,
        color: "#777",
    },
    profileButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#007AFF",
        justifyContent: "center",
        alignItems: "center",
    },
    profileText: {
        color: "white",
        fontSize: 20,
        fontWeight: "bold",
    },
    safetyCard: {
        backgroundColor: "#DFF6E5",
        padding: 20,
        borderRadius: 18,
        marginBottom: 25,
    },
    safetyTitle: {
        fontSize: 15,
        color: "#287A45",

    },
    safetyStatus: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#1F6B3A",
        marginTop: 5,

    },
    safetyDescription: {
        fontSize: 13,
        color: "#4B7658",
        marginTop: 7,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 15,
    },
    actionGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    actionCard: {
        width: "48%",
        backgroundColor: "white",
        padding: 17,
        borderRadius: 15,
        marginBottom: 15,
        elevation: 2,
    },
    icon: {
        fontSize: 28,
        marginBottom: 10,
    },
    actionTitle: {
        fontSize: 15,
        fontWeight: "bold",
    },
    actionDescription: {
        fontSize: 12,
        color: "#777",
        marginTop:5,
    },
    sectionHeader: {
        flexDirection : "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
    },
    viewAll: {
        color: "#007AFF",
        fontWeight: "600",
    },
    reportCard: {
        backgroundColor: "white",
        padding: 17,
        borderRadius: 14,
        marginBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    reportTitle: {
        fontSize: 15,
        fontWeight: "bold",
    },
    reportLocation: {
    fontSize: 12,
    color: "#777",
    marginTop: 5,
  },

  pendingBadge: {
    backgroundColor: "#FFF3CD",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  pendingText: {
    color: "#856404",
    fontSize: 11,
    fontWeight: "bold",
  },

  resolvedBadge: {
    backgroundColor: "#D4EDDA",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  resolvedText: {
    color: "#287A45",
    fontSize: 11,
    fontWeight: "bold",
  },
  emergencyButton: {
    backgroundColor: "#FFE5E3",
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
    marginBottom: 30,
    flexDirection: "row",
    alignItems: "center",
  },

  emergencyIcon: {
    fontSize: 28,
    marginRight: 15,
  },

  emergencyTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#C62828",
  },

  emergencyDescription: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

});