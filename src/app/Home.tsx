import React from 'react';
import { Text, View } from 'react-native';

interface OverzichtProps {
  area?: string;
  holidays?: any[];
}

export default function OverzichtScreen({ area, holidays }: OverzichtProps) {
  return (
    <View>
      <Text>home Screen</Text>
    </View>
  );
}