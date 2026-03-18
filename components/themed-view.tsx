import React from "react";
import { View, ViewProps } from "react-native";

export const ThemedView: React.FC<ViewProps> = ({ style, ...props }) => {
  return <View {...props} style={[{ flex: 1, backgroundColor: "#fff" }, style]} />;
};