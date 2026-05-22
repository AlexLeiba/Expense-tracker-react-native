import { cva } from "class-variance-authority";
import React from "react";
import { View } from "react-native";
import { cn } from "../lib/utils";
type Props = {
  size: 2 | 4 | 6 | 8 | 10 | 14 | 16;
};

const variants = cva("", {
  variants: {
    size: {
      2: "h-2",
      4: "h-4",
      6: "h-6",
      8: "h-8",
      10: "h-10",
      14: "h-14",
      16: "h-16",
    },
  },
});
export function Spacer({ size }: Props) {
  return <View className={cn(variants({ size }))} />;
}
