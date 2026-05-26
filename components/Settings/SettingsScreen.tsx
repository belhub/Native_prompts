import { FormInput } from "@/components/common/FormInput";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Section } from "@/components/common/Section";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/theme";
import { isValidEmail, joinValidationErrors } from "@/utils/validation";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { commonStyles } from "../common/styles";

interface UserProfile {
  name: string;
  email: string;
}

export function SettingsScreen() {
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    email: "",
  });
  const [tempProfile, setTempProfile] = useState<UserProfile>(profile);
  const [bugDescription, setBugDescription] = useState("");
  const [profileErrors, setProfileErrors] = useState<string>("");

  const validateProfile = (): boolean => {
    const errors: string[] = [];

    if (!tempProfile.name.trim()) {
      errors.push("Imię i nazwisko jest wymagane");
    }

    if (!tempProfile.email.trim()) {
      errors.push("Email jest wymagany");
    } else if (!isValidEmail(tempProfile.email)) {
      errors.push("Email ma niepoprawny format");
    }

    setProfileErrors(joinValidationErrors(errors));
    return errors.length === 0;
  };

  // Save profile
  const handleSaveProfile = () => {
    if (!validateProfile()) return;

    setProfile(tempProfile);
    Alert.alert("Sukces! ✅", "Twój profil został zaktualizowany.", [{ text: "OK", onPress: () => {} }]);
  };

  // Submit bug report
  const handleSubmitBugReport = () => {
    if (!bugDescription.trim()) {
      Alert.alert("Błąd", "Proszę opisać napotkany problem.");
      return;
    }

    // Simulate sending bug report
    console.log("Bug Report:", {
      userEmail: profile.email || "nie podany",
      description: bugDescription,
      timestamp: new Date().toISOString(),
    });

    Alert.alert(
      "Dziękujemy! 🙏",
      "Twoje zgłoszenie błędu zostało wysłane. Postaramy się je naprawić tak szybko jak to możliwe.",
      [
        {
          text: "OK",
          onPress: () => {
            setBugDescription("");
          },
        },
      ],
    );
  };

  useEffect(() => {
    setTempProfile(profile);
  }, [profile]);

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Section title="Profil użytkownika">
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person-outline" size={48} color={COLORS.primary} />
            </View>
          </View>

          <FormInput
            label="Imię i nazwisko"
            placeholder="Wpisz swoje imię i nazwisko"
            value={tempProfile.name}
            onChangeText={(text) => setTempProfile({ ...tempProfile, name: text })}
            containerStyle={styles.inputGroup}
          />

          <FormInput
            label="Email"
            placeholder="wpisz@swoj-email.pl"
            value={tempProfile.email}
            onChangeText={(text) => setTempProfile({ ...tempProfile, email: text })}
            keyboardType="email-address"
            autoCapitalize="none"
            containerStyle={styles.inputGroup}
          />

          {profileErrors ? <Text style={styles.errorText}>{profileErrors}</Text> : null}

          <PrimaryButton
            label="Zapisz zmiany"
            onPress={handleSaveProfile}
            icon={<MaterialCommunityIcons name="content-save" size={20} color={COLORS.surface} />}
          />

          {profile.name && (
            <View style={styles.card}>
              <MaterialCommunityIcons name="check-circle" size={20} color={COLORS.success} style={styles.checkIcon} />
              <View>
                <Text style={styles.subtitle}>Aktualny profil:</Text>
                <Text style={styles.title}>{profile.name}</Text>
                <Text style={styles.title}>{profile.email}</Text>
              </View>
            </View>
          )}
        </Section>

        <Section title="Zgłoś błąd" titleRight={<Ionicons name="alert-circle-outline" size={24} color={COLORS.errorSoft} />}>
          <FormInput
            label="Opis problemu"
            placeholder="Opisz napotkany błąd..."
            value={bugDescription}
            onChangeText={(text) => setBugDescription(text.slice(0, 500))}
            multiline
            numberOfLines={5}
            containerStyle={styles.inputGroup}
          />
          <Text style={styles.characterCount}>{bugDescription.length}/500 znaków</Text>

          <PrimaryButton
            label="Wyślij zgłoszenie"
            onPress={handleSubmitBugReport}
            disabled={!bugDescription.trim()}
            icon={
              <MaterialCommunityIcons name="send" size={20} color={bugDescription.trim() ? COLORS.surface : COLORS.placeholder} />
            }
          />

          <Text style={styles.helpText}>Twoje zgłoszenie pomoże nam ulepszyć aplikację. Dziękujemy za feedback!</Text>
        </Section>

        <Section title="Informacje o aplikacji">
          <View style={styles.infoRow}>
            <Text style={styles.subtitle}>Wersja:</Text>
            <Text style={styles.title}>1.0.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.subtitle}>Platforma:</Text>
            <Text style={styles.title}>React Native + Expo</Text>
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...commonStyles.screenContainer,
  },
  scrollContent: {
    ...commonStyles.screenContent,
  },
  section: {
    marginBottom: SPACING.xl + SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    ...SHADOWS.subtleCard,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  bugHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.lg,
    gap: SPACING.sm + 2,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  characterCount: {
    fontSize: 12,
    color: COLORS.textSubtle,
    marginTop: SPACING.xs,
    textAlign: "right",
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    marginBottom: SPACING.md,
    fontWeight: "500",
  },
  helpText: {
    fontSize: 12,
    color: COLORS.textSubtle,
    marginTop: SPACING.md,
    fontStyle: "italic",
    textAlign: "center",
  },
  card: {
    backgroundColor: COLORS.successSoft,
    borderRadius: RADIUS.sm,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginTop: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  checkIcon: {
    marginRight: SPACING.xs,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: "500",
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "600",
  },
  infoRow: {
    ...commonStyles.rowBetween,
    paddingVertical: SPACING.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
});
