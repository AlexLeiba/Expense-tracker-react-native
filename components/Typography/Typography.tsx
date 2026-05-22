import { StyleProp, Text, TextStyle } from "react-native";
import { cn } from "../../lib/utils";

export function Title({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text style={style} className={cn(className, "text-4xl font-sans-bold")}>
      {children}
    </Text>
  );
}

export function Subtitle({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text style={style} className={cn(className, "text-2xl font-sans-bold")}>
      {children}
    </Text>
  );
}

export function Paragraph({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text style={style} className={cn(className, "text-xl font-sans-bold")}>
      {children}
    </Text>
  );
}
export function ParagraphSmall({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text style={style} className={cn(className, "text-base font-sans-bold")}>
      {children}
    </Text>
  );
}
