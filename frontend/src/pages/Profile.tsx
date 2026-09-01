import React from "react";
import {View, Text,StyleSheet,TouchableOpacity,} from "react-native";

export default function Profile(){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>MY profile</Text>

            <View style={styles.avatar}>
                <Text style={styles.avatarText}></Text>
            </View>
            <Text style={styles.name}></Text>
            <Text style={styles.email}></Text>

            {/* Account info */}
            <View style={styles.card}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>Carine</Text>

                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}></Text>

                <Text style={styles.label}>Role</Text>
                <Text style={styles.value}></Text>
            </View>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Edit Profile</Text>
            </TouchableOpacity>

        </View>
    );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },

  avatarText: {
    fontSize: 40,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 12,
  },

  email: {
    textAlign: "center",
    color: "#777",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginTop: 30,
  },

  label: {
    fontSize: 13,
    color: "#777",
    marginTop: 10,
  },

  value: {
    fontSize: 16,
    marginTop: 4,
  },

  button: {
    backgroundColor: "#222",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
