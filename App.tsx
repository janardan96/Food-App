import '@unistyles/unistyles';
import Navigation from '@navigation/Navigation';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistore, store } from '@states/store';
function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistore}>
        <Navigation />
      </PersistGate>
    </Provider>
  );

  // return <Navigation />;
}

export default App;
