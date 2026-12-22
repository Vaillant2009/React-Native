import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AboutScreen from '../about';

export default function AboutRoute() {
  return (
    <View style={styles.container}>
      <AboutScreen />
      <View style={styles.navigation}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" style={styles.link}>
            <Text style={styles.linkText}>←　Моє місто</Text>
          </Pressable>
        </Link>
        <Text style={styles.current}>Про мене</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#e8e7df',
    backgroundColor: '#fffefa',
  },
  current: { color: '#1f624a', fontSize: 13, fontWeight: '700' },
  link: { padding: 6 },
  linkText: { color: '#68756d', fontSize: 13, fontWeight: '700' },
});