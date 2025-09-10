import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert,
  ActivityIndicator
} from 'react-native';
import MapView, { Marker, Polyline, Polygon } from 'react-native-maps';
import * as Location from 'expo-location';
import { MaterialIcons } from '@expo/vector-icons';

const LiveTrackingScreen = () => {
  const [isTracking, setIsTracking] = useState(false);
  const [path, setPath] = useState<{latitude: number, longitude: number}[]>([]);
  const [area, setArea] = useState(0);
  const [distance, setDistance] = useState(0);
  const [initialRegion, setInitialRegion] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const mapRef = useRef<MapView>(null);

  // Custom haversine distance calculation
  const calculateDistance = (
    start: {latitude: number, longitude: number}, 
    end: {latitude: number, longitude: number}
  ) => {
    const R = 6371; // Earth radius in km
    const dLat = (end.latitude - start.latitude) * Math.PI / 180;
    const dLon = (end.longitude - start.longitude) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(start.latitude * Math.PI / 180) * 
      Math.cos(end.latitude * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000; // Distance in meters
  };

  // Shoelace formula for area calculation
  const calculateArea = (vertices: {latitude: number, longitude: number}[]) => {
    if (vertices.length < 3) return 0;
    
    let total = 0;
    for (let i = 0; i < vertices.length; i++) {
      const addX = vertices[i].latitude;
      const addY = vertices[i === vertices.length - 1 ? 0 : i + 1].longitude;
      const subX = vertices[i === vertices.length - 1 ? 0 : i + 1].latitude;
      const subY = vertices[i].longitude;
      
      total += (addX * addY * 0.5);
      total -= (subX * subY * 0.5);
    }
    
    return Math.abs(total) * 111 * 111 * 100; // in hectares
  };

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required for live tracking');
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setInitialRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      setLoading(false);
    })();
  }, []);

  const toggleTracking = () => {
    if (isTracking) {
      Location.stopLocationUpdatesAsync();
      setIsTracking(false);
    } else {
      startTracking();
    }
  };

  const startTracking = async () => {
    setPath([]);
    setArea(0);
    setDistance(0);
    setIsTracking(true);
    
    let location = await Location.getCurrentPositionAsync({});
    const newPath = [{
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    }];
    setPath(newPath);

    Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.BestForNavigation,
        distanceInterval: 5,
        timeInterval: 1000,
      },
      (location) => {
        const newPoint = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        
        setPath(prevPath => {
          const updatedPath = [...prevPath, newPoint];
          
          if (prevPath.length > 0) {
            const segmentDistance = calculateDistance(prevPath[prevPath.length - 1], newPoint);
            setDistance(prev => prev + segmentDistance);
          }
          
          if (updatedPath.length >= 3) {
            setArea(calculateArea(updatedPath));
          }
          
          return updatedPath;
        });

        mapRef.current?.animateToRegion({
          latitude: newPoint.latitude,
          longitude: newPoint.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }, 1000);
      }
    );
  };

  const clearPath = () => {
    setPath([]);
    setArea(0);
    setDistance(0);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text>Getting your location...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion || undefined}
        showsUserLocation={true}
        followsUserLocation={isTracking}
      >
        {path.length >= 2 && (
          <Polyline
            coordinates={path}
            strokeColor="#2e7d32"
            strokeWidth={4}
          />
        )}

        {path.length >= 3 && (
          <Polygon
            coordinates={path}
            strokeColor="#2e7d32"
            fillColor="rgba(46, 125, 50, 0.3)"
            strokeWidth={2}
          />
        )}

        {path.length > 0 && (
          <Marker
            coordinate={path[0]}
            title="Start Point"
            pinColor="green"
          />
        )}
      </MapView>

      <View style={styles.controls}>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            {isTracking ? 'Recording path...' : 'Ready to track'}
          </Text>
          <Text style={styles.infoText}>Distance: {distance.toFixed(0)} meters</Text>
          <Text style={styles.infoText}>
            Area: {area.toFixed(2)} hectares ({Math.round(area * 2.47105)} acres)
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[
              styles.button, 
              styles.trackButton,
              { backgroundColor: isTracking ? '#d32f2f' : '#2e7d32' }
            ]}
            onPress={toggleTracking}
          >
            <MaterialIcons 
              name={isTracking ? 'stop' : 'play-arrow'} 
              size={24} 
              color="white" 
            />
            <Text style={styles.buttonText}>
              {isTracking ? 'Stop Tracking' : 'Start Tracking'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.clearButton]}
            onPress={clearPath}
            disabled={isTracking}
          >
            <MaterialIcons name="clear" size={24} color="white" />
            <Text style={styles.buttonText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  infoBox: {
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  trackButton: {
    // Background color is now set dynamically
  },
  clearButton: {
    backgroundColor: '#757575',
  },
  buttonText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LiveTrackingScreen;