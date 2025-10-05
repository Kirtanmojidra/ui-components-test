import React from 'react';
import { View } from 'react-native';
import { ReusableButton } from '../src';

// JavaScript example - works without types
const JavaScriptExample = () => {
  const handlePress = () => {
    console.log('Button pressed!');
  };

  return (
    <View style={{ padding: 20 }}>
      <ReusableButton
        title="JavaScript Button"
        theme="primary"
        onPress={handlePress}
      />
      
      <ReusableButton
        title="Secondary Button"
        theme="secondary"
        onPress={handlePress}
      />
      
      <ReusableButton
        title="Info Button"
        theme="info"
        onPress={handlePress}
      />
    </View>
  );
};

export default JavaScriptExample;