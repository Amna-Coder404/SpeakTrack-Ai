import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';

import { colors } from '../lib/theme';
import { s } from '../styles/progress.style';

// Fade + slide up when it appears. Use `delay` to stagger.
export function FadeIn({ delay = 0, children }) {
    const v = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(v, {
            toValue: 1,
            duration: 450,
            delay,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
        }).start();
    }, [v, delay]);
    return (
        <Animated.View
            style={{
                opacity: v,
                transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
            }}
        >
            {children}
        </Animated.View>
    );
}

// Number that counts up from 0 to `value`.
export function CountUp({ value, style }) {
    const v = useRef(new Animated.Value(0)).current;
    const [n, setN] = useState(0);
    useEffect(() => {
        const id = v.addListener(({ value: x }) => setN(Math.round(x)));
        Animated.timing(v, {
            toValue: value,
            duration: 1000,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();
        return () => v.removeListener(id);
    }, [value, v]);
    return <Text style={style}>{n}</Text>;
}

// Pressable that shrinks slightly while pressed.
export function Tap({ onPress, style, children }) {
    const scale = useRef(new Animated.Value(1)).current;
    const to = (val) => Animated.spring(scale, { toValue: val, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
    return (
        <Pressable onPress={onPress} onPressIn={() => to(0.97)} onPressOut={() => to(1)}>
            <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
        </Pressable>
    );
}

// Bar that grows from 0 to `pct` (0-100).
export function GrowBar({ pct, color = colors.accent, height = 10 }) {
    const v = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(v, {
            toValue: pct,
            duration: 700,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();
    }, [pct, v]);
    return (
        <View style={[s.barTrack, { height }]}>
            <Animated.View
                style={{
                    height,
                    borderRadius: height / 2,
                    backgroundColor: color,
                    width: v.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }),
                }}
            />
        </View>
    );
}

// Pulsing placeholder block for loading.
export function Skeleton({ style }) {
    const v = useRef(new Animated.Value(0.4)).current;
    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(v, { toValue: 1, duration: 700, useNativeDriver: true }),
                Animated.timing(v, { toValue: 0.4, duration: 700, useNativeDriver: true }),
            ])
        );
        loop.start();
        return () => loop.stop();
    }, [v]);
    return <Animated.View style={[s.skeleton, style, { opacity: v }]} />;
}