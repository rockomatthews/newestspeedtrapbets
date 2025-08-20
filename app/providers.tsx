"use client";

import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { useMemo } from "react";

// Import default styles for wallet modal
import "@solana/wallet-adapter-react-ui/styles.css";

const theme = createTheme({
  palette: { mode: "dark" },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  const endpoint = process.env.NEXT_PUBLIC_SOLANA_RPC || "https://api.mainnet-beta.solana.com";

  // Using no preconfigured wallets; users will use Wallet Standard / browser extensions
  const wallets = useMemo(() => [], []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect>
          <WalletModalProvider>{children}</WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </ThemeProvider>
  );
}
