import { Camera, CameraView, useCameraPermissions} from "expo-camera";
import { useState } from "react";
import {Button, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

export default function ReportHazard(){
    const [permission,requestPermission] = useCameraPermissions();
    const [showCamera, setShowCamera] = useState(false);

    const [title,setTitle] = useState("");
    const [description, setDescription] = useState("");

    if (!permission){
        return null;
    }
    if (!permission.granted){
        return (
            <View style={styles.container}>
                <Text style={styles.title}>Camera Permission Required</Text>
                <Button title="Allow Camera" onPress={requestPermission}/>
            </View>
        );
    }
    if (showCamera) {
        return (
            <View style={styles.container}>
                <CameraView style={styles.camera}/>

                <TouchableOpacity style={styles.closeButton} onPress={()=>setShowCamera(false)}>
                    <Text style={styles.buttonText}>X</Text>
                </TouchableOpacity>
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Report Hazard</Text>

            <TextInput style={styles.input} placeholder="Hazard title" value={title} onChangeText={setTitle}/>
            <TextInput style={[styles.input, styles.description]} placeholder="Describe the hazard" value={description} onChangeText={setDescription} multiline/>

            <TouchableOpacity style={styles.submitButton}>
                <Text style={styles.buttonText}>
                    Submit
                </Text>
            </TouchableOpacity>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 25,
    },
    input:{
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
    },
    description: {
        height: 120,
        textAlignVertical: "top",
    },
    camera: {
        flex: 1,
    },
    cameraButton: {
        backgroundColor: "#333",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 15,
    },
    submitButton: {
        backgroundColor: "#007Aff",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    closeButton: {
        backgroundColor: "#333",
        padding: 15,
        alignItems: "center",
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
    },

});