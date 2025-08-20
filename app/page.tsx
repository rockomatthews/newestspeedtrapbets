"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";

export default function Home() {
  const { setVisible } = useWalletModal();
  return (
    <Box position="relative" minHeight="calc(100dvh - 64px)" display="flex" alignItems="center" justifyContent="center">
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }}
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>
      <Button variant="contained" size="large" sx={{ zIndex: 1 }} onClick={() => setVisible(true)}>
        Connect Wallet
      </Button>
    </Box>
  );
}
