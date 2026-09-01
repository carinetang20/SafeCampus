import React from "react";
import {View, Text, FlatList, TouchableOpacity, StyleSheet,} from "react-native";

const locations = [
    {
        id: "1",
        name: "Library",
    },
    {
        id: "2",
        name:"Lecture Hall",
    },
    {
        id: "3",
        name:"Cafeteria",
    },
    {
        id: "4",
        name: "Main Entrance",

    },
    {
        id: "5",
        name: "Parking Area",
    },
];

export default function Locations(){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Campus Locations</Text>

            <FlatList data={locations} keyExtractor={(item) => item.id} renderItem={({item}) => (
                <TouchableOpacity style={styles.locationCard}>
                    <Text style={styles.locationName}>{item.name}</Text>
                </TouchableOpacity>
            )}
            />
        </View>
    );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  locationCard: {
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "#f2f2f2",
  },

  locationName: {
    fontSize: 18,
    fontWeight: "600",
  },
});