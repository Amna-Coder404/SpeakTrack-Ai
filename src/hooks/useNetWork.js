import { useNetInfo } from "@react-native-community/netinfo";

export default function useNetwork() {
    const { isConnected, isInternetReachable } = useNetInfo();

    // both are null on first render, so only treat an explicit false as offline
    const isOffline = isConnected === false || isInternetReachable === false;

    return { isOffline };
}