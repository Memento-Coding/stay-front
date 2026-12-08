import { View, ScrollView, Image, Pressable } from 'react-native';
import { Text, Button } from '@stay/ui';
import { createPremiumStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import FeatureItem from '../../components/FeatureItem';
import PricingCard from '../../components/PricingCard';
import {
  PREMIUM_FEATURES,
  PRICING_PLANS,
  LEGAL_TEXT,
} from '../../utils/premium/mockData';

export default function PremiumScreen() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState('plan-annual');
  const premiumStyles = useThemedStyles(createPremiumStyles);
  const { palette } = useTheme();

  return (
    <SafeAreaView style={premiumStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={premiumStyles.scrollContent}
      >
        {/* Header */}
        <View style={premiumStyles.header}>
          <Pressable style={premiumStyles.headerButton} onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Cerrar">
            <X size={22} color={palette.colors.text.primary} />
          </Pressable>
          <Pressable>
            <Text style={premiumStyles.headerRestoreText}>Restaurar</Text>
          </Pressable>
        </View>

        {/* Hero Image */}
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=400&fit=crop' }}
          style={premiumStyles.heroImage}
          resizeMode="cover"
        />

        {/* Content */}
        <View style={premiumStyles.content}>
          {/* Premium badge */}
          <View style={premiumStyles.premiumBadge}>
            <Text style={premiumStyles.premiumBadgeText}>PREMIUM ELITE</Text>
          </View>

          {/* Title */}
          <Text style={premiumStyles.title}>
            Eleva tu experiencia con{'\n'}Stay Premium
          </Text>

          {/* Features */}
          <View style={premiumStyles.featuresList}>
            {PREMIUM_FEATURES.map((feature) => (
              <FeatureItem
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </View>
        </View>

        {/* Pricing Section */}
        <View style={premiumStyles.pricingSection}>
          <Text style={premiumStyles.pricingSectionTitle}>PLANES DE PRECIOS</Text>

          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              title={plan.title}
              amount={plan.amount}
              period={plan.period}
              badge={plan.badge}
              benefits={plan.benefits}
              isActive={selectedPlan === plan.id}
              onPress={() => setSelectedPlan(plan.id)}
            />
          ))}
        </View>

        {/* CTA */}
        <View style={premiumStyles.ctaContainer}>
          <Button onPress={() => {}} icon={ArrowRight} variant="destructive">
            Suscribirse ahora
          </Button>
        </View>

        {/* Legal */}
        <Text style={premiumStyles.legalText}>{LEGAL_TEXT}</Text>

        <View style={premiumStyles.legalLinks}>
          <Pressable>
            <Text style={premiumStyles.legalLink}>TÉRMINOS</Text>
          </Pressable>
          <Pressable>
            <Text style={premiumStyles.legalLink}>PRIVACIDAD</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
