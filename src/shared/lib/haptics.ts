import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const enabled = Platform.OS === 'ios' || Platform.OS === 'android';

export function tapLight() {
  if (enabled) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

export function tapMedium() {
  if (enabled) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}

export function tapRigid() {
  if (enabled) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
}

export function selection() {
  if (enabled) void Haptics.selectionAsync();
}

export function notifySuccess() {
  if (enabled) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

export function notifyWarning() {
  if (enabled) void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
}
