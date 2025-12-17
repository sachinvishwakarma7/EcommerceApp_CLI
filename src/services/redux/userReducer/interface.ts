export interface UserReducerState {
  userData: UserDataProps | undefined;
  isLogin: boolean;
  token: string | undefined;
  recruiterData?: any;
  recruiterToken?: string;
  isRecruiterLogin: boolean;
}
export interface UserDataProps {
  email: string;
  id: string;
  name: string;
}
