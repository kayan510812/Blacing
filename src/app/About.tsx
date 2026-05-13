import React from 'react';
import { Text, View } from 'react-native';

interface AboutProps {
  region?: string;
}

export default function AboutScreen({ region }: AboutProps) {
  return (
    <View>
      <Text>About Screen</Text>
    </View>
  );
}
