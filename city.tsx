import { ScrollView, StyleSheet, Text, View } from 'react-native';

const cityDetails = [
  { icon: '📍', label: 'Де знаходиться', value: 'Захід України, Львівська область' },
  { icon: '💚', label: 'Моє улюблене місце', value: 'Стрийський парк — для прогулянок і відпочинку' },
  { icon: '🏛️', label: 'Історичний центр', value: 'Площа Ринок і старовинні вулички' },
  { icon: '🎭', label: 'Архітектурна окраса', value: 'Львівський національний театр опери та балету' },
  { icon: '☕', label: 'Міський настрій', value: 'Затишні кав’ярні та аромат свіжої кави' },
  { icon: '🌳', label: 'Зелений куточок', value: 'Високий замок і краєвид на місто' },
];

export default function CityScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.topline}>
        <Text style={styles.eyebrow}>ТРОХИ ПРО МІСЦЕ, ЯКЕ ЛЮБЛЮ</Text>
        <Text style={styles.toplineIcon}>✳</Text>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>МОЯ ІСТОРІЯ</Text>
        </View>
        <Text style={styles.heroTitle}>{'Моє\nмісто'}</Text>
        <Text style={styles.heroDescription}>
          Місце, де кожна вулиця знайома, а найкращі спогади — зовсім поруч.
        </Text>
        <View style={styles.heroStamp}>
          <Text style={styles.heroStampIcon}>⌖</Text>
        </View>
        <View style={styles.heroDecoration} />
      </View>

      <View style={styles.cityNameCard}>
        <Text style={styles.cardEyebrow}>Я ЖИВУ В</Text>
        <Text style={styles.cityName}>Львів</Text>
        <Text style={styles.cityHint}>Моє місто у Львівській області</Text>
      </View>

      <Text style={styles.sectionTitle}>Що робить його особливим?</Text>
      <Text style={styles.sectionDescription}>
        Львів поєднує історичну архітектуру, зелені парки та жвавий культурний ритм. Тут можна гуляти старим містом, відпочивати у Стрийському парку й щоразу відкривати знайомі вулиці по-новому.
      </Text>

      <View style={styles.detailsList}>
        {cityDetails.map((detail) => (
          <View key={detail.label} style={styles.detailCard}>
            <View style={styles.detailIconWrap}>
              <Text style={styles.detailIcon}>{detail.icon}</Text>
            </View>
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>{detail.label}</Text>
              <Text style={styles.detailValue}>{detail.value}</Text>
            </View>
            <Text style={styles.detailArrow}>↗</Text>
          </View>
        ))}
      </View>

      <Text style={styles.footer}>З любов’ю до свого міста ✦</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 24,
  },
  topline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  eyebrow: {
    color: '#68756d',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  toplineIcon: {
    color: '#dc8b55',
    fontSize: 23,
  },
  hero: {
    minHeight: 235,
    overflow: 'hidden',
    justifyContent: 'center',
    padding: 22,
    borderRadius: 24,
    backgroundColor: '#225a43',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#ffffff20',
  },
  heroBadgeText: {
    color: '#deebd8',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  heroTitle: {
    marginTop: 13,
    color: '#fffdf5',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1.5,
    lineHeight: 46,
  },
  heroDescription: {
    maxWidth: '83%',
    marginTop: 9,
    color: '#d8e6d9',
    fontSize: 13,
    lineHeight: 20,
  },
  heroStamp: {
    position: 'absolute',
    right: 20,
    bottom: 22,
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 26,
    backgroundColor: '#e3ad69',
  },
  heroStampIcon: {
    color: '#225a43',
    fontSize: 31,
    lineHeight: 36,
  },
  heroDecoration: {
    position: 'absolute',
    top: -55,
    right: -48,
    width: 155,
    height: 155,
    borderWidth: 1,
    borderColor: '#ffffff24',
    borderRadius: 80,
  },
  cityNameCard: {
    marginTop: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: '#ece9de',
    borderRadius: 19,
    backgroundColor: '#fffefa',
  },
  cardEyebrow: {
    color: '#788078',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  cityName: {
    marginTop: 6,
    color: '#26372e',
    fontSize: 23,
    fontWeight: '800',
  },
  cityHint: {
    marginTop: 3,
    color: '#858a81',
    fontSize: 12,
  },
  sectionTitle: {
    marginTop: 23,
    color: '#25362d',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sectionDescription: {
    marginTop: 7,
    color: '#6f766e',
    fontSize: 13,
    lineHeight: 20,
  },
  detailsList: {
    gap: 10,
    marginTop: 15,
  },
  detailCard: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ece9de',
    borderRadius: 17,
    backgroundColor: '#fffefa',
  },
  detailIconWrap: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#f1f2e8',
  },
  detailIcon: {
    fontSize: 19,
  },
  detailText: {
    flex: 1,
    marginLeft: 12,
  },
  detailLabel: {
    color: '#354138',
    fontSize: 13,
    fontWeight: '700',
  },
  detailValue: {
    marginTop: 3,
    color: '#858a81',
    fontSize: 11,
  },
  detailArrow: {
    marginHorizontal: 4,
    color: '#718276',
    fontSize: 17,
  },
  footer: {
    marginTop: 18,
    color: '#8a8e83',
    fontSize: 11,
    textAlign: 'center',
  },
});