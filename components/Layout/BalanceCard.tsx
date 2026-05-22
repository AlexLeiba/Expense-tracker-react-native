import React from "react";
import { View } from "react-native";
import { HOME_BALANCE } from "../../consts/data";
import { formatCurrency } from "../../lib/formatCurency";
import { formatDate } from "../../lib/formatDate";
import { Paragraph, Subtitle, Title } from "../Typography/Typography";

export function BalanceCard() {
  return (
    <View className="rounded-tr-xl rounded-bl-xl bg-primary p-[20px] gap-6">
      <Subtitle className="text-white">Balance</Subtitle>

      <View className="flex-row justify-between items-center">
        <Title className="text-white">
          {formatCurrency(HOME_BALANCE.amount, "RON")}
        </Title>
        <Paragraph className="text-white">
          {formatDate(HOME_BALANCE.nextRenewalDate)}
        </Paragraph>
      </View>
    </View>
  );
}
