import {
  Box,
  Drawer,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { eventTypes, type EventTypes } from "../../data/events";

import AlarmIcon from "@mui/icons-material/Alarm";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";
import HotelIcon from "@mui/icons-material/Hotel";
import type { ReactNode } from "react";

type EventTypeMap<T> = Record<EventTypes, T>;

const icons: EventTypeMap<ReactNode> = {
  wakeup: <AlarmIcon />,
  bedtime: <HotelIcon />,
  headache: <PsychologyAltIcon />,
};

const labels: EventTypeMap<string> = {
  wakeup: "Wake up",
  bedtime: "Bedtime",
  headache: "Headache",
};

type AddNewEventMenuProps = {
  isOpen: boolean;
  onClick: (eventType: EventTypes) => void;
  onClose: () => void;
};

export function AddNewEventMenu({
  isOpen,
  onClick,
  onClose,
}: AddNewEventMenuProps) {
  return (
    <Drawer open={isOpen} anchor="right" onClose={onClose}>
      <Box sx={{ width: 250 }} role="presentation">
        {eventTypes.map((t) => (
          <ListItem key={t} disablePadding>
            <ListItemButton onClick={() => onClick(t)}>
              <ListItemIcon>{icons[t]}</ListItemIcon>
              <ListItemText primary={labels[t]} />
            </ListItemButton>
          </ListItem>
        ))}
      </Box>
    </Drawer>
  );
}
