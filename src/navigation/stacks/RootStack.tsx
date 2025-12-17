import { useAppSelector } from '@hooks/useRedux';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParams } from './rootStackParams';
import { Login } from '../../screens';

const Stack = createNativeStackNavigator<RootStackParams>();

const RootStack = () => {
  const { token, recruiterToken, isRecruiterLogin } = useAppSelector(
    state => state.userReducer,
  );

  return (
    <Stack.Navigator
      initialRouteName={'login'}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="login" component={Login} />
    </Stack.Navigator>
  );
};

export default RootStack;
