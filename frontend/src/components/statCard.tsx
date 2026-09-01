import React from "react";
import {View, Text, StyleSheet} from "react-native";

type StatCardProps = {
    title: string;
    value: number;
    icon?: string;
}

export default function StatCard({
    title,
    value,
    icon,
}: StatCardProps){
    return (
        <View style={styles.card}>
            <Text style={styles.icon}>{icon}</Text>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    card: {
        width: "48%",
        padding: 20,
        borderRadius: 15,
    },
    icon: {
    fontSize: 25,
    marginBottom: 10,
  },

  value: {
    fontSize: 28,
    fontWeight: "bold",
  },

  title: {
    fontSize: 14,
    marginTop: 5,
  },
});

