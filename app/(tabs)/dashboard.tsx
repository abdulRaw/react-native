import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Mock data for pie chart
const pieData = [
  { name: 'Sales', value: 35, color: '#0a7ea4' },
  { name: 'Marketing', value: 25, color: '#34d399' },
  { name: 'Development', value: 20, color: '#f59e0b' },
  { name: 'Support', value: 20, color: '#ef4444' },
];

// Mock data for bar chart
const barData = [
  { month: 'Jan', revenue: 4000, cost: 2400 },
  { month: 'Feb', revenue: 3500, cost: 1800 },
  { month: 'Mar', revenue: 4500, cost: 2200 },
  { month: 'Apr', revenue: 5200, cost: 2800 },
  { month: 'May', revenue: 4800, cost: 2600 },
  { month: 'Jun', revenue: 5800, cost: 3100 },
];

// Mock data for heatmap
const heatmapData = [
  { day: 'Mon', hours: [2, 3, 5, 4, 6, 3, 2, 1, 4, 5, 3, 2] },
  { day: 'Tue', hours: [4, 5, 3, 2, 5, 6, 4, 3, 5, 4, 6, 2] },
  { day: 'Wed', hours: [3, 2, 4, 5, 3, 2, 5, 6, 2, 3, 4, 5] },
  { day: 'Thu', hours: [5, 4, 6, 3, 2, 4, 3, 5, 4, 6, 3, 2] },
  { day: 'Fri', hours: [6, 5, 4, 6, 5, 4, 6, 5, 6, 4, 5, 6] },
];

// Pie Chart Component
function PieChart({ data }: { data: typeof pieData }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <View style={styles.chartContainer}>
      <ThemedText type="subtitle" style={styles.chartTitle}>
        Budget Distribution
      </ThemedText>
      <View style={styles.pieChartWrapper}>
        <View style={styles.pieChart}>
          {data.map((item, index) => {
            const percentage = (item.value / total) * 360;
            return (
              <View
                key={index}
                style={[
                  styles.pieSegment,
                  {
                    backgroundColor: item.color,
                    width: `${(item.value / total) * 100}%`,
                  },
                ]}
              />
            );
          })}
        </View>
        <View style={styles.pieLegend}>
          {data.map((item, index) => (
            <View key={index} style={styles.legendItem}>
              <View
                style={[
                  styles.legendColor,
                  { backgroundColor: item.color },
                ]}
              />
              <ThemedText style={styles.legendText}>
                {item.name} ({item.value}%)
              </ThemedText>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

// Bar Chart Component
function BarChart({ data }: { data: typeof barData }) {
  const maxValue = Math.max(...data.flatMap((d) => [d.revenue, d.cost]));

  return (
    <View style={styles.chartContainer}>
      <ThemedText type="subtitle" style={styles.chartTitle}>
        Revenue vs Cost
      </ThemedText>
      <View style={styles.barChartWrapper}>
        {data.map((item, index) => (
          <View key={index} style={styles.barGroup}>
            <View style={styles.barsContainer}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(item.revenue / maxValue) * 100}%`,
                    backgroundColor: '#0a7ea4',
                  },
                ]}
              />
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(item.cost / maxValue) * 100}%`,
                    backgroundColor: '#ef4444',
                  },
                ]}
              />
            </View>
            <ThemedText style={styles.barLabel}>{item.month}</ThemedText>
          </View>
        ))}
      </View>
      <View style={styles.barLegend}>
        <View style={styles.barLegendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#0a7ea4' }]} />
          <ThemedText style={styles.legendText}>Revenue</ThemedText>
        </View>
        <View style={styles.barLegendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#ef4444' }]} />
          <ThemedText style={styles.legendText}>Cost</ThemedText>
        </View>
      </View>
    </View>
  );
}

// Heatmap Component
function Heatmap({ data }: { data: typeof heatmapData }) {
  const maxValue = Math.max(...data.flatMap((d) => d.hours));
  const minValue = Math.min(...data.flatMap((d) => d.hours));

  const getHeatColor = (value: number) => {
    const ratio = (value - minValue) / (maxValue - minValue);
    if (ratio < 0.25) return '#d1fae5';
    if (ratio < 0.5) return '#6ee7b7';
    if (ratio < 0.75) return '#10b981';
    return '#047857';
  };

  return (
    <View style={styles.chartContainer}>
      <ThemedText type="subtitle" style={styles.chartTitle}>
        Weekly Activity Heatmap
      </ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.heatmapWrapper}>
          {/* Hours header */}
          <View style={styles.hoursHeader}>
            <View style={{ width: 40 }} />
            {Array.from({ length: 12 }, (_, i) => (
              <View key={i} style={styles.hourCell}>
                <ThemedText style={styles.hourLabel}>{i}h</ThemedText>
              </View>
            ))}
          </View>

          {/* Heatmap rows */}
          {data.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.heatmapRow}>
              <View style={styles.dayLabel}>
                <ThemedText style={styles.dayLabelText}>{row.day}</ThemedText>
              </View>
              {row.hours.map((value, colIndex) => (
                <View
                  key={colIndex}
                  style={[
                    styles.heatCell,
                    { backgroundColor: getHeatColor(value) },
                  ]}
                >
                  <ThemedText style={styles.heatCellValue}>{value}</ThemedText>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={styles.heatLegend}>
        <ThemedText style={styles.heatLegendLabel}>Activity Level:</ThemedText>
        {[
          { color: '#d1fae5', label: 'Low' },
          { color: '#6ee7b7', label: 'Med' },
          { color: '#10b981', label: 'High' },
          { color: '#047857', label: 'Peak' },
        ].map((item, i) => (
          <View key={i} style={styles.heatLegendItem}>
            <View
              style={[styles.legendColor, { backgroundColor: item.color }]}
            />
            <ThemedText style={styles.heatLegendText}>{item.label}</ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function DashboardScreen() {
  const theme = useColorScheme() ?? 'light';
  const isWeb = Platform.OS === 'web';

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={isWeb ? styles.webScrollContent : styles.scrollContent}
      >
        <View style={isWeb ? styles.webHeader : styles.header}>
          <ThemedText type="title" style={styles.title}>
            Dashboard
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Analytics & Metrics Overview
          </ThemedText>
        </View>

        {/* Summary Cards - Responsive Grid */}
        <View style={isWeb ? styles.webCardsGrid : styles.cardsGrid}>
          <View style={isWeb ? styles.webCard : styles.card}>
            <ThemedText style={styles.cardValue}>$24,500</ThemedText>
            <ThemedText style={styles.cardLabel}>Total Revenue</ThemedText>
          </View>
          <View style={isWeb ? styles.webCard : styles.card}>
            <ThemedText style={styles.cardValue}>156</ThemedText>
            <ThemedText style={styles.cardLabel}>Active Users</ThemedText>
          </View>
          <View style={isWeb ? styles.webCard : styles.card}>
            <ThemedText style={styles.cardValue}>98.2%</ThemedText>
            <ThemedText style={styles.cardLabel}>Uptime</ThemedText>
          </View>
          <View style={isWeb ? styles.webCard : styles.card}>
            <ThemedText style={styles.cardValue}>23</ThemedText>
            <ThemedText style={styles.cardLabel}>Issues</ThemedText>
          </View>
        </View>

        {/* Charts Grid */}
        <View style={isWeb ? styles.chartsGrid : styles.chartsColumn}>
          <View style={isWeb ? styles.chartGridItem : null}>
            <PieChart data={pieData} />
          </View>
          <View style={isWeb ? styles.chartGridItem : null}>
            <BarChart data={barData} />
          </View>
        </View>

        {/* Full Width Heatmap */}
        <View style={styles.fullWidthChart}>
          <Heatmap data={heatmapData} />
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  webScrollContent: {
    paddingHorizontal: 32,
    paddingVertical: 24,
    paddingBottom: 48,
    maxWidth: 1400,
    alignSelf: 'center',
    width: '100%',
  },
  header: {
    marginBottom: 24,
  },
  webHeader: {
    marginBottom: 32,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(10, 126, 164, 0.1)',
  },
  title: {
    marginBottom: 4,
    fontFamily: Fonts?.sans as string | undefined,
    fontSize: 32,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.6,
    fontFamily: Fonts?.sans as string | undefined,
  },

  // Summary Cards
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  webCardsGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    minWidth: '48%',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(10, 126, 164, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(10, 126, 164, 0.15)',
  },
  webCard: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(10, 126, 164, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(10, 126, 164, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },

  // Charts Grid Layout
  chartsColumn: {
    flexDirection: 'column',
    gap: 24,
    marginBottom: 24,
  },
  chartsGrid: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  chartGridItem: {
    flex: 1,
    minWidth: 0,
  },
  fullWidthChart: {
    marginBottom: 24,
  },

  // Chart Container
  chartContainer: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(10, 126, 164, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(10, 126, 164, 0.1)',
  },
  chartTitle: {
    marginBottom: 16,
    fontFamily: Fonts?.sans as string | undefined,
    fontSize: 16,
  },

  // Pie Chart
  pieChartWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pieChart: {
    flexDirection: 'row',
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: 'hidden',
  },
  pieSegment: {
    height: '100%',
  },
  pieLegend: {
    flex: 1,
    marginLeft: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
  },

  // Bar Chart
  barChartWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 160,
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  barGroup: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  barsContainer: {
    flexDirection: 'row',
    height: 120,
    gap: 4,
    alignItems: 'flex-end',
  },
  bar: {
    flex: 1,
    borderRadius: 4,
    minWidth: 8,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  barLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  barLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Heatmap
  heatmapWrapper: {
    padding: 8,
  },
  hoursHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  hourCell: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hourLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  heatmapRow: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'center',
  },
  dayLabel: {
    width: 40,
    height: 32,
    justifyContent: 'center',
    paddingRight: 8,
  },
  dayLabelText: {
    fontSize: 11,
    fontWeight: '600',
  },
  heatCell: {
    width: 32,
    height: 32,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  heatCellValue: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.7,
  },
  heatLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  heatLegendLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  heatLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heatLegendText: {
    fontSize: 10,
  },
});
