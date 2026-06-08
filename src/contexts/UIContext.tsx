import React, { createContext, useContext, useState, useCallback } from 'react';

interface UIContextType {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickViewProduct: string | null;
  setQuickViewProduct: (id: string | null) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  megaMenuOpen: boolean;
  setMegaMenuOpen: (open: boolean) => void;
  closeAll: () => void;
}

const UIContext = createContext<UIContextType | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const closeAll = useCallback(() => {
    setCartOpen(false);
    setQuickViewProduct(null);
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  }, []);

  const handleSetCartOpen = useCallback((open: boolean) => {
    if (open) {
      setQuickViewProduct(null);
      setMobileMenuOpen(false);
      setMegaMenuOpen(false);
    }
    setCartOpen(open);
  }, []);

  const handleSetQuickView = useCallback((id: string | null) => {
    if (id) {
      setCartOpen(false);
      setMobileMenuOpen(false);
      setMegaMenuOpen(false);
    }
    setQuickViewProduct(id);
  }, []);

  const handleSetMobileMenu = useCallback((open: boolean) => {
    if (open) {
      setCartOpen(false);
      setQuickViewProduct(null);
      setMegaMenuOpen(false);
    }
    setMobileMenuOpen(open);
  }, []);

  const handleSetMegaMenu = useCallback((open: boolean) => {
    if (open) {
      setCartOpen(false);
      setQuickViewProduct(null);
      setMobileMenuOpen(false);
    }
    setMegaMenuOpen(open);
  }, []);

  return (
    <UIContext.Provider
      value={{
        cartOpen,
        setCartOpen: handleSetCartOpen,
        quickViewProduct,
        setQuickViewProduct: handleSetQuickView,
        mobileMenuOpen,
        setMobileMenuOpen: handleSetMobileMenu,
        megaMenuOpen,
        setMegaMenuOpen: handleSetMegaMenu,
        closeAll,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI must be used within UIProvider');
  return context;
}
