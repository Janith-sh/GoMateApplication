import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions,
  Share,
  Alert
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { toggleFavourite, saveFavourites } from '../redux/slices/favouritesSlice';

const { width } = Dimensions.get('window');

export default function DetailsScreen({ route, navigation }) {
  const { item } = route.params;
  const dispatch = useDispatch();
  const favourites = useSelector(state => state.favourites.items);
  const isFavourite = favourites.some(fav => fav.id === item.id);

  const handleToggleFavourite = () => {
    dispatch(toggleFavourite(item));
    const updatedFavourites = isFavourite 
      ? favourites.filter(fav => fav.id !== item.id)
      : [...favourites, item];
    dispatch(saveFavourites(updatedFavourites));
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out ${item.title} in Sri Lanka! ${item.description}`,
        title: item.title
      });
    } catch (error) {
      Alert.alert('Error', 'Unable to share at the moment');
    }
  };

  const formatPrice = (price) => {
    return price === 0 ? 'Free Entry' : `LKR ${price.toLocaleString()}`;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Historical: 'clock',
      Nature: 'tree',
      Beach: 'sun',
      Religious: 'heart',
      Wildlife: 'camera',
      Adventure: 'mountain',
      Scenic: 'eye'
    };
    return icons[category] || 'map-pin';
  };

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleShare} style={styles.headerButton}>
            <Feather name="share" size={20} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleToggleFavourite} style={styles.headerButton}>
            <Feather 
              name="heart" 
              size={20} 
              color={isFavourite ? '#FF6B6B' : '#007AFF'} 
              fill={isFavourite ? '#FF6B6B' : 'none'}
            />
          </TouchableOpacity>
        </View>
      ),
      headerTitle: '',
      headerTransparent: true,
      headerTintColor: '#FFF'
    });
  }, [navigation, isFavourite]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        <View style={styles.imageOverlay} />
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>{item.title}</Text>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={16} color="#FFD700" />
            <Text style={styles.rating}>{item.rating}</Text>
          </View>
        </View>

        <View style={styles.locationSection}>
          <Feather name="map-pin" size={16} color="#666" />
          <Text style={styles.location}>{item.location}</Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Feather name={getCategoryIcon(item.category)} size={20} color="#007AFF" />
            </View>
            <Text style={styles.infoLabel}>Category</Text>
            <Text style={styles.infoValue}>{item.category}</Text>
          </View>

          <View style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Feather name="dollar-sign" size={20} color="#007AFF" />
            </View>
            <Text style={styles.infoLabel}>Entry Fee</Text>
            <Text style={styles.infoValue}>{formatPrice(item.price)}</Text>
          </View>
        </View>

        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>About this place</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>

        <View style={styles.highlightsSection}>
          <Text style={styles.sectionTitle}>Highlights</Text>
          <View style={styles.highlightsList}>
            {getHighlights(item.category).map((highlight, index) => (
              <View key={index} style={styles.highlightItem}>
                <Feather name="check-circle" size={16} color="#4CAF50" />
                <Text style={styles.highlightText}>{highlight}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Tips for visiting</Text>
          <View style={styles.tipsList}>
            {getTips(item.category).map((tip, index) => (
              <View key={index} style={styles.tipItem}>
                <Feather name="info" size={16} color="#FF9800" />
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.planTripButton}>
          <Feather name="calendar" size={20} color="#FFF" />
          <Text style={styles.planTripText}>Plan Your Trip</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Helper functions for dynamic content
const getHighlights = (category) => {
  const highlights = {
    Historical: ['Ancient architecture', 'Rich cultural heritage', 'Guided tours available'],
    Nature: ['Scenic landscapes', 'Wildlife spotting', 'Photography opportunities'],
    Beach: ['Crystal clear waters', 'Water sports', 'Stunning sunsets'],
    Religious: ['Sacred atmosphere', 'Cultural significance', 'Peaceful environment'],
    Wildlife: ['Diverse fauna', 'Safari experience', 'Professional guides'],
    Adventure: ['Challenging trails', 'Breathtaking views', 'Adventure activities'],
    Scenic: ['Panoramic views', 'Perfect for photography', 'Natural beauty']
  };
  return highlights[category] || ['Amazing experience', 'Must visit location', 'Memorable moments'];
};

const getTips = (category) => {
  const tips = {
    Historical: ['Visit early morning to avoid crowds', 'Hire a local guide for better experience', 'Wear comfortable walking shoes'],
    Nature: ['Bring insect repellent', 'Best visited during dry season', 'Carry water and snacks'],
    Beach: ['Apply sunscreen regularly', 'Check weather conditions', 'Respect local marine life'],
    Religious: ['Dress modestly', 'Remove shoes before entering', 'Maintain silence and respect'],
    Wildlife: ['Book safari in advance', 'Bring binoculars and camera', 'Follow guide instructions'],
    Adventure: ['Check fitness requirements', 'Start early morning', 'Carry proper gear'],
    Scenic: ['Visit during golden hour', 'Check weather for clear views', 'Bring camera with extra batteries']
  };
  return tips[category] || ['Plan ahead', 'Check opening hours', 'Bring essentials'];
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF'
  },
  imageContainer: {
    position: 'relative',
    height: 300
  },
  image: {
    width: '100%',
    height: '100%'
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    background: 'linear-gradient(transparent, rgba(0,0,0,0.5))'
  },
  statusBadge: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16
  },
  statusText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600'
  },
  headerActions: {
    flexDirection: 'row',
    marginRight: 16
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8
  },
  content: {
    padding: 20
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
    marginRight: 12
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
    fontWeight: '500'
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    textAlign: 'center'
  },
  descriptionSection: {
    marginBottom: 32
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24
  },
  highlightsSection: {
    marginBottom: 32
  },
  highlightsList: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  highlightText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    flex: 1
  },
  tipsSection: {
    marginBottom: 32
  },
  tipsList: {
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    padding: 16
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8
  },
  tipText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
    flex: 1,
    lineHeight: 20
  },
  planTripButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 20
  },
  planTripText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8
  }
});
