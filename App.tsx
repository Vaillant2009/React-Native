import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AboutScreen from './about';
import CityScreen from './city';

type Screen = 'city' | 'about';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('city');

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {activeScreen === 'city' ? <CityScreen /> : <AboutScreen />}
        </View>
        <View style={styles.tabBar} accessibilityRole="tablist">
          <TabButton
            label="Моє місто"
            icon="⌂"
            active={activeScreen === 'city'}
            onPress={() => setActiveScreen('city')}
          />
          <TabButton
            label="Про мене"
            icon="☺"
            active={activeScreen === 'about'}
            onPress={() => setActiveScreen('about')}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

type TabButtonProps = {
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
};

function TabButton({ label, icon, active, onPress }: TabButtonProps) {
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
    >
      <Text style={[styles.tabIcon, active && styles.activeTabText]}>{icon}</Text>
      <Text style={[styles.tabLabel, active && styles.activeTabText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f4ee',
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: '#e8e7df',
    backgroundColor: '#fffefa',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    paddingVertical: 5,
    borderRadius: 14,
  },
  tabPressed: {
    opacity: 0.72,
  },
  tabIcon: {
    color: '#89918a',
    fontSize: 22,
    lineHeight: 25,
  },
  tabLabel: {
    color: '#89918a',
    fontSize: 12,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#1f624a',
  },
});
