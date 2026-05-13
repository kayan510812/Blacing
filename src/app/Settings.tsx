import React from 'react';
import { Text, View } from 'react-native';

interface SettingsProps {
  region?: string;
  schoolYear?: string;
  onSave?: any;
}

export default function SettingsScreen({ region, schoolYear, onSave }: SettingsProps) {
  return (
    <View>
      <Text>Settings Screen</Text>
    </View>
  );
}
