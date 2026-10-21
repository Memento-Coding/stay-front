import React, { useState } from "react";
import { View } from "react-native";
import { InputSearch, Text } from "@stay/ui";
import { createContainerStyles, createTextStyles, createCoreStyles } from "@stay/styles";
import { useThemedStyles } from "@stay/theme";
import AccountIcon from "../../assets/images/account-svgrepo-com.svg";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CoreScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const containerStyles = useThemedStyles(createContainerStyles);
  const textStyles = useThemedStyles(createTextStyles);
  const coreStyles = useThemedStyles(createCoreStyles);

  return (
    <SafeAreaView style={containerStyles.base}>
      <View style={containerStyles.withPadding}>
        <View style={containerStyles.header}>
          <Text style={textStyles.titleHeader}>Stay</Text>
          <AccountIcon width={40} height={40} style={coreStyles.avatar} />
        </View>
        <View>
            <Text style={textStyles.welcome}>¡Hola!</Text>
            <Text style={textStyles.welcomeSub}>¿A dónde quieres ir hoy?</Text>
        </View>
        <InputSearch
          value={searchQuery}
          onChangeText={setSearchQuery}
          onDebouncedChange={(query) => console.log("Buscando:", query)}
          placeholder="Buscar lugares, museos..."
        />
        <View>
          <Text>Categorias</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
