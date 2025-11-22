import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  SafeAreaView, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { loadDestinations } from '../redux/slices/destinationsSlice';
import DestinationCard from '../components/DestinationCard';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.destinations);
  const { user } = useSelector(state => state.auth);
  const { theme } = useSelector(state => state.theme);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Historical', 'Nature', 'Beach', 'Religious', 'Wildlife', 'Adventure', 'Scenic'];

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadDestinations());
    }
  }, [status, dispatch]);

  useEffect(() => {
    let filtered = items;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    setFilteredDestinations(filtered);
  }, [items, searchQuery, selectedCategory]);

  const onRefresh = () => {
    dispatch(loadDestinations());
  };

  const renderHeader = () => (
    <View style={[styles.header, { backgroundColor: theme.colors.headerBackground }]}>
      <View style={styles.welcomeSection}>
        <Text style={[styles.welcomeText, { color: theme.colors.text }]}>Welcome back,</Text>
        <Text style={[styles.userName, { color: theme.colors.primary }]}>{user?.name || 'Explorer'}! </Text>
        <Text style={[styles.subtitle, { color: theme.colors.secondaryText }]}>Discover the beauty of Sri Lanka</Text>
      </View>

        <View style={[styles.searchContainer, { backgroundColor: theme.colors.inputBackground }]}>
        <Feather name="search" size={20} color={theme.colors.placeholder} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: theme.colors.text }]}
          placeholder="Search destinations..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={theme.colors.placeholder}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
            <Feather name="x" size={18} color={theme.colors.placeholder} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.categoriesContainer}>  
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryButton,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
                selectedCategory === item && { backgroundColor: theme.colors.primary }
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  { color: theme.colors.text },
                  selectedCategory === item && { color: '#fff' }
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          {selectedCategory === 'All' ? 'Popular Destinations' : `${selectedCategory} Places`}
        </Text>
        <Text style={[styles.sectionCount, { color: theme.colors.secondaryText }]}>{filteredDestinations.length} places</Text>
      </View>
    </View>
  );

  const renderDestination = ({ item }) => (
    <DestinationCard
      item={item}
      onPress={() => navigation.navigate('Details', { item })}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Feather name="map-pin" size={64} color={theme.colors.disabled} />
      <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No destinations found</Text>
      <Text style={[styles.emptyText, { color: theme.colors.secondaryText }]}>
        {searchQuery ? 'Try adjusting your search terms' : 'Check back later for new destinations'}
      </Text>
    </View>
  );

  const renderError = () => (
    <View style={styles.errorState}>
      <Feather name="wifi-off" size={64} color={theme.colors.error} />
      <Text style={[styles.errorTitle, { color: theme.colors.text }]}>Something went wrong</Text>
      <Text style={[styles.errorText, { color: theme.colors.secondaryText }]}>{error}</Text>
      <TouchableOpacity style={[styles.retryButton, { backgroundColor: theme.colors.primary }]} onPress={onRefresh}>
        <Text style={[styles.retryButtonText, { color: '#fff' }]}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );

  if (status === 'loading' && items.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={[styles.loadingText, { color: theme.colors.text }]}>Loading destinations...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (status === 'failed') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {renderError()}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderDestination}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={status === 'loading'}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={filteredDestinations.length === 0 ? styles.emptyContainer : null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16
  },
  welcomeSection: {
    marginBottom: 20
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4
  },
  subtitle: {
    fontSize: 14,
    color: '#999'
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  searchIcon: {
    marginRight: 12
  },
  searchInput: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: '#1A1A1A'
  },
  clearButton: {
    padding: 4
  },
  categoriesContainer: {
    marginBottom: 20
  },
  categoriesList: {
    paddingRight: 16
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFF',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E1E5E9'
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF'
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666'
  },
  categoryTextActive: {
    color: '#FFF'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A'
  },
  sectionCount: {
    fontSize: 14,
    color: '#666'
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666'
  },
  emptyContainer: {
    flexGrow: 1
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
    marginTop: 16,
    marginBottom: 8
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 20
  },
  errorState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FF6B6B',
    marginTop: 16,
    marginBottom: 8
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8
  },
  retryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600'
  }
});
