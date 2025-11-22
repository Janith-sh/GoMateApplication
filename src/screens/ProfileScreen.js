import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { logoutUser } from '../redux/slices/authSlice';
import { toggleTheme } from '../redux/slices/themeSlice';

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const favourites = useSelector(state => state.favourites.items);
  const { isDarkMode, theme } = useSelector(state => state.theme);

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => dispatch(logoutUser())
        }
      ]
    );
  };

  const profileStats = [
    {
      icon: 'heart',
      label: 'Favourites',
      value: favourites.length.toString(),
      color: '#FF6B6B'
    },
    {
      icon: 'map-pin',
      label: 'Visited',
      value: '0',
      color: '#4CAF50'
    },
    {
      icon: 'camera',
      label: 'Photos',
      value: '0',
      color: '#FF9800'
    }
  ];

  const menuItems = [
    {
      icon: 'user',
      label: 'Edit Profile',
      onPress: () => Alert.alert('Coming Soon', 'This feature will be available soon!')
    },
    {
      icon: isDarkMode ? 'sun' : 'moon',
      label: 'Dark Mode',
      onPress: handleThemeToggle,
      showSwitch: true,
      switchValue: isDarkMode
    },
    {
      icon: 'bell',
      label: 'Notifications',
      onPress: () => Alert.alert('Coming Soon', 'This feature will be available soon!')
    },
    {
      icon: 'shield',
      label: 'Privacy & Security',
      onPress: () => Alert.alert('Coming Soon', 'This feature will be available soon!')
    },
    {
      icon: 'help-circle',
      label: 'Help & Support',
      onPress: () => Alert.alert('Help', 'Contact us at support@gomate.lk')
    },
    {
      icon: 'info',
      label: 'About',
      onPress: () => Alert.alert('About GoMate', 'GoMate v1.0\nExplore the beauty of Sri Lanka')
    }
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.header, { backgroundColor: theme.colors.card }]}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
          </View>
          <Text style={[styles.userName, { color: theme.colors.text }]}>{user?.name || 'User'}</Text>
          <Text style={[styles.userEmail, { color: theme.colors.secondaryText }]}>{user?.email || 'user@example.com'}</Text>
        </View>

        <View style={[styles.statsContainer, { backgroundColor: theme.colors.card }]}>
          {profileStats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: stat.color }]}>
                <Feather name={stat.icon} size={24} color="#fff" />
              </View>
              <Text style={[styles.statValue, { color: theme.colors.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.colors.secondaryText }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.menuContainer, { backgroundColor: theme.colors.card }]}>
          <Text style={[styles.menuTitle, { color: theme.colors.text }]}>Settings</Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.menuItem, { borderBottomColor: theme.colors.border }]} 
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <Feather name={item.icon} size={20} color={theme.colors.primary} />
                </View>
                <Text style={[styles.menuLabel, { color: theme.colors.text }]}>{item.label}</Text>
              </View>
              {item.showSwitch ? (
                <Switch
                  value={item.switchValue}
                  onValueChange={item.onPress}
                  trackColor={{ false: theme.colors.disabled, true: theme.colors.primary }}
                  thumbColor={item.switchValue ? '#fff' : '#f4f3f4'}
                />
              ) : (
                <Feather name="chevron-right" size={20} color={theme.colors.placeholder} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.logoutButton, { backgroundColor: theme.colors.card, borderColor: theme.colors.error }]} onPress={handleLogout}>
          <Feather name="log-out" size={20} color={theme.colors.error} />
          <Text style={[styles.logoutText, { color: theme.colors.error }]}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.colors.secondaryText }]}>GoMate v1.0</Text>
          <Text style={[styles.footerSubtext, { color: theme.colors.placeholder }]}>Made with ❤️ for Sri Lanka</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#FFF',
    marginBottom: 20
  },
  avatarContainer: {
    marginBottom: 16
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF'
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4
  },
  userEmail: {
    fontSize: 16,
    color: '#666'
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFF',
    paddingVertical: 20,
    marginBottom: 20,
    borderRadius: 16,
    marginHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  statItem: {
    alignItems: 'center',
    flex: 1
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500'
  },
  menuContainer: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 20,
    paddingVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F9FA'
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16
  },
  menuLabel: {
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500'
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FF6B6B'
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B6B',
    marginLeft: 8
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20
  },
  footerText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 4
  },
  footerSubtext: {
    fontSize: 12,
    color: '#CCC'
  }
});
