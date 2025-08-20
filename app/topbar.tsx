"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Image from "next/image";
import Link from "next/link";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useWallet } from "@solana/wallet-adapter-react";
import UsernameDialog from "./username-dialog";
import { useState } from "react";

export default function TopBar() {
  const { setVisible } = useWalletModal();
  const { connected, publicKey } = useWallet();
  const [openUsername, setOpenUsername] = useState(false);

  const handleConnect = () => setVisible(true);

  const handlePostConnect = () => {
    if (connected) setOpenUsername(true);
  };

  return (
    <AppBar position="sticky" color="transparent" elevation={0}>
      <Toolbar>
        <Box display="flex" alignItems="center" gap={1}>
          <Link href="/">
            <Image src="/logo.svg" alt="Speed Trap Racing" width={36} height={36} />
          </Link>
          <Typography variant="h6">Speed Trap Racing</Typography>
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        {!connected ? (
          <Button variant="contained" onClick={handleConnect}>
            Connect Wallet
          </Button>
        ) : (
          <Button variant="outlined" onClick={handlePostConnect}>
            {publicKey?.toBase58().slice(0, 4)}...{publicKey?.toBase58().slice(-4)}
          </Button>
        )}
      </Toolbar>
      <UsernameDialog open={openUsername} onClose={() => setOpenUsername(false)} />
    </AppBar>
  );
}
