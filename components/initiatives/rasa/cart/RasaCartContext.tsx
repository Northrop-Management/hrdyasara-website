"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type RasaCartProduct = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  price: number;
};

export type RasaCartItem = RasaCartProduct & {
  quantity: number;
};

type RasaCartSnapshot = {
  items: RasaCartItem[];
  storageError: string | null;
};

type RasaCartContextValue = RasaCartSnapshot & {
  itemCount: number;
  isReady: boolean;
  addItem: (product: RasaCartProduct) => void;
  setItemQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
};

const storageKey = "hrdyasara-rasa-cart";
const emptySnapshot: RasaCartSnapshot = { items: [], storageError: null };
let cartSnapshot: RasaCartSnapshot | null = null;
let hydrationComplete = false;
const cartListeners = new Set<() => void>();
const hydrationListeners = new Set<() => void>();
const RasaCartContext = createContext<RasaCartContextValue | null>(null);

function isCartItem(value: unknown): value is RasaCartItem {
  if (typeof value !== "object" || value === null) return false;

  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    item.id.length > 0 &&
    typeof item.name === "string" &&
    typeof item.image === "string" &&
    item.image.startsWith("/") &&
    !item.image.startsWith("//") &&
    typeof item.imageAlt === "string" &&
    typeof item.description === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    item.quantity <= 99
  );
}

function getCartSnapshot(): RasaCartSnapshot {
  if (typeof window === "undefined") return emptySnapshot;
  if (cartSnapshot) return cartSnapshot;

  try {
    const savedCart = window.localStorage.getItem(storageKey);
    if (!savedCart) {
      cartSnapshot = emptySnapshot;
      return cartSnapshot;
    }

    const parsed: unknown = JSON.parse(savedCart);
    if (!Array.isArray(parsed)) {
      throw new Error("Saved cart data has an invalid format.");
    }

    const items = parsed.filter(isCartItem);
    if (items.length !== parsed.length) {
      throw new Error("Saved cart data has an invalid format.");
    }

    cartSnapshot = { items, storageError: null };
  } catch (error) {
    console.error("Could not load the saved RaSa cart.", error);
    cartSnapshot = {
      items: [],
      storageError: "Your saved cart could not be loaded from this browser.",
    };
  }
  return cartSnapshot;
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);
  return () => {
    cartListeners.delete(listener);
  };
}

function subscribeToHydration(listener: () => void) {
  hydrationListeners.add(listener);
  return () => {
    hydrationListeners.delete(listener);
  };
}

function getServerCartSnapshot() {
  return emptySnapshot;
}

function getHydrationSnapshot() {
  return hydrationComplete;
}

function getServerHydrationSnapshot() {
  return false;
}

function updateCart(items: RasaCartItem[]) {
  let storageError: string | null = null;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  } catch (error) {
    console.error("Could not save the RaSa cart.", error);
    storageError = "Cart changes could not be saved in this browser.";
  }
  cartSnapshot = { items, storageError };
  cartListeners.forEach((listener) => listener());
}

export function RasaCartProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const isReady = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getServerHydrationSnapshot,
  );

  useEffect(() => {
    if (hydrationComplete) return;
    hydrationComplete = true;
    hydrationListeners.forEach((listener) => listener());
  }, []);

  const addItem = useCallback((product: RasaCartProduct) => {
    const currentItems = getCartSnapshot().items;
    const existingItem = currentItems.find((item) => item.id === product.id);
    if (existingItem) {
      if (existingItem.quantity >= 99) return;
      updateCart(
        currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
      return;
    }
    updateCart([...currentItems, { ...product, quantity: 1 }]);
  }, []);

  const setItemQuantity = useCallback((id: string, quantity: number) => {
    const currentItems = getCartSnapshot().items;
    const nextQuantity = Math.min(99, Math.floor(quantity));
    updateCart(
      nextQuantity < 1
        ? currentItems.filter((item) => item.id !== id)
        : currentItems.map((item) =>
            item.id === id ? { ...item, quantity: nextQuantity } : item,
          ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    updateCart(getCartSnapshot().items.filter((item) => item.id !== id));
  }, []);

  const itemCount = snapshot.items.reduce(
    (count, item) => count + item.quantity,
    0,
  );
  const value = useMemo(
    () => ({
      ...snapshot,
      itemCount,
      isReady,
      addItem,
      setItemQuantity,
      removeItem,
    }),
    [addItem, isReady, itemCount, removeItem, setItemQuantity, snapshot],
  );

  return (
    <RasaCartContext.Provider value={value}>{children}</RasaCartContext.Provider>
  );
}

export function useRasaCart() {
  const context = useContext(RasaCartContext);
  if (!context) {
    throw new Error("useRasaCart must be used within a RasaCartProvider.");
  }
  return context;
}
