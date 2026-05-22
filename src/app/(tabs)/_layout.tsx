import { useAuth } from "@clerk/expo";
import { Redirect, Tabs } from "expo-router";
import React from "react";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tabs } from "../../../consts/data";
import { cn } from "../../../lib/utils";

const TabIcon = ({ focused, source }: TabIconProps) => {
  return (
    <View
      className={cn(
        focused && "bg-primary",
        "p-3 rounded-full items-center justify-center ",
      )}
    >
      <Image source={source} className="size-8" resizeMethod="scale" />
    </View>
  );
};
const TabLayout = () => {
  const { isSignedIn, isLoaded } = useAuth();
  const insets = useSafeAreaInsets();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href={"/sign-in"} />;
  }
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarBackground: () => (
          <View className="bg-dark dark:bg-darkForeground w-full h-full" />
        ),
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: insets.bottom,
          height: 60,
          borderRadius: "8%",
          marginHorizontal: insets.bottom,
          overflow: "hidden",
          alignItems: "center",
          flexDirection: "row",
        },
        tabBarIconStyle: {
          height: 33,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name} //name of the screen (page)
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => {
              return <TabIcon focused={focused} source={tab.icon} />;
            },
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
