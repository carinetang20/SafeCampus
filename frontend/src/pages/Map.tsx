import React from "react";
import {StyleSheet, View} from "react-native";
import MapView, {Marker} from "react-native-maps";

export default function MapScreen(){
    return (
        <View style={styles.container}>
            <MapView style={styles.map} initialRegion={{
                latitude: 3.0738, longitude: 101.5183, latitudeDelta: 0.01,longitudeDelta: 0.01,
            }}>
                <Marker coordinate={{latitude:3.0738, longitude: 101.5183,}} title="Hazard" description="Reported incident"/>
            </MapView>
        </View>
    );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});

