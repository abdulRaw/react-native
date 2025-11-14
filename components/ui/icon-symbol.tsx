// Cross-pack icon wrapper for Android + web fallbacks.

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolViewProps, SymbolWeight } from 'expo-symbols';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

// Mapping values are prefixed with the icon pack to use:
// - "mi:<name>" => MaterialIcons
// - "mc:<name>" => MaterialCommunityIcons
type IconMapping = Record<SymbolViewProps['name'], string>;

/**
 * Add your SF Symbols to Material Icons / MaterialCommunityIcons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see MaterialCommunityIcons in the [Icons Directory](https://icons.expo.fyi).
 */
const MAPPING = {
  'house.fill': 'mi:home',
  'paperplane.fill': 'mi:send',
  'chevron.left.forwardslash.chevron.right': 'mi:code',
  'chevron.right': 'mi:chevron-right',
  // use MaterialCommunityIcons 'counter' icon for the Counter tab
  counter: 'mc:counter',
  // MaterialIcons for dashboard
  'mi:bar-chart': 'mi:bar-chart',
} as unknown as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  // allow arbitrary string names so we can map to non-SF icons (e.g. MaterialCommunityIcons)
  name: string;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const mapped = MAPPING[name as keyof typeof MAPPING];

  if (!mapped) {
    // Fallback: try MaterialIcons with the raw name
    return <MaterialIcons color={color} size={size} name={String(name) as any} style={style} />;
  }

  const [prefix, iconName] = mapped.split(':');

  if (prefix === 'mc') {
    return <MaterialCommunityIcons color={color} size={size} name={iconName as any} style={style} />;
  }

  // default to MaterialIcons
  return <MaterialIcons color={color} size={size} name={iconName as any} style={style} />;
}
