import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { colors, fonts } from '../lib/theme';

const ICONS = {
    home: ['home', 'home-outline'],
    progress: ['stats-chart', 'stats-chart-outline'],
    profile: ['person', 'person-outline'],
};

const LABELS = { home: 'Home', progress: 'Progress', profile: 'Profile' };

export default function TabBar({ state, navigation }) {
    const insets = useSafeAreaInsets();

    return (
        <View pointerEvents="box-none" style={[styles.wrap, { bottom: Math.max(insets.bottom, 12) }]}>
            <View style={styles.bar}>
                {state.routes.map((route, index) => {
                    const icons = ICONS[route.name];
                    if (!icons) return null; // skip any route that isn't one of our 3 tabs

                    const focused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });
                        if (!focused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    return (
                        <Pressable
                            key={route.key}
                            onPress={onPress}
                            style={[styles.item, focused && styles.itemOn]}
                            accessibilityRole="button"
                            accessibilityState={{ selected: focused }}
                            accessibilityLabel={LABELS[route.name]}
                        >
                            <Ionicons
                                name={focused ? icons[0] : icons[1]}
                                size={22}
                                color={focused ? '#fff' : colors.muted}
                            />
                            {focused && <Text style={styles.label}>{LABELS[route.name]}</Text>}
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { position: 'absolute', left: 20, right: 20 },
    bar: {
        flexDirection: 'row',
        padding: 6,
        gap: 4,
        borderRadius: 34,
        backgroundColor: colors.tabBar,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.tabBorder,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
        elevation: 10,
    },
    item: {
        flex: 1,
        height: 52,
        borderRadius: 28,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    itemOn: { backgroundColor: colors.primary, flex: 1.6 },
    label: { color: '#fff', fontSize: 13, fontFamily: fonts.medium, fontWeight: '700' },
});