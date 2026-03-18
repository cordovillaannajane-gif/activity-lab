import React from "react";
import { Text, TextProps } from "react-native";

type ThemedTextProps = TextProps & {
  type?: "title" | "body";
};

export const ThemedText: React.FC<ThemedTextProps> = ({ type = "body", style, ...props }) => {
  return (
    <Text
      {...props}
      style={[
        { fontWeight: type === "title" ? "bold" : "normal", fontSize: type === "title" ? 24 : 16 },
        style,
      ]}
    />
  );
};