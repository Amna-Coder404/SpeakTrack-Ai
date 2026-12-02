import { useState } from 'react';
import { LayoutAnimation, Platform, Text, UIManager, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { GrowBar, Tap } from '../anim';
import { colors } from '../../lib/theme';
import { s } from '../../styles/progress.style';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Plain-words status for one mistake. Compares the first week with this week.
const trendOf = (m, isNewUser) => {
    if (isNewUser) return { text: 'New', color: colors.accent, bg: colors.cream, bar: colors.accent };
    const diff = m.recent - m.first;
    if (diff < 0) return { text: 'Getting better', color: colors.green, bg: colors.greenSoft, bar: colors.green };
    if (diff === 1) return { text: 'A bit more', color: '#8A4B0B', bg: '#FFF1DD', bar: '#E0A030' };
    if (diff > 1) return { text: 'Getting worse', color: colors.error, bg: '#FBE9E5', bar: colors.error };
    return { text: 'No change', color: colors.muted, bg: colors.card, bar: colors.muted };
};

function MistakeRow({ m, rank, first, max, isNewUser, open, onToggle }) {
    const trend = trendOf(m, isNewUser);

    return (
        <Tap onPress={onToggle} style={[s.mistakeRow, first && s.mistakeFirst]}>
            <View style={s.rowBetween}>
                <Text style={s.mistakeName} numberOfLines={1}>
                    {rank}. {m.category}
                </Text>
                <View style={[s.chip, { backgroundColor: trend.bg }]}>
                    <Text style={[s.chipText, { color: trend.color }]}>{trend.text}</Text>
                </View>
                <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.muted} />
            </View>

            <GrowBar pct={(m.recent / max) * 100} color={trend.bar} />

            <Text style={s.mistakeNums}>
                {isNewUser ? `${m.recent} found so far` : `${m.recent} this week, ${m.first} in your first week`}
            </Text>

            {open && (
                <View style={s.detail}>
                    <View style={s.detailRow}>
                        <Text style={s.detailLabel}>First week</Text>
                        <View style={{ flex: 1 }}>
                            <GrowBar pct={(m.first / max) * 100} color={colors.muted} height={6} />
                        </View>
                        <Text style={s.detailValue}>{m.first}</Text>
                    </View>
                    <View style={s.detailRow}>
                        <Text style={s.detailLabel}>This week</Text>
                        <View style={{ flex: 1 }}>
                            <GrowBar pct={(m.recent / max) * 100} color={trend.bar} height={6} />
                        </View>
                        <Text style={s.detailValue}>{m.recent}</Text>
                    </View>
                    <Text style={s.detailHint}>
                        {isNewUser
                            ? 'Keep practicing. Your trend will show after the first week.'
                            : m.recent < m.first
                                ? 'Nice work, you are making this mistake less often.'
                                : m.recent > m.first
                                    ? 'Focus on this one in your next session.'
                                    : 'No change yet. Try slowing down on this one.'}
                    </Text>
                </View>
            )}
        </Tap>
    );
}

export default function MistakesSection({ mistakes, isNewUser }) {
    const [openKey, setOpenKey] = useState(null);

    const max = Math.max(1, ...mistakes.map((m) => Math.max(m.recent, m.first || 0)));

    const toggle = (key) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setOpenKey((k) => (k === key ? null : key));
    };

    return (
        <View style={s.section}>
            <Text style={s.sectionTitle}>What to practice</Text>
            <Text style={s.sectionHint}>
                {isNewUser
                    ? 'Mistakes found in your sessions. Trends appear after your first week.'
                    : 'Your most common mistakes. Tap one for details.'}
            </Text>

            {mistakes.length === 0 ? (
                <View style={s.emptyBox}>
                    <Ionicons name="checkmark-circle-outline" size={26} color={colors.muted} />
                    <Text style={s.empty}>Mistakes the AI finds in your sessions will be counted here.</Text>
                </View>
            ) : (
                mistakes.map((m, i) => (
                    <MistakeRow
                        key={m.category}
                        m={m}
                        rank={i + 1}
                        first={i === 0}
                        max={max}
                        isNewUser={isNewUser}
                        open={openKey === m.category}
                        onToggle={() => toggle(m.category)}
                    />
                ))
            )}
        </View>
    );
}