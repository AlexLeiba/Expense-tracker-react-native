import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubscriptionDetailsPage = () => {
  const { id } = useLocalSearchParams();
  return (
    <View>
      <Text>SubscriptionDetailsPage</Text>
      <Link href={`/index`}>Go back</Link>
    </View>
  );
};

export default SubscriptionDetailsPage;
