import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LibraryScreen } from './src/features/library/LibraryScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <LibraryScreen />
    </SafeAreaProvider>
  );
}
