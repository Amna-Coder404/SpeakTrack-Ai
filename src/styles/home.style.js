import { StyleSheet } from 'react-native';
import { colors } from '../lib/theme';

export default StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.cream },
    content: { paddingBottom: 120 },
    body: { paddingHorizontal: 20, paddingTop: 26 },

    rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    pressed: { opacity: 0.7 },
    loader: { marginVertical: 24 },
    empty: { color: colors.muted, fontSize: 13.5, lineHeight: 20, marginTop: 12 },

    // Header (the one colored block)
    header: {
        backgroundColor: colors.accent,
        paddingHorizontal: 20,
        paddingBottom: 26,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
    headerText: { flex: 1 },
    date: { color: '#fff', opacity: 0.9, fontSize: 12.5 },
    hello: { color: '#fff', fontSize: 23, fontWeight: '800', marginTop: 2 },
    headerSubtitle: { color: '#fff', opacity: 0.9, fontSize: 13, marginTop: 2 },

    avatar: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: '#fff' },
    avatarFallback: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: { color: colors.accent, fontSize: 18, fontWeight: '800' },

    topicRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 22 },
    topicBody: { flex: 1 },
    topicLabel: { color: '#fff', opacity: 0.9, fontSize: 12, fontWeight: '700' },
    topicTitle: { color: '#fff', fontSize: 19, fontWeight: '800', lineHeight: 25, marginTop: 3 },

    startBtn: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#fff',
        borderRadius: 14,
        paddingVertical: 14,
    },
    startText: { color: colors.accent, fontSize: 16, fontWeight: '800' },

    // Improvement
    sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
    improve: { marginTop: 10 },
    improveTop: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
    scoreRow: { flexDirection: 'row', alignItems: 'flex-end' },
    bigNumber: { color: colors.text, fontSize: 48, fontWeight: '800', letterSpacing: -1 },
    outOf: { color: colors.muted, fontSize: 14, fontWeight: '600', marginBottom: 10, marginLeft: 4 },

    gainPill: {
        backgroundColor: colors.greenSoft,
        borderRadius: 10,
        paddingVertical: 5,
        paddingHorizontal: 11,
        marginBottom: 10,
    },
    gainPillNeg: { backgroundColor: '#FBE9E5' },
    gainText: { color: colors.green, fontSize: 13, fontWeight: '800' },

    // Level bar
    levelTrack: {
        height: 14,
        borderRadius: 7,
        backgroundColor: colors.card,
        marginTop: 12,
        overflow: 'hidden',
    },
    levelFill: { height: 14, borderRadius: 7, backgroundColor: colors.accent },
    levelMark: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: '#fff' },
    thumbLane: { height: 0, marginHorizontal: 0 },
    thumbWrap: { position: 'absolute', top: -18, width: 0, alignItems: 'center' },
    thumb: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: '#fff',
        borderWidth: 3,
        borderColor: colors.accent,
    },
    levelLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
    levelLabel: { color: colors.muted, fontSize: 12 },
    levelLine: { color: colors.text, fontSize: 14, lineHeight: 21, marginTop: 12 },
    bold: { fontWeight: '800' },
    boldAccent: { fontWeight: '800', color: colors.accent },

    // Stats (flat)
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 26,
        paddingVertical: 16,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
    },
    stat: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
    statDivider: { width: StyleSheet.hairlineWidth, alignSelf: 'stretch', backgroundColor: colors.border, marginHorizontal: 12 },
    statIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    statValue: { color: colors.text, fontSize: 20, fontWeight: '800' },
    statLabel: { color: colors.muted, fontSize: 12, marginTop: 1 },

    // Recent sessions (flat rows)
    recentHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 28 },
    seeAll: { color: colors.accent, fontSize: 13, fontWeight: '700' },
    sessionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 14,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
    },
    sessionFirst: { marginTop: 8 },
    scoreCircle: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: colors.greenSoft,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scoreCircleDown: { backgroundColor: '#FBE9E5' },
    scoreText: { color: colors.green, fontSize: 17, fontWeight: '800' },
    sessionInfo: { flex: 1 },
    sessionTopic: { color: colors.text, fontSize: 15, fontWeight: '700' },
    sessionMeta: { color: colors.muted, fontSize: 12.5, marginTop: 2 },
    delta: { color: colors.green, fontSize: 14, fontWeight: '800' },
});