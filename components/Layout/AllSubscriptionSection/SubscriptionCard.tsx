import React from "react";
import {
  Image,
  ImageSourcePropType,
  TouchableOpacity,
  View,
} from "react-native";
import { UpcomingSubscription } from "../../../consts/types";
import { formatCurrency } from "../../../lib/formatCurency";
import { formatDate } from "../../../lib/formatDate";
import { cn } from "../../../lib/utils";
import { Spacer } from "../../Spacer";
import {
  Paragraph,
  ParagraphSmall,
  Subtitle,
} from "../../Typography/Typography";
import { Button } from "../../ui/Button";

export function SubscriptionCard({ data }: { data: UpcomingSubscription }) {
  const [open, setOpen] = React.useState(false);

  function handleOpenCard() {
    setOpen((prev) => !prev);
  }
  return (
    <TouchableOpacity
      className={cn(
        "transition-all duration-300 ease-in-out overflow-hidden justify-between",
        open ? "h-44" : "h-20",
      )}
      onPress={handleOpenCard}
    >
      <View className={"flex-row gap-4 w-full"}>
        <View className="p-2 rounded-xl bg-gray-300/90">
          <Image
            source={data.icon as ImageSourcePropType}
            className="size-14"
          />
        </View>

        <View className="flex-row gap-4 justify-between w-[calc(100%-10px)]">
          <View className="justify-center gap-2">
            <Subtitle className="text-white">{data.name}</Subtitle>
            <ParagraphSmall className="text-white">
              {formatDate(data.expiresAt, "mm/dd/hh")}
            </ParagraphSmall>
          </View>
        </View>
      </View>

      <Spacer size={2} />
      <View className="flex-row  gap-2">
        <Subtitle className="text-white">
          {formatCurrency(data.price, data.currency)}
        </Subtitle>
        <ParagraphSmall className="text-white">monthly</ParagraphSmall>
      </View>
      <Spacer size={2} />
      <Button variant="default">
        <Paragraph className="text-white">Cancel Subscription</Paragraph>
      </Button>
    </TouchableOpacity>
  );
}
