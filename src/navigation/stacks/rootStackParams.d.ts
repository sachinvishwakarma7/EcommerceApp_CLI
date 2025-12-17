import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParams = {
  addInterestInRegister: undefined;
  login: undefined;
  register: undefined;
  withoutRegister: undefined;
  home: undefined;
  startScreen: undefined;
  jobListing: {
    type?: string;
    data?: {
      search: string;
      location: string;
      experience: string;
    };
  };
  grantsListing: undefined;
  proposalsListing: undefined;
  coursesListing: undefined;
  followShipListing: undefined;
  profile: undefined;
  impactArticles: undefined;
  latestVideos: undefined;
  blogs: undefined;
  reports: undefined;
  bottomTab: BottomParams;
  forgotPassword: undefined;
  loginWithOTP?: { email: string };
  resetPassword: { type?: string; email?: string; id?: string };
  otpVerify?: {
    isEmail?: boolean;
    email?: string;
    type?: string;
    id?: string;
  };
  resetPassword: { id: string; password: string };
  jobDetails: { slug: string; jobId: string };
  grantsDetails: { slug: string };
  proposalDetails: { slug: string };
  courseDetails: { slug: string };
  fellowshipDetails: { slug: string };
  drawer: NavigatorScreenParams<DrawerParamList>;
  recruiterAppDrawer: NavigatorScreenParams<RecruiterDrawerParamList>;
  termsAndConditions: undefined;
  privacyPolicy: undefined;
  personalDetails: { jobId?: string } | undefined;
  educationalDetails: { jobId?: string } | undefined;
  workExperience: { jobId?: string } | undefined;
  coverLetterAndSkills: { jobId?: string } | undefined;
  documents: { jobId?: string } | undefined;
  appliedJobs: undefined;
  savedJobs: undefined;
  recommendedJobs: undefined;
  savedCoursesFellowships: undefined;
  savedGrantsProposals: undefined;
  articleDetails: { slug: string; type: 'Article' | 'Video' | 'Blog' };
  changePassword: undefined;
  settings: undefined;
  feedback: undefined;
  rateUs: undefined;
  videoDetail: undefined;
  savedProposalsCard: undefined;
  personalDetails:
    | {
        jobId?: string | undefined;
        isFresher?: boolean;
      }
    | undefined;
  educationalDetails:
    | {
        jobId?: string | undefined;
        isFresher?: boolean;
      }
    | undefined;
  workExperience:
    | {
        jobId?: string | undefined;
      }
    | undefined;
  coverLetterAndSkills:
    | {
        jobId?: string | undefined;
      }
    | undefined;
  documents:
    | {
        jobId?: string | undefined;
      }
    | undefined;
  // recruiter
  recruiterLogin: undefined;
  recruiterRegister: undefined;
  recruiterHome: undefined;
  recruiterApplication: undefined;
  recruiterProfile: { id: string,name: string };
  recruiterMyJobs: undefined;
  recruiterProfileCompletion: undefined;
  recruiterFeedback: undefined;
  recruiterContactUs: undefined;
  recruiterForgot: undefined;
  recruiterOtpVerify: {
    isEmail?: boolean;
    email?: string;
    type?: string;
    id?: string;
  };
  recruiterLoginWithOTP: undefined;
  recruiterResetPassword: {
    id?: string;
    type?: string;
    email?: string;
  };
  notifications: undefined;
  preview: undefined;
  recruiterNotifications: undefined;
   recruiterPostJob: undefined;
};

export type DrawerParamList = {
  bottomTab: NavigatorScreenParams<BottomParams>;
};

type RootNavigationProps = NativeStackNavigationProp<RootStackParams>;

export type BottomParams = {
  home: undefined;
  layer: undefined;
  work: undefined;
  profile: undefined;
};

export type RecruiterDrawerParamList = {
  recruiterBottomTab: NavigatorScreenParams<RecruiterBottomTabParams>;
};

export type RecruiterBottomTabParams = {
  recruiterHome: undefined;
  recruiterMyJobs: undefined;
  recruiterApplications: undefined;
  recruiterProfile: undefined;
  recruiterPostJob: undefined;
};

export type BottomNavigationProps = BottomTabNavigationProp<BottomParams>;
