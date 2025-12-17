import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type AuthParams = {
  login: undefined;
  loginWithOTP: undefined;
  forgotPassword: undefined;
  resetPassword: { email?: string };
  changePassword: undefined;
  otpVerify?: {
    email?: string;
    type?: string;
    id?: string;
  };
};

export type HomeParams = {};

export type AuthNavigationProps = NativeStackNavigationProp<AuthParams>;

export type HomeNavigationProps = NativeStackNavigationProp<HomeStackParamList>;
