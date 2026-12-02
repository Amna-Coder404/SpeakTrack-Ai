import { useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';

import { api } from '../../../convex/_generated/api';
import NetworkGate from '../../components/NetworkGate';
import { FadeIn, Skeleton } from '../../components/anim';
import ProgressHeader from '../../components/progress/ProgressHeader';
import ScoreChart from '../../components/progress/ScoreChart';
import MistakesSection from '../../components/progress/MistakesSection';
import { colors } from '../../lib/theme';
import { totalLabel } from '../../lib/format';
import { s } from '../../styles/progress.style';

const DAY = 24 * 60 * 60 * 1000;

function StatItem({ icon, value, label, tint, bg }) {
    return (
        <View style={s.stat}>
            <View style={[s.statIcon, { backgroundColor: bg }]}>
                <Ionicons name={icon} size={22} color={tint} />
            </View>
            <Text style={s.statValue}>{value}</Text>
            <Text style={s.statLabel}>{label}</Text>
        </View>
    );
}

function ProgressScreen() {
    const insets = useSafeAreaInsets();
    const [days, setDays] = useState(14);
    const [scrubbing, setScrubbing] = useState(false);

    const result = useQuery(api.sessions.overview, { days });

    // Keep the last loaded data so switching range doesn't flash the loader.
    const last = useRef(null);
    if (result) last.current = result;
    const o = result ?? last.current;

    if (!o) {
        return (
            <View style={s.screen}>
                <Skeleton
                    style={{
                        height: 300 + insets.top,
                        borderTopLeftRadius: 0,
                        borderTopRightRadius: 0,
                        borderBottomLeftRadius: 28,
                        borderBottomRightRadius: 28,
                    }}
                />
                <View style={s.body}>
                    <Skeleton style={{ height: 70 }} />
                    <Skeleton style={{ height: 160, marginTop: 24 }} />
                </View>
            </View>
        );
    }

    // Before the first week is over, "first week" and "this week" are the same data.
    const isNewUser = !o.first || Date.now() - o.first.at < 7 * DAY;

    return (
        <ScrollView
            style={s.screen}
            contentContainerStyle={s.content}
            showsVerticalScrollIndicator={false}
            scrollEnabled={!scrubbing}
        >
            <ProgressHeader o={o} top={insets.top} />

            <View style={s.body}>
                <FadeIn delay={160}>
                    <View style={s.statsRow}>
                        <StatItem icon="mic-outline" value={o.count} label="Sessions" tint={colors.accent} bg="#FFF1DD" />
                        <StatItem icon="time-outline" value={totalLabel(o.totalSec)} label="Speaking" tint="#1F6B3A" bg="#E3F1E6" />
                        <StatItem icon="book-outline" value={o.newWords} label="New words" tint="#185FA5" bg="#E6F1FB" />
                    </View>
                </FadeIn>

                <FadeIn delay={240}>
                    <ScoreChart o={o} days={days} onChangeDays={setDays} onScrubChange={setScrubbing} />
                </FadeIn>

                <FadeIn delay={320}>
                    <MistakesSection mistakes={o.mistakes} isNewUser={isNewUser} />
                </FadeIn>
            </View>
        </ScrollView>
    );
}

export default function Progress() {
    return (
        <NetworkGate>
            <ProgressScreen />
        </NetworkGate>
    );
}