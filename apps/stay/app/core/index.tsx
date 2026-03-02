import React, { useState } from "react";
import { View, Text } from "react-native";
import { InputSearch } from "@stay/ui";
import { containerStyles, coreStyles } from "@stay/styles";
import AccountIcon from "../../assets/images/account-svgrepo-com.svg";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CoreScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  return (
    <SafeAreaView style={containerStyles.base}>
      <View style={coreStyles.containerCore}>
        <View style={coreStyles.header}>
          <Text style={coreStyles.titleHeader}>Stay</Text>
          <AccountIcon width={40} height={40} style={coreStyles.avatar} />
        </View>
        <View>
            <Text style={coreStyles.welcomeText}>¡Hola!</Text>
            <Text style={coreStyles.welcomeSubText}>¿A dónde quieres ir hoy?</Text>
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
