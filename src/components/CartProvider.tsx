"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { products, type CartLineInput } from "@/lib/products";

type CartContextValue = {
  lines: CartLineInput[];
  itemCount: number;
  isReady: boolean;
  addItem: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  hydrateCart: (lines: CartLineInput[]) => void;
};

const cartStorageKey = "forge-supply-cart";
const cartChangeEvent = "forge-supply-cart-change";
const CartContext = createContext<CartContextValue | null>(null);
const emptyCart: CartLineInput[] = [];
const validProductIds = new Set(products.map((product) => product.id));
let cachedRawCart = "";
let cachedCartLines: CartLineInput[] = emptyCart;

function normalizeLines(lines: CartLineInput[]) {
  const quantities = new Map<string, number>();

  for (const line of lines) {
    const quantity = Math.max(0, Math.min(10, Math.floor(line.quantity || 0)));

    if (quantity > 0 && validProductIds.has(line.productId)) {
      quantities.set(
        line.productId,
        (quantities.get(line.productId) ?? 0) + quantity,
      );
    }
  }

  return Array.from(quantities.entries()).map(([productId, quantity]) => ({
    productId,
    quantity: Math.min(10, quantity),
  }));
}

function readCart() {
  if (typeof window === "undefined") {
    return emptyCart;
  }

  try {
    const storedCart = window.localStorage.getItem(cartStorageKey) ?? "";

    if (storedCart === cachedRawCart) {
      return cachedCartLines;
    }

    cachedRawCart = storedCart;
    cachedCartLines = storedCart
      ? normalizeLines(JSON.parse(storedCart) as CartLineInput[])
      : emptyCart;

    return cachedCartLines;
  } catch {
    cachedRawCart = "";
    cachedCartLines = emptyCart;
    return cachedCartLines;
  }
}

function writeCart(lines: CartLineInput[]) {
  const nextLines = normalizeLines(lines);
  const nextRawCart = JSON.stringify(nextLines);

  cachedRawCart = nextRawCart;
  cachedCartLines = nextLines.length > 0 ? nextLines : emptyCart;
  window.localStorage.setItem(cartStorageKey, nextRawCart);
  window.dispatchEvent(new Event(cartChangeEvent));
}

function subscribeCart(callback: () => void) {
  window.addEventListener(cartChangeEvent, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(cartChangeEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot() {
  return emptyCart;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribeCart, readCart, getServerSnapshot);

  const updateCart = useCallback((updater: (lines: CartLineInput[]) => CartLineInput[]) => {
    writeCart(updater(readCart()));
  }, []);

  const addItem = useCallback(
    (productId: string, quantity = 1) => {
      updateCart((currentLines) => {
        const existingLine = currentLines.find((line) => line.productId === productId);
        const nextQuantity = (existingLine?.quantity ?? 0) + quantity;
        const nextLines = existingLine
          ? currentLines.map((line) =>
              line.productId === productId
                ? { ...line, quantity: Math.min(10, nextQuantity) }
                : line,
            )
          : [...currentLines, { productId, quantity: Math.min(10, quantity) }];

        return normalizeLines(nextLines);
      });
    },
    [updateCart],
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number) => {
      updateCart((currentLines) =>
        normalizeLines(
          currentLines.map((line) =>
            line.productId === productId ? { ...line, quantity } : line,
          ),
        ),
      );
    },
    [updateCart],
  );

  const removeItem = useCallback(
    (productId: string) => {
      updateCart((currentLines) =>
        currentLines.filter((line) => line.productId !== productId),
      );
    },
    [updateCart],
  );

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const hydrateCart = useCallback((nextLines: CartLineInput[]) => {
    writeCart(nextLines);
  }, []);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  const value = useMemo(
    () => ({
      lines,
      itemCount,
      isReady: true,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      hydrateCart,
    }),
    [addItem, clearCart, hydrateCart, itemCount, lines, removeItem, setQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}
