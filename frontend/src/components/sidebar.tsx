import React from "react";
import {View, Text, TouchableOpacity, StyleSheet} from "react-native";
import {useRouter} from "expo-router";

export default function Sidebar(){
    const router = useRouter();

    return (
        <View style={styles.sidebar}>
            <Text style={styles.logo}>SafeCampus</Text>

            <TouchableOpacity onPress={() => router.push("/")}>
                <Text style={styles.item}>Dashboard</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/map")}>
                <Text style={styles.item}>Map</Text>

            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/locations")}>
                <Text style={styles.item}>Incidents</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/profile")}>
                <Text style={styles.item}>Profile</Text>
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
  sidebar: {
    width: 250,
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
  },

  logo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  item: {
    fontSize: 17,
    paddingVertical: 15,
  },
});