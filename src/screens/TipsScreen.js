import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSelector } from 'react-redux';

const TipsScreen = () => {
  const { theme } = useSelector(state => state.theme);
  const tipsData = [
    {
      id: 1,
      title: 'What to Pack',
      icon: 'package',
      color: '#4CAF50',
      tips: [
        'Light, breathable clothing for tropical climate',
        'Comfortable walking shoes for temple visits',
        'Sandals for beach destinations',
        'Light rain jacket (especially May-September)',
        'Sunscreen (SPF 30+) and sunglasses',
        'Insect repellent for jungle areas',
        'Modest clothing for religious sites',
        'Power bank and universal adapter',
        'First aid kit with basic medications',
        'Reusable water bottle'
      ]
    },
    {
      id: 2,
      title: 'Best Time to Visit',
      icon: 'calendar',
      color: '#2196F3',
      tips: [
        'December to March: Peak tourist season, dry weather',
        'April to June: Hot season, fewer crowds',
        'July to September: Southwest monsoon, good for east coast',
        'October to November: Brief rainy season',
        'West/South Coast: Best December-March',
        'East Coast: Best April-September',
        'Hill Country: Year-round, cooler temperatures',
        'Wildlife viewing: February-June (dry season)',
        'Cultural festivals: April (New Year), July/August (Esala)',
        'Surfing: November-April (south), May-September (east)'
      ]
    },
    {
      id: 3,
      title: 'Safety Tips',
      icon: 'shield',
      color: '#FF9800',
      tips: [
        'Remove shoes when entering temples and homes',
        'Dress modestly at religious sites',
        'Avoid public displays of affection',
        'Don\'t turn your back to Buddha statues',
        'Use bottled or boiled water',
        'Be cautious with street food initially',
        'Keep copies of important documents',
        'Use registered tuk-tuks and taxis',
        'Avoid isolated areas after dark',
        'Respect local customs and traditions',
        'Be aware of monsoon season flooding',
        'Check current political situation before travel'
      ]
    },
    {
      id: 4,
      title: 'Budget Planning',
      icon: 'dollar-sign',
      color: '#9C27B0',
      tips: [
        'Budget accommodation: $10-25/night',
        'Mid-range hotels: $30-80/night',
        'Luxury resorts: $100+/night',
        'Local meals: $2-5 per meal',
        'Restaurant meals: $8-15 per meal',
        'Tuk-tuk rides: $1-3 for short distances',
        'Bus travel: $0.50-2 for long distances',
        'Train travel: $2-10 depending on class',
        'Temple entrance fees: $5-15',
        'National park fees: $15-25',
        'Daily budget: Backpacker $20-30, Mid-range $40-70',
        'Tip: Negotiate prices for souvenirs and transport'
      ]
    }
  ];

  const TipCard = ({ tip }) => (
    <View style={[styles.tipCard, { backgroundColor: theme.colors.cardBackground, borderLeftColor: tip.color }]}>
      <View style={styles.tipHeader}>
        <View style={[styles.iconContainer, { backgroundColor: tip.color }]}>
          <Feather name={tip.icon} size={24} color="#fff" />
        </View>
        <Text style={[styles.tipTitle, { color: theme.colors.text }]}>{tip.title}</Text>
      </View>
      <View style={styles.tipContent}>
        {tip.tips.map((tipItem, index) => (
          <View key={index} style={styles.tipItem}>
            <View style={[styles.bullet, { backgroundColor: tip.color }]} />
            <Text style={[styles.tipText, { color: theme.colors.secondaryText }]}>{tipItem}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.border }]}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Travel Tips & Guides</Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.secondaryText }]}>Essential information for your Sri Lankan adventure</Text>
      </View>
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {tipsData.map((tip) => (
          <TipCard key={tip.id} tip={tip} />
        ))}
        
        <View style={styles.footerInfo}>
          <View style={styles.emergencyCard}>
            <Feather name="phone" size={20} color="#f44336" />
            <Text style={styles.emergencyTitle}>Emergency Numbers</Text>
            <Text style={styles.emergencyText}>Police: 119 | Fire: 110 | Ambulance: 110</Text>
            <Text style={styles.emergencyText}>Tourist Hotline: 1912</Text>
          </View>
          
          <View style={styles.currencyCard}>
            <Feather name="credit-card" size={20} color="#4CAF50" />
            <Text style={styles.currencyTitle}>Currency Info</Text>
            <Text style={styles.currencyText}>Sri Lankan Rupee (LKR)</Text>
            <Text style={styles.currencyText}>ATMs widely available in cities</Text>
            <Text style={styles.currencyText}>Credit cards accepted in hotels/restaurants</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  scrollContent: {
    padding: 20,
  },
  tipCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 20,
    padding: 20,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  tipTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  tipContent: {
    marginTop: 10,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: 12,
  },
  tipText: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
    flex: 1,
  },
  footerInfo: {
    marginTop: 20,
  },
  emergencyCard: {
    backgroundColor: '#ffebee',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#f44336',
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d32f2f',
    marginTop: 8,
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    color: '#c62828',
    marginBottom: 4,
  },
  currencyCard: {
    backgroundColor: '#e8f5e8',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  currencyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginTop: 8,
    marginBottom: 8,
  },
  currencyText: {
    fontSize: 14,
    color: '#388e3c',
    marginBottom: 4,
  },
});

export default TipsScreen;