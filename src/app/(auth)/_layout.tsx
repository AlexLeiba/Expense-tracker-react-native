import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";
import React from "react";
import ToastManager from "toastify-react-native";

function Layout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href={"/"} />;
  }
  return (
    <>
      <ToastManager />
      <Stack screenOptions={{ headerShown: false }} />;
    </>
  );
}

export default Layout;
