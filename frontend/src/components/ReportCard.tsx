import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";

type ReportCardProps = {
    title: string;
    location: string;
    severity: string;
    time: string;
    onPress?: () => void;
};

export default function ReportCard({
    title,
    location,
    severity,
    time,
    onPress,
}: ReportCardProps){
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.info}>{location}</Text>
            <Text style={styles.info}>{severity}</Text>
            <Text style={styles.time}>Reported {time}</Text>
        </TouchableOpacity>
    );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    marginBottom: 5,
  },

  time: {
    fontSize: 13,
    color: "#777",
    marginTop: 8,
  },
});
