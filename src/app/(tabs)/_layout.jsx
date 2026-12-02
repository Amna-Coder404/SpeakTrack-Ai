import { Redirect, Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '@clerk/expo';

import TabBar from '../../components/TabBar';
import useSyncUser from '../../hooks/useSyncUser';

export default function TabsLayout() {
    const { isLoaded, isSignedIn } = useAuth();

    useSyncUser();

    if (!isLoaded) return null;

    if (!isSignedIn) {
        return <Redirect href="/welcome" />;
    }

    return (
        <>
            <StatusBar style="dark" />

            <Tabs
                tabBar={(props) => <TabBar {...props} />}
                screenOptions={{ headerShown: false }}
            >
                <Tabs.Screen name="home" options={{ title: 'Home' }} />
                <Tabs.Screen name="progress" options={{ title: 'Progress' }} />
                <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
            </Tabs>
        </>
    );
}