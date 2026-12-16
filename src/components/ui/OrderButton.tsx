import type { Href } from 'expo-router';
import { RESTAURANT_INFO } from '@/data/restaurant';
import { ActionButton } from './ActionButton';

export function OrderButton() {
  return (
    <ActionButton
      label={`Commander au ${RESTAURANT_INFO.phone.replaceAll(' ', '\u00a0')}`}
      href={RESTAURANT_INFO.phoneHref as Href}
    />
  );
}
