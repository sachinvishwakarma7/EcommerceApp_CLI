import moment from 'moment';
import { Platform } from 'react-native';

const behavior =
  Platform.OS === 'ios'
    ? 'padding'
    : Platform.Version == 35
    ? 'padding'
    : undefined;

export { behavior };

export const isWithinPinnedDate = (date: string) => {
  const fifteenDaysAgo = moment().subtract(15, 'days');
  const now = moment();
  const isTrue = moment(date).isBetween(fifteenDaysAgo, now, 'day', '[]');
  return isTrue;
};
