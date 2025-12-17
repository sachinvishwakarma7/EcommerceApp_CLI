import Route from '@navigation/index';
import { persistedStore, store } from '@redux/store';
import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistedStore}>
        <Route />
      </PersistGate>
    </Provider>
  );
};

export default App;
