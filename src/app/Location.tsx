import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Toaster, toast } from 'react-hot-toast';
import * as Device from 'expo-device';

import * as Location from 'expo-location';
import { getRegionArea } from './regio';

export default function App() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [area, setArea] = useState<string>('onbekend');


useEffect(() => {
  async function getCurrentLocation() {
    if (Platform.OS === 'android' && !Device.isDevice) {
      setErrorMsg(
        'Oops, this will not work on Snack in an Android Emulator. Try it on your device!'
      );
      return;
    }
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied');
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setLocation(location);
    
    // Bepaal de regio
    const regionArea = getRegionArea(location.coords.latitude);
    setArea(regionArea);
  }

  getCurrentLocation();
}, []);
let locations = 'Waiting...';
if (errorMsg) {
  locations = errorMsg;
} else if (location) {
  locations = `Locatie: ${JSON.stringify(location)}\n\nRegio: ${area}` ;
}

return (
  <>  
  <View style={styles.container}>
    <Text style={styles.paragraph}>{locations}</Text>
  </View>
<Toaster position="top-center" richColors/>
      <div className="h-screen w-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center overflow-hidden">
      <div
          className={`bg-slate-900 shadow-2xl overflow-hidden ${
          isLandscape 
          ? 'w-[90vw] h-[70vh] rounded-3xl'
          : 'w-full max-w-md h-[95vh] rounded-[3rem]'  
          }
      >
        
      </div>
</div>



</>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  paragraph: {
    fontSize: 18,
    textAlign: 'center',
  },
});
