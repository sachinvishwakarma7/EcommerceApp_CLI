import { color } from '@theme';
import { StyleSheet } from 'react-native';

export const defaultStyles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageContainer: {
    flex: 1,
    backgroundColor: color.white,
  },
  block: {
    marginHorizontal: 20,
    padding: 14,
    backgroundColor: color.white,
    borderRadius: 16,
    gap: 20,
  },
  flex: {
    flex: 1,
  },
  centerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  centeredView: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  paddingHorizontal: {
    paddingHorizontal: 20,
  },
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: color.white,
    paddingBottom: 40,
  },
});
