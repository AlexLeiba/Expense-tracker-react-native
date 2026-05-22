import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../../components/Header";
import { AllSubscriptionsSection } from "../../../components/Layout/AllSubscriptionSection/AllSubscriptionsSection";
import { BalanceCard } from "../../../components/Layout/BalanceCard";
import { UpcomingSection } from "../../../components/Layout/UpcomingSection/UpcomingSection";
import { Spacer } from "../../../components/Spacer";
export default function Index() {
  return (
    <SafeAreaView className="bg-background dark:bg-darkBackground flex-1">
      <ScrollView
        className="p-4"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <Header />

        <Spacer size={8} />
        <BalanceCard />
        <Spacer size={8} />
        <UpcomingSection />
        <Spacer size={8} />
        <AllSubscriptionsSection />
        <Spacer size={16} />
      </ScrollView>
    </SafeAreaView>
  );
}
