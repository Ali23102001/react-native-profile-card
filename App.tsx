import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ProfileCard } from './src/components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Team Profiles</Text>
        <View style={styles.list}>
          <ProfileCard
            name="Ahmed Hassan"
            role="Mobile Developer"
            bio="Building cross-platform mobile apps with React Native and TypeScript."
          />
          <ProfileCard
            name="Sara Ali"
            role="UI/UX Designer"
            bio="Designing clean, accessible interfaces for mobile and web."
          />
          <ProfileCard
            name="Omar Khaled"
            role="Backend Engineer"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 24,
    alignSelf: 'flex-start',
  },
  list: {
    width: '100%',
    alignItems: 'center',
    gap: 16,
  },
});
