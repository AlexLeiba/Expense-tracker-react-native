import { useAuth, useUser } from "@clerk/expo";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ImageSourcePropType,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Spacer } from "../../../components/Spacer";
import {
  Paragraph,
  ParagraphSmall,
  Subtitle,
  Title,
} from "../../../components/Typography/Typography";
import { Button } from "../../../components/ui/Button";
import { colors } from "../../../consts/theme";

const settings = () => {
  const { signOut } = useAuth();
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handlePickImage = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        setError("Camera roll permissions are required to pick an image");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && user) {
        try {
          setIsSaving(true);
          setError("");
          const uri = result.assets[0].uri;
          const imageData = await fetch(uri);
          const blob = await imageData.blob();
          await user.setProfileImage({ file: blob as any });
          setSuccess("Profile image updated successfully!");
          setTimeout(() => setSuccess(""), 2000);
        } catch (err) {
          setError("Failed to update profile image");
          console.error(err);
        } finally {
          setIsSaving(false);
        }
      }
    } catch (err) {
      setError("Failed to access image library");
      console.error(err);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    try {
      setIsSaving(true);
      setError("");

      // Update name
      if (firstName !== user.firstName || lastName !== user.lastName) {
        await user.update({
          firstName: firstName || user.firstName || "",
          lastName: lastName || user.lastName || "",
        });
      }

      // Update password if provided
      if (newPassword) {
        if (newPassword !== confirmPassword) {
          setError("Passwords do not match");
          setIsSaving(false);
          return;
        }
        await user.updatePassword({
          currentPassword,
          newPassword,
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }

      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 2000);
      setIsEditing(false);
    } catch (err: any) {
      setError(err?.errors?.[0]?.message || "Failed to update profile");
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.replace("/sign-in");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!isLoaded) {
    return null;
  }

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-darkBackground">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          className="flex-1 p-4 "
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
        >
          <Title className="mb-6">Settings</Title>

          {/* Profile Section */}
          <View className="mb-8 rounded-lg bg-light dark:bg-darkForeground p-4">
            <Subtitle className="mb-4">Profile</Subtitle>

            {/* Profile Image */}
            <View className=" items-center mb-6">
              <Pressable
                onPress={handlePickImage}
                disabled={isSaving}
                className="relative mb-4 size-16"
              >
                <Image
                  source={user?.imageUrl as ImageSourcePropType}
                  className="w-full h-full rounded-full"
                />
                <View className="flex items-center justify-center w-full h-full absolute bottom-0 right-0 bg-primary rounded-full p-2">
                  <Title className="text-white">📷</Title>
                </View>
              </Pressable>
              <ParagraphSmall className="text-textSecondary dark:text-darkTextSecondary">
                Tap to change photo
              </ParagraphSmall>
            </View>

            {/* Edit Mode Toggle */}
            {!isEditing ? (
              <View className="gap-4">
                <View className="gap-2">
                  <ParagraphSmall className="font-sans-semibold">
                    Name
                  </ParagraphSmall>
                  <Paragraph>{user?.fullName || "No name set"}</Paragraph>
                </View>

                <View className="gap-2">
                  <ParagraphSmall className="font-sans-semibold">
                    Email
                  </ParagraphSmall>
                  <Paragraph>{user?.emailAddresses[0]?.emailAddress}</Paragraph>
                </View>

                <Button
                  variant="secondary"
                  handlePress={() => setIsEditing(true)}
                  className="mt-4"
                >
                  <Paragraph className="text-white">Edit Profile</Paragraph>
                </Button>
              </View>
            ) : (
              <View className="gap-4">
                {/* First Name */}
                <View className="gap-2">
                  <ParagraphSmall className="font-sans-semibold">
                    First Name
                  </ParagraphSmall>
                  <TextInput
                    style={{
                      borderColor: colors.primary,
                      borderWidth: 1,
                      borderRadius: 8,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      fontSize: 16,
                      backgroundColor: colors.background,
                      color: colors.textPrimary,
                    }}
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="First name"
                    placeholderTextColor={colors.textSecondary}
                    editable={!isSaving}
                  />
                </View>

                {/* Last Name */}
                <View className="gap-2">
                  <ParagraphSmall className="font-sans-semibold">
                    Last Name
                  </ParagraphSmall>
                  <TextInput
                    style={{
                      borderColor: colors.primary,
                      borderWidth: 1,
                      borderRadius: 8,
                      paddingHorizontal: 12,
                      paddingVertical: 10,
                      fontSize: 16,
                      backgroundColor: colors.background,
                      color: colors.textPrimary,
                    }}
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Last name"
                    placeholderTextColor={colors.textSecondary}
                    editable={!isSaving}
                  />
                </View>

                {/* Password Section */}
                <View className="border-t border-gray-300 dark:border-gray-700 pt-4 mt-4">
                  <Subtitle className="mb-4 text-lg">Change Password</Subtitle>

                  <View className="gap-2 mb-3">
                    <ParagraphSmall className="font-sans-semibold">
                      Current Password
                    </ParagraphSmall>
                    <TextInput
                      style={{
                        borderColor: colors.primary,
                        borderWidth: 1,
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        fontSize: 16,
                        backgroundColor: colors.background,
                        color: colors.textPrimary,
                      }}
                      value={currentPassword}
                      onChangeText={setCurrentPassword}
                      placeholder="Enter current password"
                      placeholderTextColor={colors.textSecondary}
                      secureTextEntry
                      editable={!isSaving}
                    />
                  </View>

                  <View className="gap-2 mb-3">
                    <ParagraphSmall className="font-sans-semibold">
                      New Password
                    </ParagraphSmall>
                    <TextInput
                      style={{
                        borderColor: colors.primary,
                        borderWidth: 1,
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        fontSize: 16,
                        backgroundColor: colors.background,
                        color: colors.textPrimary,
                      }}
                      value={newPassword}
                      onChangeText={setNewPassword}
                      placeholder="Enter new password"
                      placeholderTextColor={colors.textSecondary}
                      secureTextEntry
                      editable={!isSaving}
                    />
                  </View>

                  <View className="gap-2">
                    <ParagraphSmall className="font-sans-semibold">
                      Confirm Password
                    </ParagraphSmall>
                    <TextInput
                      style={{
                        borderColor: colors.primary,
                        borderWidth: 1,
                        borderRadius: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        fontSize: 16,
                        backgroundColor: colors.background,
                        color: colors.textPrimary,
                      }}
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      placeholder="Confirm password"
                      placeholderTextColor={colors.textSecondary}
                      secureTextEntry
                      editable={!isSaving}
                    />
                  </View>
                </View>

                {/* Error Message */}
                {error && (
                  <View className="bg-destructive rounded-lg p-3">
                    <ParagraphSmall className="text-white">
                      {error}
                    </ParagraphSmall>
                  </View>
                )}

                {/* Success Message */}
                {success && (
                  <View className="bg-success rounded-lg p-3">
                    <ParagraphSmall className="text-dark">
                      {success}
                    </ParagraphSmall>
                  </View>
                )}

                {/* Action Buttons */}
                <View className="gap-3 flex-row mt-4">
                  <Button
                    variant="secondary"
                    handlePress={() => {
                      setIsEditing(false);
                      setError("");
                      setSuccess("");
                      setCurrentPassword("");
                      setNewPassword("");
                      setConfirmPassword("");
                    }}
                    className="flex-1"
                  >
                    <Paragraph className="text-white">Cancel</Paragraph>
                  </Button>
                  <Button
                    variant="default"
                    handlePress={handleSaveProfile}
                    className="flex-1"
                  >
                    <Paragraph className="text-white">
                      {isSaving ? "Saving..." : "Save Changes"}
                    </Paragraph>
                  </Button>
                </View>
              </View>
            )}
          </View>

          {/* Logout Section */}
          <View className="gap-4 mb-8">
            <Button variant="default" handlePress={handleLogout}>
              <Paragraph className="text-white">Logout</Paragraph>
            </Button>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <Spacer size={16} />
    </SafeAreaView>
  );
};

export default settings;
