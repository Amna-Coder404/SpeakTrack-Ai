import useNetwork from "../hooks/useNetWork";
import OfflineView from "../components/offlineView";

export default function NetworkGate({ children }) {
    const { isOffline } = useNetwork();
    return isOffline ? <OfflineView /> : children;
}