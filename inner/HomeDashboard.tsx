import React, {useContext} from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  StatusBar,
  SafeAreaView,
  Platform
} from 'react-native';
import { MaterialIcons, FontAwesome, Ionicons } from '@expo/vector-icons';
import Profile from './Profile';
import MainContext from './MainContext';
const HomeDashboard = ({ navigation }) => {
  const {showProfile, setShowProfile }=useContext(MainContext);
  // Sample data
  const weatherData = {
    temperature: 24,
    condition: 'Sunny',
    humidity: 65,
    rainfall: 0
  };

  const farmStats = {
    totalArea: 12.5,
    cropsPlanted: 3,
    tasksPending: 2,
    alerts: 1
  };

  const recentActivities = [
    { id: 1, type: 'Irrigation', time: '2 hours ago', icon: 'water' },
    { id: 2, type: 'Fertilization', time: 'Yesterday', icon: 'science' },
    { id: 3, type: 'Harvest', time: '3 days ago', icon: 'grass' }
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView style={{backgroundColor: '#2E7D32'}}>
        <StatusBar backgroundColor="#2E7D32" barStyle="light-content" />
      </SafeAreaView>

      {/* Green Header Section */}
      <View style={styles.headerContainer}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning, Farmer!</Text>
            <Text style={styles.subGreeting}>Here's your farm overview</Text>
          </View>
          <TouchableOpacity onPress={() => setShowProfile(true)}>
            <Image  
            source={require('../assets/users/farmer-avatar.png')} 
            style={styles.avatar}
          />
          </TouchableOpacity>
          
        </View>

        {/* Quick Actions Row */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('AreaMeasurement')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <MaterialIcons name="straighten" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Measure</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('LiveTracking')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <Ionicons name="location" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Track</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Tasks')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <MaterialIcons name="list-alt" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Tasks</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Crops')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <MaterialIcons name="spa" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Crops</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Supplier')}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
              <MaterialIcons name="shopping-cart" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Shop</Text>
          </TouchableOpacity>
        </View>

        {/* Weather Card - inside green background */}
        <View style={[styles.weatherCardContainer, { marginTop: 24 }]}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitleWhite}>Weather Today</Text>
            <FontAwesome name="cloud" size={20} color="white" />
          </View>
          <View style={styles.weatherContent}>
            <View style={styles.weatherMain}>
              <Text style={styles.temperatureWhite}>{weatherData.temperature}°C</Text>
              <Text style={styles.conditionWhite}>{weatherData.condition}</Text>
            </View>
            <View style={styles.weatherDetails}>
              <View style={styles.weatherStat}>
                <Ionicons name="water-outline" size={16} color="white" />
                <Text style={styles.weatherStatTextWhite}>{weatherData.humidity}%</Text>
              </View>
              <View style={styles.weatherStat}>
                <MaterialIcons name="umbrella" size={16} color="white" />
                <Text style={styles.weatherStatTextWhite}>{weatherData.rainfall}mm</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Overlapping Farm Stats Card */}
      <View style={styles.overlapCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Farm Stats</Text>
          <MaterialIcons name="dashboard" size={20} color="#66BB6A" />
        </View>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{farmStats.totalArea} ha</Text>
            <Text style={styles.statLabel}>Total Area</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{farmStats.cropsPlanted}</Text>
            <Text style={styles.statLabel}>Crops</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{farmStats.tasksPending}</Text>
            <Text style={styles.statLabel}>Tasks</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{farmStats.alerts}</Text>
            <Text style={styles.statLabel}>Alerts</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.contentContainer}>
        {/* Recent Activities */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Recent Activities</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Activities')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.activitiesList}>
            {recentActivities.map(activity => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityIconContainer}>
                  <MaterialIcons name={activity.icon} size={20} color="#5D4037" />
                </View>
                <View style={styles.activityText}>
                  <Text style={styles.activityType}>{activity.type}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
                <MaterialIcons name="chevron-right" size={20} color="#BDBDBD" />
              </View>
            ))}
          </View>
        </View>

        {/* Tips & Recommendations */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Today's Tip</Text>
            <MaterialIcons name="lightbulb-outline" size={20} color="#FFA000" />
          </View>
          <Text style={styles.tipText}>
            "The soil moisture is optimal for planting maize this week. Consider preparing your fields."
          </Text>
        </View>
      </ScrollView>
      <Profile />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F5F5F5' 
  },
  headerContainer: {
    backgroundColor: '#2E7D32',
    paddingTop: Platform.select({
      ios: 16,
      android: StatusBar.currentHeight + 16
    }),
    paddingBottom: 32,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: 'white' 
  },
  subGreeting: { 
    fontSize: 14, 
    color: 'rgba(255,255,255,0.8)', 
    marginTop: 4 
  },
  avatar: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    borderWidth: 2, 
    borderColor: 'white' 
  },
  quickActions: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  actionButton: { 
    alignItems: 'center', 
    width: 70 
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: { 
    fontSize: 12, 
    color: 'white', 
    textAlign: 'center', 
    fontWeight: '500' 
  },
  overlapCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: -24,
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  contentContainer: { 
    flex: 1, 
    padding: 16, 
    marginTop: 8 
  },
  weatherCardContainer: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  cardTitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#212121' 
  },
  cardTitleWhite: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: 'white' 
  },
  seeAll: { 
    color: '#1976D2', 
    fontSize: 14 
  },
  weatherContent: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  weatherMain: { 
    alignItems: 'flex-start' 
  },
  temperatureWhite: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: 'white' 
  },
  conditionWhite: { 
    fontSize: 16, 
    color: 'white' 
  },
  weatherDetails: { 
    alignItems: 'flex-end' 
  },
  weatherStat: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 8 
  },
  weatherStatTextWhite: { 
    marginLeft: 8, 
    color: 'white' 
  },
  statsGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between' 
  },
  statItem: {
    width: '48%',
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#757575',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  activitiesList: { 
    marginTop: 8 
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  activityIconContainer: {
    backgroundColor: '#EFEBE9',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityText: { 
    flex: 1 
  },
  activityType: { 
    fontSize: 14, 
    color: '#212121', 
    marginBottom: 2 
  },
  activityTime: { 
    fontSize: 12, 
    color: '#9E9E9E' 
  },
  tipText: { 
    fontSize: 14, 
    color: '#424242', 
    lineHeight: 20, 
    fontStyle: 'italic' 
  },
});

export default HomeDashboard;