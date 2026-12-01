import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import NetInfo from "@react-native-community/netinfo";
import { colors } from "../lib/theme";

export default function OfflineView() {
    return (
        <View style={styles.container}>
            <Svg width={140} height={140} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="11" fill="#1f2937" opacity={0.15} />
                <Path d="M2 8.8a15 15 0 0 1 20 0" stroke="#9ca3af" strokeWidth={1.6} strokeLinecap="round" />
                <Path d="M5 12.2a10.5 10.5 0 0 1 14 0" stroke="#9ca3af" strokeWidth={1.6} strokeLinecap="round" />
                <Path d="M8.5 15.6a5.5 5.5 0 0 1 7 0" stroke="#9ca3af" strokeWidth={1.6} strokeLinecap="round" />
                <Circle cx="12" cy="19" r="1.2" fill="#9ca3af" />
                <Path d="M3 3l18 18" stroke="#ef4444" strokeWidth={2} strokeLinecap="round" />
            </Svg>

            <Text style={styles.title}>You're offline</Text>
            <Text style={styles.sub}>
                Check your internet connection and try again.
            </Text>

            <TouchableOpacity style={styles.btn} onPress={() => NetInfo.refresh()}>
                <Text style={styles.btnText}>Retry</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: colors.background },
    title: { fontSize: 22, fontWeight: "700", marginTop: 16, color: "#fff" },
    sub: { fontSize: 14, textAlign: "center", marginTop: 8, color: "#9ca3af" },
    btn: { marginTop: 20, paddingHorizontal: 28, paddingVertical: 12, borderRadius: 12, backgroundColor: "#6366f1" },
    btnText: { color: "#fff", fontWeight: "600" },
});