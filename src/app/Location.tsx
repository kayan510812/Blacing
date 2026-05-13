import * as Device from 'expo-device';
import { useEffect, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import styles from './locationStyles';

import * as Location from 'expo-location';
import AboutScreen from './About';
import CountdownScreen from './Countdown';
import OverzichtScreen from './Home';
import { getRegionArea } from './regio';
import SettingsScreen from './Settings';
import { getSchoolHolidays, getNextHoliday, type Holiday } from './schoolHolidaysService';

export default function App() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [area, setArea] = useState<string>('onbekend');
  const [activeScreen, setActiveScreen] = useState<'overzicht' | 'countdown' | 'settings' | 'about'>('overzicht');
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [nextHoliday, setNextHoliday] = useState<Holiday | null>(null);

  useEffect(() => {
    async function getCurrentLocation() {
      if (Platform.OS === 'android' && !Device.isDevice) {
        setErrorMsg(
          'Dit werkt niet in de Android Emulator. Probeer het op je device!'
        );
        return;
      }
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Toestemming voor locatie geweigerd');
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

  // Fetch school holidays
  useEffect(() => {
    async function loadHolidays() {
      const fetchedHolidays = await getSchoolHolidays('2025-2026');
      setHolidays(fetchedHolidays);
      const next = getNextHoliday(fetchedHolidays);
      setNextHoliday(next);
    }
    loadHolidays();
  }, []);

  const renderScreen = () => {
    switch (activeScreen) {
      case 'overzicht':
        return <OverzichtScreen area={area} holidays={holidays} />;
      case 'countdown':
        return <CountdownScreen nextHoliday={nextHoliday || { name: 'Volgende vakantie', date: '2026-07-01' }} />;
      case 'settings':
        return <SettingsScreen region={area} schoolYear="2025/2026" onSave={(settings) => console.log(settings)} />;
      case 'about':
        return <AboutScreen region={area} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {renderScreen()}

      <View style={styles.navigationBar}>
        <Pressable
          style={[styles.navButton, activeScreen === 'overzicht' && styles.navButtonActive]}
          onPress={() => setActiveScreen('overzicht')}
        >
          <Text style={styles.navButtonText}>Overzicht</Text>
        </Pressable>
        <Pressable
          style={[styles.navButton, activeScreen === 'countdown' && styles.navButtonActive]}
          onPress={() => setActiveScreen('countdown')}
        >
          <Text style={styles.navButtonText}>Countdown</Text>
        </Pressable>
        <Pressable
          style={[styles.navButton, activeScreen === 'settings' && styles.navButtonActive]}
          onPress={() => setActiveScreen('settings')}
        >
          <Text style={styles.navButtonText}>Instellingen</Text>
        </Pressable>
        <Pressable
          style={[styles.navButton, activeScreen === 'about' && styles.navButtonActive]}
          onPress={() => setActiveScreen('about')}
        >
          <Text style={styles.navButtonText}>Over</Text>
        </Pressable>
      </View>
    </View>
  );
}
