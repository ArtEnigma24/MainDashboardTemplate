import { useState } from "react";
import { cardsValues } from "./Constant";

type CardItem = typeof cardsValues[number];

export const useCardModal = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<CardItem | null>(null);

  const handleOpen = (item: CardItem) => {
    setSelected(item);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelected(null);
  };

  return { open, selected, handleOpen, handleClose };
};
