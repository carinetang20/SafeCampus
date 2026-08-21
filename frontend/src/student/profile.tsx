import { StyleSheet, Text, View, TouchableOpacity} from "react-native";

export default function Profile(){
    return (
        <View style={styles.container}>
            <View style={styles.avatar}>
                <Text style={styles.avatarText}>C</Text>
            </View>
     
        <Text style={styles.name}></Text>
        <Text style={styles.email}></Text>
        <View style={styles.card}>
            <Text style={styles.label}>Role</Text>
            <Text style={styles.value}>Student</Text>
        </View>
        <View style={styles.card}>
            <Text style={styles.label}>Reports Submitted</Text>
            <Text style={styles.value}></Text>
        </View>
        <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        alignItems: "center",
        backgroundColor: "#F5F7FA",
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#2F80ED",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 40,
        marginBottom: 15,
    },
    avatarText: {
        fontSize: 40,
        fontWeight: "bold",
        color: "#FFFFFF",
    },
    name: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 5,

    },
    email: {
        fontSize: 15,
        color: "#666",
        marginBottom: 30,
    },
    card: {
        width: "100%",
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 12,
        marginBottom: 12,
    },
    label: {
        fontSize: 13,
        color:"#888",
        marginBottom: 5,
    },
    value: {
        fontSize: 17,
        fontWeight: "600",
    },
    button: {
        width: "100%",
        padding: 15,
        borderRadius: 10,
        backgroundColor: "#2F80ED",
        alignItems: "center",
        marginTop: 15,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    logoutButton: {
        width: "100%",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    logoutText: {
        color: "#E74C3C",
        fontSize: 16,
        fontWeight: "bold",
    },
});