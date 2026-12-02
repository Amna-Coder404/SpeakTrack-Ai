import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import LineChart from '../LineChart';
import { colors } from '../../lib/theme';
import { dayLabel } from '../../lib/format';
import { s } from '../../styles/progress.style';

const DAY = 24 * 60 * 60 * 1000;
const SEG_W = 82;
const RANGES = [
    { label: '2 weeks', value: 14 },
    { label: 'Monthly', value: 30 },
];

// Segmented control with a sliding indicator.
function RangeToggle({ value, onChange }) {
    const index = RANGES.findIndex((r) => r.value === value);
    const x = useRef(new Animated.Value(index * SEG_W)).current;
    useEffect(() => {
        Animated.spring(x, { toValue: index * SEG_W, useNativeDriver: true, speed: 20, bounciness: 6 }).start();
    }, [index, x]);
    return (
        <View style={s.toggle}>
            <Animated.View style={[s.toggleIndicator, { width: SEG_W, transform: [{ translateX: x }] }]} />
            {RANGES.map((opt) => (
                <Pressable key={opt.value} onPress={() => onChange(opt.value)} style={[s.toggleBtn, { width: SEG_W }]} hitSlop={6}>
                    <Text style={[s.toggleText, value === opt.value && s.toggleTextOn]}>{opt.label}</Text>
                </Pressable>
            ))}
        </View>
    );
}

export default function ScoreChart({ o, days, onChangeDays, onScrubChange }) {
    const { width } = useWindowDimensions();
    const [active, setActive] = useState(null); // index of the touched point
    const [scrubbing, setScrubbing] = useState(false);
    const chartRef = useRef(null);
    const chartLeft = useRef(0);

    const chartWidth = width - 36; // body padding only, no card

    const since = Date.now() - days * DAY;
    const data = o.series.map((p) => ({
        x: Math.max(0, Math.min(1, (p.at - since) / (days * DAY))),
        y: p.score,
    }));
    const scores = o.series.map((p) => p.score);
    const lo = scores.length ? Math.max(0, Math.min(...scores) - 10) : 0;
    const hi = scores.length ? Math.min(100, Math.max(...scores) + 10) : 100;
    const labels = [0, 1, 2, 3, 4].map((i) => `Day ${Math.round(1 + (i * (days - 1)) / 4)}`);

    const setScrub = (val) => {
        setScrubbing(val);
        onScrubChange?.(val); // lets the screen pause scrolling
    };

    // Find the data point closest to the finger.
    const pick = (pageX) => {
        if (!data.length) return;
        const fx = Math.max(0, Math.min(1, (pageX - chartLeft.current) / chartWidth));
        let best = 0;
        data.forEach((p, i) => {
            if (Math.abs(p.x - fx) < Math.abs(data[best].x - fx)) best = i;
        });
        setActive(best);
    };

    const scrub = {
        onStartShouldSetResponder: () => data.length > 0,
        onMoveShouldSetResponder: () => data.length > 0,
        onResponderTerminationRequest: () => false,
        onResponderGrant: (e) => {
            setScrub(true);
            pick(e.nativeEvent.pageX);
        },
        onResponderMove: (e) => pick(e.nativeEvent.pageX),
        onResponderRelease: () => setScrub(false),
        onResponderTerminate: () => setScrub(false),
    };

    const changeRange = (v) => {
        setActive(null);
        onChangeDays(v);
    };

    const point = active !== null ? o.series[active] : null;

    return (
        <View style={s.section}>
            <View style={s.rowBetween}>
                <Text style={s.sectionTitle}>Score over time</Text>
                <RangeToggle value={days} onChange={changeRange} />
            </View>

            {data.length === 0 ? (
                <View style={s.emptyBox}>
                    <Ionicons name="stats-chart-outline" size={26} color={colors.muted} />
                    <Text style={s.empty}>No sessions in this period yet. Complete a session to see your line.</Text>
                </View>
            ) : (
                <View style={{ marginTop: 14 }}>
                    <View style={s.readout}>
                        {point ? (
                            <>
                                <Text style={s.readoutScore}>{point.score}</Text>
                                <Text style={s.readoutDate}>/100 · {dayLabel(point.at)}</Text>
                            </>
                        ) : (
                            <Text style={s.readoutHint}>Touch and drag the chart to see each session</Text>
                        )}
                    </View>

                    <View
                        ref={chartRef}
                        onLayout={() => chartRef.current?.measureInWindow((x) => (chartLeft.current = x))}
                        {...scrub}
                    >
                        <LineChart data={data} width={chartWidth} height={130} min={lo} max={hi} area grid hollowFirst />
                        {scrubbing && point && (
                            <View pointerEvents="none" style={[s.marker, { left: data[active].x * chartWidth - 1 }]} />
                        )}
                    </View>

                    <View style={s.labelsRow}>
                        {labels.map((l) => (
                            <Text key={l} style={s.axisLabel}>
                                {l}
                            </Text>
                        ))}
                    </View>
                </View>
            )}
        </View>
    );
}