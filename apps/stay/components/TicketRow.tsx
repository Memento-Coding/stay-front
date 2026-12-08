import { View, Image, ImageSourcePropType } from 'react-native';
import { Text } from '@stay/ui';
import { createSupportStyles, type SupportStyles } from '@stay/styles';
import { useThemedStyles } from '@stay/theme';
import { TicketSeverity } from '../utils/support/mockData';

type TicketRowProps = {
  name: string;
  avatar: ImageSourcePropType;
  severity: TicketSeverity;
  title: string;
  excerpt: string;
  time: string;
};

const SEVERITY_LABELS: Record<TicketSeverity, string> = {
  high: 'ALTA',
  medium: 'MEDIA',
  low: 'BAJA',
};

function getBadgeStyle(supportStyles: SupportStyles, severity: TicketSeverity) {
  switch (severity) {
    case 'high':
      return supportStyles.ticketBadgeHigh;
    case 'medium':
      return supportStyles.ticketBadgeMedium;
    case 'low':
      return supportStyles.ticketBadgeLow;
  }
}

function getBadgeTextStyle(supportStyles: SupportStyles, severity: TicketSeverity) {
  // Medium and low badges have dark text
  if (severity === 'medium' || severity === 'low') {
    return supportStyles.ticketBadgeTextDark;
  }
  return undefined;
}

export default function TicketRow({ name, avatar, severity, title, excerpt, time }: TicketRowProps) {
  const supportStyles = useThemedStyles(createSupportStyles);
  return (
    <View style={supportStyles.ticketRow}>
      <Image source={avatar} style={supportStyles.ticketAvatar} />
      <View style={supportStyles.ticketContent}>
        <View style={supportStyles.ticketHeader}>
          <Text style={supportStyles.ticketName}>{name}</Text>
          <View style={[supportStyles.ticketBadge, getBadgeStyle(supportStyles, severity)]}>
            <Text style={[supportStyles.ticketBadgeText, getBadgeTextStyle(supportStyles, severity)]}>
              {SEVERITY_LABELS[severity]}
            </Text>
          </View>
        </View>
        <Text style={supportStyles.ticketTitle}>{title}</Text>
        <Text style={supportStyles.ticketExcerpt} numberOfLines={2}>
          {excerpt}
        </Text>
        <Text style={supportStyles.ticketTime}>{time}</Text>
      </View>
    </View>
  );
}
