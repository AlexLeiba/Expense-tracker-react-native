import {
  Image,
  ImageSourcePropType,
  TouchableOpacity,
  View,
} from "react-native";
import { UpcomingSubscription } from "../../../consts/types";
import { dateInDaysParser } from "../../../lib/dateInDaysParser";
import { formatCurrency } from "../../../lib/formatCurency";
import { ParagraphSmall, Subtitle } from "../../Typography/Typography";

export function UpcomingCard({ data }: { data: UpcomingSubscription }) {
  return (
    <TouchableOpacity className="gap-2 p-4 border rounded-xl">
      <View className="flex-row gap-4">
        <View className="p-4 rounded-xl bg-gray-200">
          <Image
            source={data.icon as ImageSourcePropType}
            className="size-12"
          />
        </View>
        <View className="gap-2">
          <Subtitle>{formatCurrency(data.price, data.currency)}</Subtitle>
          <ParagraphSmall>
            {dateInDaysParser(data.expiresAt)} days left
          </ParagraphSmall>
        </View>
      </View>
      <Subtitle>{data.name}</Subtitle>
    </TouchableOpacity>
  );
}
