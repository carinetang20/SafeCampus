import {StyleSheet, View, Text} from "react-native";
import MapView, {Marker} from "react-native-maps";

export default function MapScreen(){
    return (
        <View style={styles.container}>
            <MapView style={styles.map} initialRegion={{
                latitude: 3.0738,
                longitude: 101.5183,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }}
            >
                <View style={styles.legend}>
                    <Text style={styles.legendTitle}>Hazards</Text>
                    <Text>High Severity</Text>
                    <Text>Medium Severity</Text>
                    <Text>Low Severity</Text>
                </View>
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
    legend: {
        position: "absolute",
        bottom: 30,
        left: 20,
        backgroundColor: "white",
        padding: 15,
        borderRadius: 12,
        elevation: 5,
    },
    legendTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },
});