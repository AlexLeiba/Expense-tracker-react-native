import { cva } from "class-variance-authority";
import React from "react";
import { TouchableOpacity } from "react-native";
import { cn } from "../../lib/utils";

const buttonVariants = cva("flex-row justify-center", {
  variants: {
    variant: {
      default: "bg-dark text-white py-2 px-4 rounded-full",
      secondary: "bg-gray-500 text-white rounded-full py-2 px-4",
      link: "border border-gray-400 rounded-full py-2 px-4",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
export function Button({
  children,
  className,
  variant,
  handlePress,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "secondary" | "link";
  handlePress?: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={handlePress}
      className={cn(buttonVariants({ variant }), className)}
    >
      {children}
    </TouchableOpacity>
  );
}
