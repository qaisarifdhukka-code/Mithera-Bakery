import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { addToCart, parsePrice, getWhatsAppBuyNowUrl } from '../../store/cart';

export interface ProductVariant {
  weight: string;
  price: string;
}

interface ProductActionsProps {
  product: {
    id: number;
    name: string;
    price: string;
    image: string;
    weight: string;
    variants?: ProductVariant[];
  };
}

export default function ProductActions({ product }: ProductActionsProps) {
  const variants: ProductVariant[] =
    product.variants && product.variants.length > 0
      ? product.variants
      : [{ weight: product.weight || '500 g', price: product.price }];

  const defaultIndex = Math.max(
    0,
    variants.findIndex(
      (v) => v.weight?.toLowerCase() === product.weight?.toLowerCase()
    )
  );

  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const activeVariant = variants[selectedIndex] || variants[0];
  const activePrice = activeVariant?.price || product.price;
  const activeWeight = activeVariant?.weight || product.weight || '500 g';

  const handleDecrease = () => {
    if (quantity > 1) setQuantity((q) => q - 1);
  };

  const handleIncrease = () => {
    setQuantity((q) => q + 1);
  };

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: parsePrice(activePrice),
      quantity,
      weight: activeWeight,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);

    import('../../store/toast').then(({ addToast }) => {
      addToast(`${quantity}x ${product.name} (${activeWeight}) added to cart!`);
    });
  };

  const handleBuyNow = () => {
    const url = getWhatsAppBuyNowUrl({
      id: product.id,
      name: product.name,
      price: parsePrice(activePrice),
      quantity,
      weight: activeWeight,
      image: product.image,
    });
    window.open(url, '_blank');
  };

  return (
    <div>
      {/* Price Display */}
      <div className="flex items-baseline gap-3 mt-2 mb-4">
        <p className="font-heading text-[30px] lg:text-[34px] text-[#3A241A] font-semibold">
          {activePrice}
        </p>
        <span className="font-body text-[12px] text-text-muted">Inclusive of all taxes</span>
      </div>

      <div className="h-px w-full bg-brand-dark/10 my-4"></div>

      {/* Weight / Pack Size Selector */}
      <div className="mb-6">
        <h3 className="font-body text-[13px] font-semibold text-brand-dark mb-2.5 uppercase tracking-wider">
          Weight / Size
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {variants.map((variant, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={`${variant.weight}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`px-4 py-2 rounded-lg font-body text-[13px] font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'border-2 border-brand-dark text-brand-dark bg-cream-light shadow-xs'
                    : 'border border-brand-dark/20 text-text-secondary bg-white hover:border-brand-dark/50 hover:text-brand-dark'
                }`}
              >
                {variant.weight}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity & CTA Buttons */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex gap-3">
          {/* Quantity */}
          <div className="flex items-center justify-between border border-brand-dark/20 rounded-[8px] h-[52px] px-3 sm:px-4 w-[110px] sm:w-[130px] shrink-0 bg-white">
            <button
              type="button"
              onClick={handleDecrease}
              className="text-text-secondary hover:text-brand-dark p-1 cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" strokeWidth={2} />
            </button>
            <span className="font-body text-[15px] font-semibold text-brand-dark">{quantity}</span>
            <button
              type="button"
              onClick={handleIncrease}
              className="text-text-secondary hover:text-brand-dark p-1 cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`flex-1 h-[52px] border-2 border-brand-dark font-body text-[14px] font-bold rounded-[8px] transition-all flex items-center justify-center cursor-pointer ${
              added ? 'bg-brand-dark text-white' : 'bg-white text-brand-dark hover:bg-cream hover:shadow-sm'
            }`}
          >
            {added ? 'Added to Cart ✓' : 'Add to Cart'}
          </button>
        </div>

        <button
          type="button"
          onClick={handleBuyNow}
          className="w-full h-[52px] bg-brand-dark text-white font-body text-[14px] font-bold rounded-[8px] transition-all hover:bg-brand-hover hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          Order via WhatsApp
        </button>
      </div>
    </div>
  );
}
