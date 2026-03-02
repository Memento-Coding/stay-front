import React, { useState } from "react";
import { View, Text } from "react-native";
import { InputSearch } from "@stay/ui";
import styles from "@stay/styles";
import AccountIcon from "../../assets/images/account-svgrepo-com.svg";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CoreScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.containerCore}>
        <View style={styles.header}>
          <Text style={styles.titleHeader}>Stay</Text>
          <AccountIcon width={40} height={40} style={styles.avatar} />
        </View>
        <View>
            <Text style={styles.welcomeText}>¡Hola!</Text>
            <Text style={styles.welcomeSubText}>¿A dónde quieres ir hoy?</Text>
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
