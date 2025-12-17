// import { CustomBottomTab } from '@components';
// import { BottomParams } from '@navigation/stacks/rootStackParams';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Home from '@screens/home/home/Home';
// import Layer from '@screens/home/layer/Layer';
// import Profile from '@screens/home/profile/Profile';
// import Work from '@screens/home/work/Work';
// import React from 'react';
// import useBottomTab from './useBottomTab';

// const BottomTab = () => {
//   const Tab = createBottomTabNavigator<BottomParams>();
//   const {} = useBottomTab();

//   return (
//     <>
//       <Tab.Navigator
//         initialRouteName="home"
//         screenOptions={{
//           headerShown: false,
//         }}
//         tabBar={props => <CustomBottomTab {...props} />}
//       >
//         <Tab.Screen
//           options={{ tabBarLabel: 'Home' }}
//           name={'home'}
//           component={Home}
//         />
//         <Tab.Screen
//           options={{ tabBarLabel: 'Opportunities' }}
//           name={'layer'}
//           component={Layer}
//         />
//         <Tab.Screen
//           options={{ tabBarLabel: 'Impact Digest' }}
//           name={'work'}
//           component={Work}
//         />
//         <Tab.Screen
//           options={{ tabBarLabel: 'Dashboard' }}
//           name={'profile'}
//           component={Profile}
//         />
//       </Tab.Navigator>
//     </>
//   );
// };

// export default BottomTab;
