import { View, Pressable } from 'react-native';
import { Text } from '@stay/ui';
import { createPremiumStyles } from '@stay/styles';
import { useThemedStyles, useTheme } from '@stay/theme';
import { Check } from 'lucide-react-native';

type PricingBenefit = {
  id: string;
  text: string;
};

type PricingCardProps = {
  title: string;
  amount: string;
  period: string;
  badge?: string;
  benefits: PricingBenefit[];
  isActive: boolean;
  onPress?: () => void;
};

export default function PricingCard({
  title,
  amount,
  period,
  badge,
  benefits,
  isActive,
  onPress,
}: PricingCardProps) {
  const premiumStyles = useThemedStyles(createPremiumStyles);
  const { palette } = useTheme();
  return (
    <Pressable
      style={[premiumStyles.pricingCard, isActive && premiumStyles.pricingCardActive]}
      onPress={onPress}
    >
      {/* Header: title + badge */}
      <View style={premiumStyles.pricingCardHeader}>
        <Text style={premiumStyles.pricingCardTitle}>{title}</Text>
        {badge && (
          <View style={premiumStyles.pricingCardBadge}>
            <Text style={premiumStyles.pricingCardBadgeText}>{badge}</Text>
          </View>
        )}
      </View>

      {/* Price */}
      <View style={premiumStyles.pricingCardPrice}>
        <Text style={premiumStyles.pricingCardAmount}>{amount}</Text>
        <Text style={premiumStyles.pricingCardPeriod}>{period}</Text>
      </View>

      {/* Benefits list */}
      {benefits.length > 0 && (
        <View style={premiumStyles.pricingBenefits}>
          {benefits.map((benefit) => (
            <View key={benefit.id} style={premiumStyles.pricingBenefitRow}>
              <Check size={16} color={palette.colors.tertiary} />
              <Text style={premiumStyles.pricingBenefitText}>{benefit.text}</Text>
            </View>
          ))}
        </View>
      )}
    </Pressable>
  );
}
