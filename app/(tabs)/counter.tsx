import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function CounterScreen() {
    const [count, setCount] = useState<number>(0);
    const theme = useColorScheme() ?? 'light';
    // gradient palette — pick any gradient pairs you like
    const palette: Array<[string, string]> = [
        ['#A1CEDC', '#1D3D47'], // teal-ish
        ['#e0f2fe', '#bae6fd'], // light blue
        ['#d1fae5', '#34d399'], // green
        ['#fff7ed', '#fb923c'], // orange
        ['#fff1f2', '#fb7185'], // pink/red
        ['#f3e8ff', '#a78bfa'], // purple
    ];

    const initialIndex = Math.abs(count) % palette.length;
    const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
    const [currentColors, setCurrentColors] = useState<[string, string]>(palette[initialIndex]);
    const [prevColors, setPrevColors] = useState<[string, string]>(palette[initialIndex]);
    const fade = useRef(new Animated.Value(1)).current;

    return (
        <ThemedView style={styles.container}>

            {/* Gradient background layers — absolutely positioned behind the content */}
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
                <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }) }]}>
                    <LinearGradient colors={currentColors} style={StyleSheet.absoluteFill} />
                </Animated.View>
                <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }) }]}>
                    <LinearGradient colors={prevColors} style={StyleSheet.absoluteFill} />
                </Animated.View>
            </View>
            <ThemedText type="title" style={styles.title}>
                Counter
            </ThemedText>

            <ThemedText style={styles.value} accessibilityLiveRegion="polite">
                {count}
            </ThemedText>
            <ThemedView style={styles.controls}>
                <TouchableOpacity
                    accessibilityLabel="Decrement"
                    activeOpacity={0.8}
                    onPress={() => {
                        const newCount = count - 1;
                        setCount(newCount);
                        // update gradient
                        const newIndex = Math.abs(newCount) % palette.length;
                        if (newIndex !== currentIndex) {
                            setPrevColors(currentColors);
                            setCurrentColors(palette[newIndex]);
                            setCurrentIndex(newIndex);
                            fade.setValue(0);
                            Animated.timing(fade, { toValue: 1, duration: 900, useNativeDriver: true }).start();
                        }
                    }}
                    style={[styles.btn, styles.decrement, { borderColor: theme === 'light' ? 'rgba(239,68,68,0.12)' : 'rgba(239,68,68,0.12)' }]}
                >
                    <ThemedText style={styles.btnText}>−</ThemedText>
                </TouchableOpacity>

                <TouchableOpacity
                    accessibilityLabel="Increment"
                    activeOpacity={0.8}
                    onPress={() => {
                        const newCount = count + 1;
                        setCount(newCount);
                        const newIndex = Math.abs(newCount) % palette.length;
                        if (newIndex !== currentIndex) {
                            setPrevColors(currentColors);
                            setCurrentColors(palette[newIndex]);
                            setCurrentIndex(newIndex);
                            fade.setValue(0);
                            Animated.timing(fade, { toValue: 1, duration: 900, useNativeDriver: true }).start();
                        }
                    }}
                    style={[styles.btn, styles.increment, { borderColor: Colors[theme].tint }]}
                >
                    <ThemedText style={[styles.btnText, { color: Colors[theme].tint }]}>+</ThemedText>
                </TouchableOpacity>
            </ThemedView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,


    },
    title: {
        marginBottom: 8,
        // ensure consistent font across platforms
        fontFamily: Fonts?.sans as string | undefined,
        // increase line height slightly on iOS to avoid vertical overlap with the value
        lineHeight: Platform.OS === 'ios' ? 40 : 36,
    },
    value: {
        marginTop: Platform.OS === 'ios' ? 12 : 0,
        fontSize: 48,
        fontWeight: '700',
        marginBottom: 20,
        textAlign: 'center',
        lineHeight: Platform.OS === 'ios' ? 55 : 36,
        // match app typography
        fontFamily: Fonts?.sans as string | undefined,
    },
    controls: {
        flexDirection: 'row',
        gap: 12,
    },
    btn: {
        minWidth: 64,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        backgroundColor: 'transparent',
    },
    btnText: {
        fontSize: 20,
        fontWeight: '700',
        // use platform font token for consistency
        fontFamily: Fonts?.sans as string | undefined,
    },
    increment: {
        // subtle background to indicate primary
        backgroundColor: 'rgba(10,126,164,0.06)',
    },
    decrement: {
        backgroundColor: 'rgba(239,68,68,0.04)',
    },
});
