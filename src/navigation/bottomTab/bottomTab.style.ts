import { color, font } from '@theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  bottomSheetIndicator: {
    width: 50,
    height: 5,
    backgroundColor: color.white,
    alignSelf: 'center',
    borderRadius: 3,
    marginBottom: 30,
  },
  bottomSheetContent: {
    paddingBottom: 20,
  },
  bottomSheetButton: {
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomSheetButtonText: {
    fontSize: 14,
    color: color.white,
    fontFamily: font.PoppinsSemiBold,
    marginLeft: 10,
  },
  titleStyle: {
    fontSize: 12,
    color: color.white,
    fontFamily: font.PoppinsRegular,
    marginLeft: 10,
  },
});

export default styles;
