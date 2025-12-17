import { View, Text } from 'react-native';
import React from 'react';
import { styles } from './login.style';

const Login = () => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 14, color: '#fff' }}>Login</Text>
    </View>
  );
};

export default Login;
