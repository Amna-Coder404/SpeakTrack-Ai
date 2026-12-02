import { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';

import { CountUp, FadeIn, Tap } from '../anim';
import { colors } from '../../lib/theme';
import { levelOf } from '../../lib/levels';
import { s } from '../../styles/progress.style';

const RING_R = 50;
const RING_C = 2 * Math.PI * RING_R;
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Big circle that fills up to the score.
function ScoreRing({ score }) {
    const v = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(v, {
            toValue: score,
            duration: 1000,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();
    }, [score, v]);

    const offset = v.interpolate({ inputRange: [0, 100], outputRange: [RING_C, 0] });

    return (
        <View style={s.ring}>
            <Svg width={118} height={118} viewBox="0 0 120 120">
                <Circle cx={60} cy={60} r={RING_R} stroke="rgba(255,255,255,0.28)" strokeWidth={10} fill="none" />
                <AnimatedCircle
                    cx={60}
                    cy={60}
                    r={RING_R}
                    stroke="#fff"
                    strokeWidth={10}
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={`${RING_C} ${RING_C}`}
                    strokeDashoffset={offset}
                    rotation="-90"
                    origin="60, 60"
                />
            </Svg>
            <View style={s.ringCenter}>
                <CountUp value={score} style={s.ringScore} />
                <Text style={s.ringOutOf}>out of 100</Text>
            </View>
        </View>
    );
}

export default function ProgressHeader({ o, top }) {
    const router = useRouter();

    const score = o.latest ? o.latest.score : 0;
    const level = levelOf(score);
    const positive = o.delta >= 0;

    const headline = !o.latest
        ? 'Start your first session'
        : o.count < 2
            ? 'Great start, keep going'
            : o.delta > 0
                ? "You're improving, keep going"
                : o.delta < 0
                    ? 'Your score dipped. Try again today'
                    : 'Keep practicing to move up';

    const subline = !o.latest
        ? 'Speak for a few minutes to get your score.'
        : level.next
            ? `${level.next.left} points to reach ${level.next.name}`
            : "You've reached the top level";

    return (
        <View style={[s.header, { paddingTop: top + 16 }]}>
            <FadeIn>
                <Text style={s.headerKicker}>Your progress</Text>
                <Text style={s.headerTitle}>{headline}</Text>
            </FadeIn>

            <FadeIn delay={80}>
                <View style={s.heroRow}>
                    <ScoreRing score={score} />
                    <View style={{ flex: 1 }}>
                        <View style={s.levelPill}>
                            <Text style={s.levelText}>Level: {level.name}</Text>
                        </View>
                        {o.count > 1 && (
                            <Text style={s.heroLine}>
                                {positive ? '+' : ''}
                                {o.delta} points since you started at {o.first.score}
                            </Text>
                        )}
                        <Text style={s.heroSub}>{subline}</Text>
                    </View>
                </View>

                {/* Change '/home' if your session starts on another screen */}
                <Tap onPress={() => router.navigate('/home')} style={s.cta}>
                    <Ionicons name="mic" size={20} color={colors.accent} />
                    <Text style={s.ctaText}>Start a session</Text>
                </Tap>
            </FadeIn>
        </View>
    );
}