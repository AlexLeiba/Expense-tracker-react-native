import { FlatList, View } from "react-native";
import { UPCOMING_SUBSCRIPTIONS } from "../../../consts/data";
import { Spacer } from "../../Spacer";
import {
  Paragraph,
  ParagraphSmall,
  Subtitle,
} from "../../Typography/Typography";
import { Button } from "../../ui/Button";
import { UpcomingCard } from "./UpcomingCard";

export function UpcomingSection() {
  return (
    <View>
      <View className="flex-row justify-between">
        <Subtitle>Upcoming</Subtitle>
        <Button variant="link">
          <Paragraph>View all</Paragraph>
        </Button>
      </View>
      <Spacer size={4} />

      <View className="flex-row gap-4">
        <FlatList
          data={UPCOMING_SUBSCRIPTIONS.slice(0, 3)}
          renderItem={({ item }) => <UpcomingCard data={item} />}
          keyExtractor={(item) => item.id}
          horizontal
          contentContainerStyle={{ gap: 16 }}
          ListEmptyComponent={<ParagraphSmall>No subscriptions</ParagraphSmall>}
        />
      </View>
    </View>
  );
}
