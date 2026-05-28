import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  // Unique app identifier — reverse domain format
  appId: "com.butai.store",
  appName: "Butai",

  // Next.js static export output directory
  webDir: "out",

  server: {
    androidScheme: "https",
    // Uncomment the line below during development to use live Vercel:
    // url: "https://butai-ten.vercel.app",
    // cleartext: false,
  },

  android: {
    // Allow mixed content (optional, only if needed)
    allowMixedContent: false,
    // Background color while app loads
    backgroundColor: "#0A0000",
  },

  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#0A0000",
      androidSplashResourceName: "splash",
      showSpinner: false,
    },
    StatusBar: {
      style: "Dark",
      backgroundColor: "#0A0000",
    },
  },
};

export default config;
