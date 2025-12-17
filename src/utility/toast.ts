import Snackbar from 'react-native-snackbar';

export const Toast = (
  text: string,
  backgroundColor?: string,
  duration: number = 3000,
) => {
  return Snackbar.show({
    text: text,
    backgroundColor: backgroundColor,
    marginBottom: 10,
    duration: duration,
  });
};
