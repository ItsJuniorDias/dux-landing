import { useState } from "react";
import { Link } from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import ProductShot from "@/components/ProductShot";
import Rating from "@/components/ui/Rating";
import { Badge, LinePill } from "@/components/ui/Badge";

import { HeartIcon, PlusIcon, CheckIcon } from "@/components/icons";

import { categoryByKey } from "@/data/products";

import { formatBRL, discountPercent } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { fadeUpItem, spring } from "@/lib/motion";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  const cat = categoryByKey[product.line] || {};
  const discount = discountPercent(product.price, product.compareAtPrice);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);

  const topBadge = product.badges?.[0];

  function quickAdd(e) {
    e.preventDefault();
    addItem({
      id: product.id,
      kind: "product",
      slug: product.slug,
      name: product.name,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      line: product.line,
      shape: product.shape,
      weight: product.weight,
      flavor: product.flavors?.[0] || null,
      qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <motion.article
      layout
      variants={fadeUpItem}
      whileHover="hover"
      className="group relative"
    >
      <Link
        to={`/produto/${product.slug}`}
        className="block overflow-hidden rounded-2xl border border-bone-100/[0.07] bg-ink-800 shadow-soft transition-shadow duration-300 hover:border-bone-100/[0.12] hover:shadow-lifted"
      >
        {/* Imagem */}
        <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
          {/* Badges */}
          <div className="absolute left-3 top-3 z-10 flex flex-col items-start gap-1.5">
            {discount > 0 && <Badge tone="sale">-{discount}%</Badge>}

            {topBadge && topBadge !== "Mais vendido" && discount === 0 && (
              <Badge tone="ink">{topBadge}</Badge>
            )}
            {topBadge === "Mais vendido" && (
              <Badge tone="vital">Mais vendido</Badge>
            )}
          </div>

          {/* Wishlist */}
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              setWished((w) => !w);
            }}
            whileTap={{ scale: 0.8 }}
            aria-label={
              wished ? "Remover dos favoritos" : "Adicionar aos favoritos"
            }
            aria-pressed={wished}
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-ink-700/70 text-bone-100 backdrop-blur transition-colors hover:bg-ink-700"
          >
            <motion.span
              key={wished ? "on" : "off"}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={spring}
            >
              <HeartIcon
                size={17}
                filled={wished}
                className={wished ? "text-sale" : ""}
              />
            </motion.span>
          </motion.button>

          {/* A embalagem escala suavemente no hover do card */}
          <motion.div
            variants={{ hover: { scale: 1.05 } }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <ProductShot product={product} className="h-full w-full" />
          </motion.div>
        </div>

        {/* Conteúdo */}
        <div className="flex flex-col gap-2 p-4">
          <LinePill accent={cat.accent} label={cat.label} />

          <h3 className="font-display text-[1.05rem] font-bold leading-tight text-bone-100">
            {product.name}
          </h3>

          <p className="line-clamp-1 text-sm text-muted">{product.tagline}</p>

          <Rating
            value={product.rating}
            count={product.reviewCount}
            className="mt-0.5"
          />

          <div className="mt-2 flex items-end justify-between gap-2">
            <div className="min-w-0">
              {product.compareAtPrice && (
                <span className="block text-xs text-muted line-through">
                  {formatBRL(product.compareAtPrice)}
                </span>
              )}
              <span className="font-display text-xl font-bold text-bone-100">
                {formatBRL(product.price)}
              </span>
              <span className="block font-mono text-[0.68rem] text-muted">
                ou 3x de {formatBRL(product.price / 3)}
              </span>
            </div>

            <motion.button
              onClick={quickAdd}
              whileTap={{ scale: 0.88 }}
              aria-label={`Adicionar ${product.name} ao carrinho`}
              className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-200 ${
                added
                  ? "bg-success text-white"
                  : "bg-ink text-bone-50 hover:bg-vital hover:text-bone-100"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={added ? "check" : "plus"}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  {added ? <CheckIcon size={19} /> : <PlusIcon size={19} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
