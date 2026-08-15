import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>WordWise</Text>
        <Text style={styles.tagline}>
          Understand the roots of how you feel. Forge the words to become who
          you're meant to be.
        </Text>
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0a14',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  title: {
    color: '#f5f3ff',
    fontSize: 40,
    fontWeight: '700',
    letterSpacing: 1,
  },
  tagline: {
    color: '#a5a0c0',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});
