import { useUser } from "@clerk/expo";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  TouchableOpacity,
  View,
} from "react-native";
import { icons } from "../consts/icons";
import { Paragraph } from "./Typography/Typography";

export function Header() {
  const user = useUser();

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row  items-center gap-2">
        <Paragraph className="font-sans-bold text-black">
          {user?.user?.fullName
            ? user?.user?.fullName
            : user?.user?.emailAddresses[0]?.emailAddress}
        </Paragraph>
        <Image
          source={user?.user?.imageUrl as ImageSourcePropType}
          className="size-10 rounded-full"
        />
      </View>

      <TouchableOpacity className="border rounded-full size-10 flex items-center justify-center">
        <Image className="size-8" source={icons.plus as ImageSourcePropType} />
      </TouchableOpacity>
    </View>
  );
}
