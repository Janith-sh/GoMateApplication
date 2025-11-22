import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavourite, saveFavourites } from '../redux/slices/favouritesSlice';

export default function DestinationCard({ item, onPress, showFavoriteButton = true }) {
  const dispatch = useDispatch();
  const favourites = useSelector(state => state.favourites.items);
  const { theme } = useSelector(state => state.theme);
  const isFavourite = favourites.some(fav => fav.id === item.id);

  const handleToggleFavourite = () => {
    dispatch(toggleFavourite(item));
    // Save to AsyncStorage
    const updatedFavourites = isFavourite 
      ? favourites.filter(fav => fav.id !== item.id)
      : [...favourites, item];
    dispatch(saveFavourites(updatedFavourites));
  };

  const formatPrice = (price) => {
    return price === 0 ? 'Free' : `LKR ${price.toLocaleString()}`;
  };

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.colors.cardBackground }]} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: item.image }} 
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
        {showFavoriteButton && (
          <TouchableOpacity 
            style={styles.favoriteButton} 
            onPress={handleToggleFavourite}
            activeOpacity={0.7}
          >
            <Feather 
              name="heart" 
              size={20} 
              color={isFavourite ? '#FF6B6B' : '#FFF'} 
              fill={isFavourite ? '#FF6B6B' : 'none'}
            />
          </TouchableOpacity>
        )}
      </View>
      
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: theme.colors.text }]} numberOfLines={1}>{item.title}</Text>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={14} color="#FFD700" />
            <Text style={[styles.rating, { color: theme.colors.text }]}>{item.rating}</Text>
          </View>
        </View>
        
        <View style={styles.locationRow}>
          <Feather name="map-pin" size={12} color={theme.colors.secondaryText} />
          <Text style={[styles.location, { color: theme.colors.secondaryText }]}>{item.location}</Text>
        </View>
        
        <Text style={[styles.description, { color: theme.colors.secondaryText }]} numberOfLines={2}>
          {item.description}
        </Text>
        
        <View style={styles.bottomRow}>
          <Text style={[styles.price, { color: theme.colors.primary }]}>{formatPrice(item.price)}</Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    overflow: 'hidden'
  },
  imageContainer: {
    position: 'relative'
  },
  image: {
    width: '100%',
    height: 200,
  },
  statusBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12
  },
  statusText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600'
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  content: {
    padding: 16
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
    marginRight: 8
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    marginLeft: 2
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  location: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    fontWeight: '500'
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF'
  },
  categoryBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#1976D2'
  }
});
