import { StyleSheet } from 'react-native';
import { colors } from '../lib/theme';

export const s = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.cream },
    content: { paddingBottom: 120 },
    body: { paddingHorizontal: 18, paddingTop: 24 },

    rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },

    // Loading
    skeleton: { backgroundColor: colors.card, borderRadius: 10 },

    // Header (the one colored block)
    header: {
        backgroundColor: colors.accent,
        paddingHorizontal: 20,
        paddingBottom: 26,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    headerKicker: { color: '#fff', opacity: 0.9, fontSize: 14, fontWeight: '600' },
    headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 2 },
    heroRow: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 18 },

    ring: { width: 118, height: 118, alignItems: 'center', justifyContent: 'center' },
    ringCenter: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
    ringScore: { color: '#fff', fontSize: 36, fontWeight: '800', lineHeight: 40 },
    ringOutOf: { color: '#fff', opacity: 0.85, fontSize: 12 },

    levelPill: {
        alignSelf: 'flex-start',
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    levelText: { color: colors.accent, fontSize: 13, fontWeight: '800' },
    heroLine: { color: '#fff', fontSize: 13.5, lineHeight: 19, marginTop: 10 },
    heroSub: { color: '#fff', opacity: 0.9, fontSize: 12.5, marginTop: 4 },

    cta: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#fff',
        borderRadius: 14,
        paddingVertical: 14,
    },
    ctaText: { color: colors.accent, fontSize: 16, fontWeight: '800' },

    // Totals (flat, no cards)
    statsRow: { flexDirection: 'row' },
    stat: { flex: 1, alignItems: 'center' },
    statIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    statValue: { color: colors.text, fontSize: 22, fontWeight: '800' },
    statLabel: { color: colors.muted, fontSize: 12.5, marginTop: 2 },

    // Sections
    section: { marginTop: 32 },
    sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
    sectionHint: { color: colors.muted, fontSize: 13, marginTop: 3 },
    empty: { color: colors.muted, fontSize: 13.5, lineHeight: 20, textAlign: 'center' },
    emptyBox: { alignItems: 'center', gap: 8, paddingVertical: 22, paddingHorizontal: 10 },

    // Sliding segmented toggle
    toggle: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 10, padding: 3 },
    toggleIndicator: {
        position: 'absolute',
        top: 3,
        bottom: 3,
        left: 3,
        borderRadius: 8,
        backgroundColor: colors.accent,
    },
    toggleBtn: { paddingVertical: 7, alignItems: 'center' },
    toggleText: { color: colors.muted, fontSize: 12, fontWeight: '700' },
    toggleTextOn: { color: '#fff' },

    // Chart
    readout: { flexDirection: 'row', alignItems: 'baseline', minHeight: 30, marginBottom: 6 },
    readoutScore: { color: colors.text, fontSize: 22, fontWeight: '800' },
    readoutDate: { color: colors.muted, fontSize: 12.5, marginLeft: 4 },
    readoutHint: { color: colors.muted, fontSize: 12.5 },
    marker: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: colors.accent, opacity: 0.6 },
    labelsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
    axisLabel: { color: colors.muted, fontSize: 12 },

    // Mistakes (flat rows)
    mistakeRow: {
        paddingVertical: 16,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
    },
    mistakeFirst: { borderTopWidth: 0, marginTop: 4 },
    mistakeName: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '700' },
    mistakeNums: { color: colors.muted, fontSize: 12.5, marginTop: 6 },
    barTrack: { borderRadius: 6, backgroundColor: colors.card, marginTop: 10, overflow: 'hidden' },
    chip: { borderRadius: 10, paddingVertical: 4, paddingHorizontal: 9 },
    chipText: { fontSize: 12, fontWeight: '800' },

    // Expanded mistake details
    detail: { marginTop: 12, padding: 12, borderRadius: 12, backgroundColor: colors.card, gap: 10 },
    detailRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    detailLabel: { width: 70, color: colors.muted, fontSize: 12, fontWeight: '600' },
    detailValue: { width: 22, textAlign: 'right', color: colors.text, fontSize: 12.5, fontWeight: '800' },
    detailHint: { color: colors.muted, fontSize: 12, lineHeight: 17 },
});