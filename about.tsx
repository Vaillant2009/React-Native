import { ScrollView, StyleSheet, Text, View } from 'react-native';

const interests = [
  '💻  Програмування',
  '🎸  Гра на гітарі',
  '🚲  Велоспорт',
  '📚  Фантастика',
  '🧠  Нові технології',
  '🎵  Музика',
];

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.eyebrow}>ЗНАЙОМСТВО</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarIcon}>✿</Text>
        </View>
        <Text style={styles.greeting}>Привіт! Я —</Text>
        <Text style={styles.name}>Олександр</Text>
        <View style={styles.classBadge}>
          <Text style={styles.classBadgeText}>УЧЕНЬ 9-Б КЛАСУ</Text>
        </View>
        <View style={styles.profileDecoration} />
      </View>

      <View style={styles.introBlock}>
        <Text style={styles.sectionTitle}>Кілька слів про мене</Text>
        <Text style={styles.introText}>
          Мене звати Олександр, я навчаюся у 9-Б класі та живу у Львові. У вільний час програмую, вчуся грати на гітарі й катаюся на велосипеді. Ще люблю читати фантастику — цікаві історії надихають вигадувати власні ідеї.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Мені подобається</Text>
      <View style={styles.interests}>
        {interests.map((interest) => (
          <View key={interest} style={styles.interestChip}>
            <Text style={styles.interestText}>{interest}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.interestHint}>Заняття, які допомагають мені відпочити й дізнаватися нове.</Text>

      <View style={styles.quoteCard}>
        <Text style={styles.quoteMark}>“</Text>
        <Text style={styles.quoteText}>Великі ідеї починаються з цікавості та першого рядка коду.</Text>
        <Text style={styles.quoteAttribution}>МОЄ ПРАВИЛО</Text>
      </View>

      <Text style={styles.footer}>Дякую, що завітав(-ла) ✦</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 24,
  },
  eyebrow: {
    marginBottom: 16,
    color: '#68756d',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  profileCard: {
    minHeight: 238,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    borderRadius: 24,
    backgroundColor: '#225a43',
  },
  avatar: {
    width: 74,
    height: 74,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#ffffff40',
    borderRadius: 40,
    backgroundColor: '#e3ad69',
  },
  avatarIcon: {
    color: '#225a43',
    fontSize: 38,
  },
  greeting: {
    marginTop: 12,
    color: '#d8e6d9',
    fontSize: 14,
  },
  name: {
    marginTop: 2,
    color: '#fffdf5',
    fontSize: 29,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  classBadge: {
    marginTop: 10,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#ffffff20',
  },
  classBadgeText: {
    color: '#deebd8',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  profileDecoration: {
    position: 'absolute',
    top: -54,
    right: -42,
    width: 150,
    height: 150,
    borderWidth: 1,
    borderColor: '#ffffff24',
    borderRadius: 80,
  },
  introBlock: {
    marginTop: 24,
    marginBottom: 21,
  },
  sectionTitle: {
    color: '#25362d',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  introText: {
    marginTop: 8,
    color: '#6f766e',
    fontSize: 13,
    lineHeight: 21,
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 12,
  },
  interestChip: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#e8e8dc',
    borderRadius: 18,
    backgroundColor: '#fffefa',
  },
  interestText: {
    color: '#435047',
    fontSize: 12,
    fontWeight: '600',
  },
  interestHint: {
    marginTop: 8,
    color: '#858a81',
    fontSize: 11,
  },
  quoteCard: {
    marginTop: 23,
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#ecefe5',
  },
  quoteMark: {
    height: 31,
    color: '#c87e4e',
    fontSize: 46,
    fontWeight: '800',
    lineHeight: 48,
  },
  quoteText: {
    marginTop: 3,
    color: '#37453b',
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },
  quoteAttribution: {
    marginTop: 12,
    color: '#778176',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  footer: {
    marginTop: 19,
    color: '#8a8e83',
    fontSize: 11,
    textAlign: 'center',
  },
});