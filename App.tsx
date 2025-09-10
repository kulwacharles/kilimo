import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './HomeScreen';
import LoginScreen from './auth/LoginScreen';
import SignupScreen from './auth/SignupScreeen';
import { StatusBar } from 'react-native';
import AreaMeasurementScreen from './AreaMeasurementScreen';
import HomeDashboard from './inner/HomeDashboard';
// In your navigation file
import LiveTrackingScreen from './LiveTrackingScreen';
import AgricultureSupplies from './inner/supply/AgricultureSupplies';
import Cart from './inner/supply/Cart';
import Profile from './inner/Profile';
import ProductDetails from './inner/supply/ProductDetails';
import { MainProvider } from './inner/MainContext';
const Stack = createStackNavigator(); 

const AppNavigator = () => {
  return (
    <>
     <StatusBar 
    barStyle="dark-content" 
    backgroundColor="#f9f9f9" 
    translucent={true} 
  />
    <MainProvider>
      <NavigationContainer>
      <Stack.Navigator initialRouteName="Home"  screenOptions={{
          headerShown: false // This will hide headers for all screens
        }}>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login to FarmConnect'}}
        />
        <Stack.Screen 
          name="Signup" 
          component={SignupScreen} 
          options={{ title: 'Create Account' }}
        />
        <Stack.Screen 
          name="AreaMeasurement" 
          component={AreaMeasurementScreen}
          options={{ title: 'Measure Farm Area' }}
        />
       <Stack.Screen 
        name="LiveTracking" 
        component={LiveTrackingScreen}
        options={{ title: 'Live Area Tracking' }}
        />
         <Stack.Screen 
        name="HomeDashboard"
        component={HomeDashboard}
        options={{ title: 'Farm Dashboard' }}
        />
          <Stack.Screen 
        name="Supplier"
        component={AgricultureSupplies}
        options={{ title: 'Suppliers List' }}
        />
        {/* <Stack.Screen 
        name="Cart"
        component={Cart}
        options={{ title: 'My Cart' }}
        /> */}
        <Stack.Screen 
        name="Profile"
        component={Profile}
        options={{ title: 'My Profile' }}
        />
        <Stack.Screen 
        name="ProductDetails"
        component={ProductDetails}
        options={{ title: 'Product Details' }}
        />
      </Stack.Navigator>

    </NavigationContainer>
    </MainProvider>
    
    </>
    
  );
};

export default AppNavigator;