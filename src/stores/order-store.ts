import { create } from "zustand";
import type { OrderSide, OrderType } from "@/lib/types";

interface DraftOrder {
  price: number;
  quantity: number;
  side: OrderSide;
  type: OrderType;
}

interface OrderState {
  draft: DraftOrder;
  updateDraft: (draft: Partial<DraftOrder>) => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  draft: {
    price: 43520,
    quantity: 0.12,
    side: "buy",
    type: "limit"
  },
  updateDraft: (draft) =>
    set((state) => ({
      draft: {
        ...state.draft,
        ...draft
      }
    }))
}));

