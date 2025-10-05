import React from "react";
import { View } from "react-native";
import { ReusableButton } from "../src";
import type { ReusableButtonProps } from "../src";

// TypeScript example with full type safety
const TypeScriptExample: React.FC = () => {
  const handlePress = () => {
    console.log("Button pressed!");
  };

  // Type-safe props
  const buttonProps: ReusableButtonProps = {
    title: "TypeScript Button",
    theme: "primary",
    onPress: handlePress,
  };

  return (
    <View style={{ padding: 20 }}>
      <ReusableButton {...buttonProps} />

      <ReusableButton
        title="Success Button"
        theme="success"
        onPress={handlePress}
      />

      <ReusableButton
        title="Disabled Button"
        theme="danger"
        disabled={true}
        onPress={handlePress}
      />
    </View>
  );
};

export default TypeScriptExample;
