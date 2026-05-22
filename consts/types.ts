export type Subscriptions = {
  id: string;
  icon: any;
  name: string;
  plan: string;
  category: string;
  paymentMethod: string;
  status: string;
  startDate: string;
  price: number;
  currency: string;
  billing: string;
  renewalDate: string;
  color: string;
};

export type UpcomingSubscription = {
  id: string;
  icon: any;
  name: string;
  price: number;
  currency: string;
  expiresAt: string;
};
