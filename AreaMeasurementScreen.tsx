import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import MapView, { Marker, Polygon } from 'react-native-maps';
import * as Location from 'expo-location';
import { MaterialIcons } from '@expo/vector-icons';

const AreaMeasurementScreen = () => {
  const [points, setPoints] = useState([]);
  const [area, setArea] = useState(0);
  const [initialRegion, setInitialRegion] = useState(null);

  // Get current location on mount
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required to measure areas');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setInitialRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    })();
  }, []);

  // Calculate area when points change
  useEffect(() => {
    if (points.length >= 3) {
      setArea(calculateArea(points));
    } else {
      setArea(0);
    }
  }, [points]);

  const handleMapPress = (e) => {
    const newPoint = {
      latitude: e.nativeEvent.coordinate.latitude,
      longitude: e.nativeEvent.coordinate.longitude,
    };
    setPoints([...points, newPoint]);
  };

  const clearPoints = () => {
    setPoints([]);
    setArea(0);
  };

  // Haversine formula to calculate distance between two points
  const haversineDistance = (coord1, coord2) => {
    const R = 6371; // Earth radius in km
    const dLat = (coord2.latitude - coord1.latitude) * Math.PI / 180;
    const dLon = (coord2.longitude - coord1.longitude) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(coord1.latitude * Math.PI / 180) * 
      Math.cos(coord2.latitude * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000; // Distance in meters
  };

  // Shoelace formula to calculate polygon area
  const calculateArea = (vertices) => {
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
    
    // Convert to hectares (1 degree ≈ 111km at equator)
    return Math.abs(total) * 111 * 111 * 100; // in hectares
  };

  return (
    <View style={styles.container}>
      {initialRegion ? (
        <MapView
          style={styles.map}
          initialRegion={initialRegion}
          onPress={handleMapPress}
        >
          {points.map((point, index) => (
            <Marker
              key={index}
              coordinate={point}
              title={`Point ${index + 1}`}
              description={`${point.latitude.toFixed(6)}, ${point.longitude.toFixed(6)}`}
            />
          ))}
          {points.length >= 2 && (
            <Polygon
              coordinates={points}
              strokeColor="#2e7d32"
              fillColor="rgba(46, 125, 50, 0.3)"
              strokeWidth={2}
            />
          )}
        </MapView>
      ) : (
        <View style={styles.loadingContainer}>
          <Text>Loading map...</Text>
        </View>
      )}

      <View style={styles.controls}>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>Points: {points.length}</Text>
          <Text style={styles.infoText}>
            Area: {area.toFixed(2)} hectares ({Math.round(area * 2.47105)} acres)
          </Text>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={clearPoints}>
            <MaterialIcons name="clear" size={24} color="white" />
            <Text style={styles.buttonText}>Clear</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.button} 
            onPress={() => {
              if (points.length > 0) {
                Alert.alert(
                  'Points Recorded',
                  points.map((p, i) => 
                    `Point ${i+1}: ${p.latitude.toFixed(6)}, ${p.longitude.toFixed(6)}`
                  ).join('\n')
                );
              }
            }}
          >
            <MaterialIcons name="list" size={24} color="white" />
            <Text style={styles.buttonText}>Points</Text>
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
    backgroundColor: '#2e7d32',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    marginLeft: 5,
    fontSize: 16,
  },
});

export default AreaMeasurementScreen;