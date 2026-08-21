import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    headerShown: false,
                }}
            />

            <Stack.Screen
                name="profile"
                options={{
                    title: "Profile",
                }}
            />

            <Stack.Screen
                name="map"
                options={{
                    title: "Safety Map",
                }}
            />

            <Stack.Screen
                name="incidents"
                options={{
                    title: "Incidents",
                }}
            />

            <Stack.Screen
                name="report-hazard"
                options={{
                    title: "Report Hazard",
                }}
            />
        </Stack>
    );
}