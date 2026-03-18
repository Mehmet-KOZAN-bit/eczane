/**
 * CİLT DEDEKTİFİ AI - V1.0 🔬
 * REFACTORED VERSION - 2026
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';

// Screens
import { SplashScreen } from './src/screens/SplashScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { CameraScreen } from './src/screens/CameraScreen';
import { AIAnalysisScreen } from './src/screens/AIAnalysisScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import { SymptomScreen } from './src/screens/SymptomScreen';
import { FirstAidScreen } from './src/screens/FirstAidScreen';
import { SOSScreen } from './src/screens/SOSScreen';

const Stack = createNativeStackNavigator();

function App(): React.JSX.Element {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Splash">
          <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Camera" component={CameraScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AIAnalysis" component={AIAnalysisScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Result" component={ResultScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SymptomScreen" component={SymptomScreen} options={{ headerShown: false }} />
          <Stack.Screen name="FirstAidScreen" component={FirstAidScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SOSScreen" component={SOSScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

export default App;