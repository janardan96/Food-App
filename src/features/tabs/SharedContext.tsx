import { createContext, ReactNode, useContext } from 'react';
import {
  SharedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface SharedStateContextType {
  scrollY: SharedValue<number>;
  scrollYGlobal: SharedValue<number>;
  scrollToTop: () => void;
}

const SharedStateContext = createContext<SharedStateContextType | undefined>(
  undefined,
);

export const SharedStateProvider = ({ children }: { children: ReactNode }) => {
  const scrollY = useSharedValue(0);
  const scrollYGlobal = useSharedValue(0);
  const scrollToTop = () => {
    scrollY.value = withTiming(0, { duration: 300 });
    scrollYGlobal.value = withTiming(0, { duration: 300 });
  };

  return (
    <SharedStateContext.Provider
      value={{ scrollY, scrollToTop, scrollYGlobal }}
    >
      {children}
    </SharedStateContext.Provider>
  );
};

export const useSharedState = () => {
  const context = useContext(SharedStateContext);

  if (context === undefined) {
    throw new Error('useShareState must be used within a SharedStateProvider');
  }

  return context;
};
