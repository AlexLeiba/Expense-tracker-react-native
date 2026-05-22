import type { ImageSourcePropType } from "react-native";

declare global {
  interface TabIconProps {
    focused: boolean;
    color?: string;
    size?: number;
    source: ImageSourcePropType;
  }
}

export {};
