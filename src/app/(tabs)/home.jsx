import { useEffect, useRef } from 'react';
import { ActivityIndicator, Animated, Easing, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUser } from '@clerk/expo';
import { useQuery, useMutation } from 'convex/react';
import { Ionicons } from '@expo/vector-icons';

import { api } from '../../../convex/_generated/api';
import Orb from '../../components/Orb';
import NetworkGate from '../../components/NetworkGate';
import { colors } from '../../lib/theme';
import { greeting, longDate, minutesLabel, totalLabel, whenLabel } from '../../lib/format';
import { todaysTopic } from '../../lib/topics';
import { LEVELS, levelOf } from '../../lib/levels';
import styles from '../../styles/home.style';

/* ---------- small pieces ---------- */

// Level bar: fills up to the score, with marks where Good and Great start.
function LevelBar({ score }) {
    const v = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(v, {
            toValue: score,
            duration: 900,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();
    }, [score, v]);

    const width = v.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });
    const left = v.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });

    return (
        <View>
            <View style={styles.levelTrack}>
                <Animated.View style={[styles.levelFill, { width }]} />
                <View style={[styles.levelMark, { left: `${LEVELS[1].min}%` }]} />
                <View style={[styles.levelMark, { left: `${LEVELS[2].min}%` }]} />
            </View>

            {/* Round marker that sits at the score */}
            <View style={styles.thumbLane} pointerEvents="none">
                <Animated.View style={[styles.thumbWrap, { left }]}>
                    <View style={styles.thumb} />
                </Animated.View>
            </View>

            <View style={styles.levelLabels}>
                {LEVELS.map((l) => (
                    <Text key={l.name} style={styles.levelLabel}>
                        {l.name}
                    </Text>
                ))}
            </View>
        </View>
    );
}

function Stat({ icon, tint, bg, value, label }) {
    return (
        <View style={styles.stat}>
            <View style={[styles.statIcon, { backgroundColor: bg }]}>
                <Ionicons name={icon} size={20} color={tint} />
            </View>
            <View>
                <Text style={styles.statValue}>{value}</Text>
                <Text style={styles.statLabel}>{label}</Text>
            </View>
        </View>
    );
}

/* ---------- screen ---------- */

export default function Home() {
    const { user } = useUser();
    const insets = useSafeAreaInsets();

    const overview = useQuery(api.sessions.overview, { days: 14 });
    const recent = useQuery(api.sessions.listRecent, { limit: 3 });

    const ensureProgress = useMutation(api.sessions.ensureProgress);
    useEffect(() => {
        ensureProgress().catch(() => { });
    }, []);

    const topic = todaysTopic();
    const firstName = user?.firstName || user?.fullName?.split(' ')[0] || 'there';

    const startSpeaking = () => {
        router.push({ pathname: '/speaking', params: { topic } });
    };

    const hasSessions = (overview?.count ?? 0) > 0;
    const score = hasSessions ? overview.latest.score : 0;
    const level = levelOf(score);

    return (
        <NetworkGate>
            <ScrollView
                style={styles.screen}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Header + today's topic */}
                <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                    <View style={styles.headerTop}>
                        <View style={styles.headerText}>
                            <Text style={styles.date}>{longDate()}</Text>
                            <Text style={styles.hello}>
                                {greeting()}, {firstName}
                            </Text>
                            <Text style={styles.headerSubtitle}>Ready to improve your speaking?</Text>
                        </View>

                        {user?.imageUrl ? (
                            <Image source={{ uri: user.imageUrl }} style={styles.avatar} />
                        ) : (
                            <View style={styles.avatarFallback}>
                                <Text style={styles.avatarText}>{firstName.charAt(0).toUpperCase()}</Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.topicRow}>
                        <Orb size={96} glow={false} />
                        <View style={styles.topicBody}>
                            <Text style={styles.topicLabel}>Today's topic</Text>
                            <Text style={styles.topicTitle} numberOfLines={3}>
                                {topic}
                            </Text>
                        </View>
                    </View>

                    <Pressable
                        onPress={startSpeaking}
                        style={({ pressed }) => [styles.startBtn, pressed && styles.pressed]}
                    >
                        <Ionicons name="mic" size={20} color={colors.accent} />
                        <Text style={styles.startText}>Start speaking</Text>
                    </Pressable>
                </View>

                <View style={styles.body}>
                    {/* Improvement */}
                    <View style={styles.rowBetween}>
                        <Text style={styles.sectionTitle}>Your improvement</Text>
                    </View>

                    {overview === undefined || overview === null ? (
                        <ActivityIndicator color={colors.accent} style={styles.loader} />
                    ) : hasSessions ? (
                        <View style={styles.improve}>
                            <View style={styles.improveTop}>
                                <View style={styles.scoreRow}>
                                    <Text style={styles.bigNumber}>{score}</Text>
                                    <Text style={styles.outOf}>/100</Text>
                                </View>

                                {overview.count > 1 && (
                                    <View style={[styles.gainPill, overview.delta < 0 && styles.gainPillNeg]}>
                                        <Text style={[styles.gainText, overview.delta < 0 && { color: colors.error }]}>
                                            {overview.delta >= 0 ? '+' : ''}
                                            {overview.delta} since start
                                        </Text>
                                    </View>
                                )}
                            </View>

                            <LevelBar score={score} />

                            <Text style={styles.levelLine}>
                                {level.next ? (
                                    <>
                                        You're a <Text style={styles.bold}>{level.name}</Text> speaker.{' '}
                                        <Text style={styles.boldAccent}>{level.next.left} more points</Text> to reach{' '}
                                        {level.next.name}.
                                    </>
                                ) : (
                                    <>
                                        You're at the top level. <Text style={styles.bold}>Keep it up.</Text>
                                    </>
                                )}
                            </Text>
                        </View>
                    ) : (
                        <Text style={styles.empty}>
                            Finish your first session and your score will appear here.
                        </Text>
                    )}

                    {/* Stats */}
                    <View style={styles.statsRow}>
                        <Stat
                            icon="mic-outline"
                            tint={colors.accent}
                            bg="#FFF1DD"
                            value={overview?.count ?? 0}
                            label="Sessions"
                        />
                        <View style={styles.statDivider} />
                        <Stat
                            icon="time-outline"
                            tint="#1F6B3A"
                            bg="#E3F1E6"
                            value={totalLabel(overview?.totalSec ?? 0)}
                            label="Speaking time"
                        />
                    </View>

                    {/* Recent sessions */}
                    <View style={styles.recentHeader}>
                        <Text style={styles.sectionTitle}>Recent sessions</Text>
                        <Pressable onPress={() => router.push('/sessions')} hitSlop={10}>
                            <Text style={styles.seeAll}>See all</Text>
                        </Pressable>
                    </View>

                    {recent === undefined ? (
                        <ActivityIndicator color={colors.accent} style={styles.loader} />
                    ) : recent.length > 0 ? (
                        recent.map((item, i) => {
                            const down = item.delta !== null && item.delta < 0;
                            return (
                                <Pressable
                                    key={item._id}
                                    style={({ pressed }) => [
                                        styles.sessionRow,
                                        i === 0 && styles.sessionFirst,
                                        pressed && styles.pressed,
                                    ]}
                                    onPress={() => router.push(`/result/${item._id}`)}
                                >
                                    <View style={[styles.scoreCircle, down && styles.scoreCircleDown]}>
                                        <Text style={[styles.scoreText, down && { color: colors.error }]}>
                                            {item.score}
                                        </Text>
                                    </View>

                                    <View style={styles.sessionInfo}>
                                        <Text style={styles.sessionTopic} numberOfLines={1}>
                                            {item.topic}
                                        </Text>
                                        <Text style={styles.sessionMeta}>
                                            {whenLabel(item.startedAt)} · {minutesLabel(item.durationSec)}
                                        </Text>
                                    </View>

                                    {item.delta !== null && (
                                        <Text style={[styles.delta, down && { color: colors.error }]}>
                                            {item.delta >= 0 ? '+' : ''}
                                            {item.delta}
                                        </Text>
                                    )}
                                </Pressable>
                            );
                        })
                    ) : (
                        <Text style={styles.empty}>No sessions yet. Tap "Start speaking" to begin.</Text>
                    )}
                </View>
            </ScrollView>
        </NetworkGate>
    );
}