import { router, usePathname} from "expo-router";
import {StyleSheet, Text, TouchableOpacity, View, } from "react-native";

export default function Sidebar(){
    const pathname = usePathname();

    const menuItems = [
        {
            title: "Dashboard",
            icon: "",
            route: "/",
        },
        {
            title: "Safety Map",
            icon: "",
            route: "/map",
        },
        {
            title: "Incidents",
            icon: "",
            route: "/incidents",
        },
        {
            title: "Report Hazard",
            
        }
    ]
}