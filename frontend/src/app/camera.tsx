import {CameraView, useCameraPermissions} from "expo-camera";
import {Button, StyleSheet, View} from "react-native";

export default function CameraScreen(){
    const [permission,requestPermission] = useCameraPermissions();

    if (!permission){
        return null;
    }
    if (!permission){
        return null;
    }
    if (!permission.granted){
        return(
            <View style={styles.container}>
                <Button
                title="Allow Camera"
                onPress = {requestPermission}/>

            </View>
        );
    }
    return <CameraView style={styles.camera}/>;
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    camera:{
        flex: 1,
    },
});