import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { OrderProvider } from './contexts/OrderContext';
import AppWithBackend from './AppWithBackend';

function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <AppWithBackend />
      </OrderProvider>
    </AuthProvider>
  );
}

export default App;