import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Colors, MaxContentWidth, Spacing } from '@/constants/theme';
import { HAWKINS_LEVELS } from '@shared/hawkins';

export default function HomeScreen() {
  const powerLevels = HAWKINS_LEVELS.filter((level) => level.power === 'power');

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" themeColor="amber" style={styles.brand}>
            WordWise
          </ThemedText>
          <ThemedText type="default" themeColor="textSecondary" style={styles.tagline}>
            Understand the roots of how you feel. Forge the words to become who you&rsquo;re meant to
            be.
          </ThemedText>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold" themeColor="amberSoft">
              Map of Consciousness
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {HAWKINS_LEVELS.length} calibrated levels — {powerLevels.length} of them above the line
              of courage, where power replaces force.
            </ThemedText>
            <Link href="/scale" asChild>
              <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
                <ThemedText type="smallBold" themeColor="background">
                  Browse the scale
                </ThemedText>
              </Pressable>
            </Link>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold" themeColor="amberSoft">
              Native shell
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              React Native + Expo Router are wired up and sharing the web app&rsquo;s domain logic
              through the <ThemedText type="code">@shared/*</ThemedText> alias. Check-in, analysis
              and lexicon screens still live on the web client.
            </ThemedText>
          </ThemedView>
        </ScrollView>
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
    paddingTop: Spacing.five,
    paddingBottom: BottomTabInset + Spacing.six,
    gap: Spacing.four,
  },
  brand: {
    textAlign: 'center',
  },
  tagline: {
    textAlign: 'center',
    fontStyle: 'italic',
  },
  card: {
    gap: Spacing.three,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.dark.border,
  },
  button: {
    alignSelf: 'flex-start',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.five,
    backgroundColor: Colors.dark.amber,
  },
  pressed: {
    opacity: 0.7,
  },
});
