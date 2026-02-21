import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import type React from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
  contextText: string;
  actionButtons: React.ReactNode;
};

function PersonSearchResultsPopup({ open, onClose, contextText, actionButtons }: Props) {
  return (
    open && (
      <Dialog
        open={open}
        onClose={onClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Aviso</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">{contextText}</DialogContentText>
        </DialogContent>
        <DialogActions>{actionButtons}</DialogActions>
      </Dialog>
    )
  );
}

export default PersonSearchResultsPopup;
