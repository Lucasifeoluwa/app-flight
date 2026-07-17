/* eslint-disable react-hooks/refs */

'use client';

import { AppProgressProvider } from '@bprogress/next';
import { MotionConfig } from 'motion/react';
import { PropsWithChildren, useRef } from 'react';
import { Provider } from 'react-redux';
import { Persistor, persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';

import { Toaster } from '@/components/ui/sonner';

import { AppStore, makeStore } from '@/store';

const Providers = ({ children }: PropsWithChildren) => {
  const storeRef = useRef<AppStore>(null);
  const persistorRef = useRef<Persistor>({} as Persistor);
  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore();
    persistorRef.current = persistStore(storeRef.current);
  }

  return (
    <Provider store={storeRef.current}>
      <AppProgressProvider
        height='2px'
        color='#1F513C'
        options={{ showSpinner: false }}
        shallowRouting
      >
        <PersistGate loading={null} persistor={persistorRef.current} />
        <MotionConfig reducedMotion='user'>{children}</MotionConfig>
        <Toaster />
      </AppProgressProvider>
    </Provider>
  );
};

export default Providers;
