import { createAction, createSlice } from '@reduxjs/toolkit';
import { UserReducerState } from './interface';

const initialState: UserReducerState = {
  userData: undefined,
  isLogin: false,
  token: undefined,
  isRecruiterLogin: false,
  recruiterData: undefined,
  recruiterToken: undefined,
};
export const clearAction = createAction('clear');
const UserData = createSlice({
  name: 'users',
  initialState,
  reducers: {
    loginSuccess: (state: UserReducerState, action: { payload: any }) => {
      return {
        ...state,
        token: action.payload.token ?? '',
        isLogin: true,
        userData: action.payload,
      };
    },

    recruiterLogin: (state, action: { payload: any }) => {
      return {
        ...state,
        recruiterToken: action.payload.token ?? '',
        isRecruiterLogin: true,
        recruiterData: action.payload,
      };
    },

    logout: () => {
      return {
        userData: undefined,
        isLogin: false,
        token: undefined,
        recruiterData: undefined,
        recruiterToken: undefined,
        isRecruiterLogin: false,
      };
    },
  },
});

export const { loginSuccess, logout, recruiterLogin } = UserData.actions;

export default UserData.reducer;
