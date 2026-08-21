import { StyleSheet, Text, View, ScrollView, TouchableOpacity,} from "react-native";
import {router} from "expo-router";
export default function Incidents(){
    return (
        <View style= {styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Incidents</Text>
                <TouchableOpacity style={styles.reportButton} onPress={() => router.push("/report-hazard")}>
                    <Text style={styles.reportButtonText}>+ Report</Text>
                </TouchableOpacity>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.incidentTitle}></Text>
                        <View style={styles.highBadge}>
                            <Text style={styles.badgeText}>HIGH</Text>
                    </View>
                </View>
                <Text style={styles.description}>
                </Text>
                <Text style={styles.location}>
                </Text>
                <View style={styles.footer}>
                    <Text style={styles.date}></Text>
                    <View style={styles.pendingBadge}>
                        <Text style={styles.statusText}></Text>
                    </View>
                </View>
                </View>
            </ScrollView>
       </View>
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
        marginTop: 40,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
    },
    reportButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 10,
    },
    reportButtonText: {
        color: "white",
        fontWeight: "bold",
    },
    card: {
        backgroundColor: "white",
        padding: 18,
        borderRadius: 14,
        marginBottom: 15,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    incidentTitle: {
        fontSize: 18,
        fontWeight: "bold",
        flex: 1,
    },
    description: {
        fontSize: 14,
        color: "#666",
        marginBottom: 12,
    },
    location: {
        fontSize: 14,
        marginBottom: 15,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    date: {
        fontSize: 12,
        color: "#888",
    },
    highBadge: {
        backgroundColor: "#FF3B30",
        paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 6,
  },

  mediumBadge: {
    backgroundColor: "#FF9500",
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 6,
  },

  badgeText: {
    color: "white",
    fontSize: 11,
    fontWeight: "bold",
  },

  pendingBadge: {
    backgroundColor: "#FFF3CD",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  progressBadge: {
    backgroundColor: "#DCEBFF",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  resolvedBadge: {
    backgroundColor: "#D4EDDA",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    },
    statusText: {
    fontSize: 12,
    fontWeight: "bold",
  },


});
