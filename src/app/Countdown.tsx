import React from 'react';
import { Text, View } from 'react-native';

interface CountdownProps {
  nextHoliday?: any;
}

export default function CountdownScreen({ nextHoliday }: CountdownProps) {
  return (
    <View>
      <Text>Countdown Screen</Text>
    </View>
  );
}
