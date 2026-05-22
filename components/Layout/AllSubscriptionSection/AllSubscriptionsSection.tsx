import { FlatList, View } from "react-native";
import { UPCOMING_SUBSCRIPTIONS } from "../../../consts/data";
import { SUBSCRIPTION_COLORS } from "../../../consts/theme";
import { Spacer } from "../../Spacer";
import {
  Paragraph,
  ParagraphSmall,
  Subtitle,
} from "../../Typography/Typography";
import { Button } from "../../ui/Button";
import { SubscriptionCard } from "./SubscriptionCard";

export function AllSubscriptionsSection() {
  return (
    <View>
      <View className="flex-row justify-between">
        <Subtitle>All Subscriptions</Subtitle>
        <Button variant="link">
          <Paragraph>View all</Paragraph>
        </Button>
      </View>
      <Spacer size={4} />

      <View className="flex-row gap-4">
        <FlatList
          data={UPCOMING_SUBSCRIPTIONS.slice(3)}
          renderItem={({ item, index }) => (
            <View
              style={{
                backgroundColor:
                  SUBSCRIPTION_COLORS[index % SUBSCRIPTION_COLORS.length],
              }}
              className="rounded-tl-xl rounded-br-xl  p-4"
            >
              <SubscriptionCard data={item} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 16 }}
          ListEmptyComponent={<ParagraphSmall>No subscriptions</ParagraphSmall>}
          scrollEnabled={false}
        />
      </View>
    </View>
  );
}
