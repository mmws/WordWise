import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import { HAWKINS_LEVELS, type HawkinsLevel } from '@shared/hawkins';

// Highest calibration first, matching how the scale reads on the web client.
const LEVELS = [...HAWKINS_LEVELS].reverse();

function LevelRow({ level }: { level: HawkinsLevel }) {
  return (
    <ThemedView
      type="backgroundElement"
      style={[styles.row, { borderLeftColor: level.color, backgroundColor: level.bgColor }]}>
      <View style={styles.rowHeader}>
        <ThemedText type="smallBold" style={{ color: level.color }}>
          {level.name}
        </ThemedText>
        <ThemedText type="code" themeColor="textMuted">
          {level.level}
        </ThemedText>
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        {level.emotion} · {level.power === 'power' ? 'Power' : 'Force'}
      </ThemedText>
      <ThemedText type="small" themeColor="textMuted">
        {level.description}
      </ThemedText>
    </ThemedView>
  );
}

export default function ScaleScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <FlatList
          data={LEVELS}
          keyExtractor={(level) => String(level.level)}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.header}>
              <ThemedText type="subtitle" themeColor="amber">
                The Scale
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Hawkins&rsquo; Map of Consciousness. Courage (200) is the line where force gives way
                to power.
              </ThemedText>
            </View>
          }
          renderItem={({ item }) => <LevelRow level={item} />}
        />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  content: {
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.six,
    gap: Spacing.two,
  },
  header: {
    paddingTop: Spacing.four,
    paddingBottom: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderLeftWidth: 3,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.dark.border,
    gap: Spacing.half,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
