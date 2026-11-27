import { colorLight } from '@clickco/design-tokens';
import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Public configuration only. Anything EXPO_PUBLIC_* is inlined into the bundle, so it must
 * never hold a secret. EXPO_PUBLIC_API_URL defaults to the local API (see src/shared/config.ts).
 * Android emulator: EXPO_PUBLIC_API_URL=http://10.0.2.2:4000 · a device: your machine's LAN IP.
 */
/**
 * Store builds (EAS profile "production") must talk to Clickco over https: the default in
 * src/shared/config.ts is localhost for development only (audit Client L2, as Pro's L5 check).
 */
function assertReleaseUrls(): void {
  if (process.env.EAS_BUILD_PROFILE !== 'production') return;
  for (const name of ['EXPO_PUBLIC_API_URL']) {
    const value = process.env[name];
    if (!value?.startsWith('https://')) {
      throw new Error(`${name} must be an https URL for a production build`);
    }
  }
}

export default ({ config }: ConfigContext): ExpoConfig => {
  assertReleaseUrls();
  return appConfig(config);
};

const appConfig = (config: ConfigContext['config']): ExpoConfig => ({
  ...config,
  name: 'Clickco',
  slug: 'clickco-client',
  extra: { eas: { projectId: 'f51a0b3b-0445-4042-afbb-4a3699a5ce1e' } },
  scheme: 'clickco',
  version: '0.1.0',
  orientation: 'portrait',
  // White theme (ADR-0017): light system chrome, dark status-bar content, white root view.
  userInterfaceStyle: 'light',
  backgroundColor: colorLight.surface.base,
  ios: {
    bundleIdentifier: 'in.clickco.client',
    supportsTablet: false,
  },
  android: {
    package: 'in.clickco.client',
    // The MMKV store holds the session; keep it out of Android Auto Backup.
    allowBackup: false,
  },
  web: {
    bundler: 'metro',
    // Single-page output: the app is session-gated, and MMKV's web backend needs a browser.
    output: 'single',
    backgroundColor: colorLight.surface.base,
  },
  plugins: [
    'expo-router',
    [
      'expo-secure-store',
      {
        // The MMKV key is read without biometrics: no Face ID usage string (ADR-0025 D7).
        faceIDPermission: false,
        // Default, kept explicit: backup and device-transfer rules carry shared preferences only,
        // never SecureStore's entries or the MMKV files.
        configureAndroidBackup: true,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    tsconfigPaths: true,
  },
});
