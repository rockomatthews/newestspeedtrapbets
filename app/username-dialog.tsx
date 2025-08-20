"use client";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

export default function UsernameDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { publicKey } = useWallet();
  const [username, setUsername] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setUsername("");
      setError(null);
    }
  }, [open]);

  const handleSave = async () => {
    if (!username.trim()) {
      setError("Username required");
      return;
    }
    if (!publicKey) return;

    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/username", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, publicKey: publicKey.toBase58() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Failed to save username");
      }
      onClose();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Unknown error";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Create your username</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          fullWidth
          margin="dense"
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          error={!!error}
          helperText={error || ""}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button onClick={handleSave} disabled={saving} variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
}
