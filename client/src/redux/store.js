import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from './authSlice.js';
import ticketReducer from './ticketSlice.js';
import dashboardReducer from './dashboardSlice.js';

const persistConfig = {
  key: 'helpdesk-lite',
  storage,
  whitelist: ['auth'],
};

const rootReducer = {
  auth: authReducer,
  tickets: ticketReducer,
  dashboard: dashboardReducer,
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user', 'token'],
};

const persistedReducer = {
  ...rootReducer,
  auth: persistReducer(authPersistConfig, authReducer),
};

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
});

const persistor = persistStore(store);

export { store, persistor };
