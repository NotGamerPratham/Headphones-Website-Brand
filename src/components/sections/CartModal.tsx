"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCartStore } from "@/store";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { HeadphonesIllustration } from "@/components/shared/HeadphonesIllustration";

export function CartModal() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart } = useCartStore();

  const total = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.div
            className="fixed right-0 top-0 bottom-0 z-70 w-full max-w-md bg-black/95 backdrop-blur-2xl border-l border-white/10 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">Cart ({items.length})</span>
              </div>
              <button
                onClick={closeCart}
                className="p-1 text-white/30 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-12 h-12 text-white/10 mb-4" />
                  <p className="text-sm text-white/30">Your cart is empty</p>
                  <p className="text-xs text-white/20 mt-1">Add some headphones to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={item.productId + item.color}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/2 border border-white/5"
                      >
                        <div className="w-16 h-16 rounded-lg bg-zinc-900 shrink-0 flex items-center justify-center p-3">
                          <HeadphonesIllustration className="w-full h-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{product.name}</p>
                          <p className="text-xs text-white/30">{item.color}</p>
                          <p className="text-sm font-medium text-gradient-gold mt-1">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm text-white w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                          <button
                            onClick={() => removeItem(item.productId, item.color)}
                            className="p-1 text-white/20 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/40">Subtotal</span>
                  <span className="text-lg font-bold text-white">{formatPrice(total)}</span>
                </div>
                <p className="text-xs text-white/20">Free shipping on all orders</p>
                <Button variant="primary" size="lg" className="w-full rounded-xl">
                  Checkout
                </Button>
                <button
                  onClick={clearCart}
                  className="w-full text-center text-xs text-white/20 hover:text-white/40 transition-colors"
                >
                  Clear cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
