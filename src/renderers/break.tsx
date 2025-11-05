import { ReactNode } from "react";
import { Text } from "react-native";

import { useMarkdownContext } from "../context";

export const BreakRenderer = (): ReactNode => {
  const { styles } = useMarkdownContext();

  return (
    <Text style={styles.break} allowFontScaling={false}>
      {"\n"}
    </Text>
  );
};
