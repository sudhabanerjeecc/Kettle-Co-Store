import React from 'react';
import { Star, Minus, Plus, ShoppingCart, AlertCircle } from 'lucide-react';

export interface ProductVariant {
  id: string;
  name: string;
  colorCode: string;
  inStock: boolean;
}

interface ProductInfoProps {
  title: string;
  price: string;
  rating: number;
  reviewCount: number;
  description: string;
  variants: ProductVariant[];
  activeVariantId: string;
  onSelectVariant: (variantId: string) => void;
  quantity: number;
  onSetQuantity: (quantity: number) => void;
  onAddToCart: () => void;
  isLoading: boolean;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  title,
  price,
  rating,
  reviewCount,
  description,
  variants,
  activeVariantId,
  onSelectVariant,
  quantity,
  onSetQuantity,
  onAddToCart,
  isLoading,
}) => {
  const activeVariant = variants.find((v) => v.id === activeVariantId) || variants[0];
  const isOutOfStock = !activeVariant.inStock;

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 w-full" aria-busy="true" aria-label="Loading product details">
        {/* Title & Price Skeletons */}
        <div className="flex flex-col gap-2">
          <div className="h-4 w-24 rounded bg-cream-dark/40 animate-pulse" />
          <div className="h-10 w-3/4 rounded bg-cream-dark/40 animate-pulse mt-1" />
          <div className="h-6 w-20 rounded bg-cream-dark/40 animate-pulse mt-2" />
        </div>

        {/* Rating Skeleton */}
        <div className="h-5 w-40 rounded bg-cream-dark/40 animate-pulse" />

        {/* Description Skeletons */}
        <div className="flex flex-col gap-2 mt-2">
          <div className="h-4 w-full rounded bg-cream-dark/40 animate-pulse" />
          <div className="h-4 w-full rounded bg-cream-dark/40 animate-pulse" />
          <div className="h-4 w-5/6 rounded bg-cream-dark/40 animate-pulse" />
        </div>

        {/* Variant Selector Skeleton */}
        <div className="flex flex-col gap-3">
          <div className="h-4 w-32 rounded bg-cream-dark/40 animate-pulse" />
          <div className="flex gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 w-24 rounded-md bg-cream-dark/40 animate-pulse" />
            ))}
          </div>
        </div>

        {/* Quantity Stepper & Cart Button Skeletons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="h-12 w-32 rounded-md bg-cream-dark/40 animate-pulse" />
          <div className="h-12 flex-1 rounded-md bg-cream-dark/40 animate-pulse" />
        </div>
      </div>
    );
  }

  // Handle quantity changes
  const handleDecrement = () => {
    if (quantity > 1) {
      onSetQuantity(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < 10) {
      onSetQuantity(quantity + 1);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full text-left">
      {/* Title, Brand, Price */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-widest text-copper-dark font-medium">
          Kettle & Co.
        </span>
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-espresso">
          {title}
        </h1>
        <div className="flex items-baseline gap-3 mt-1">
          <span className="font-serif text-2xl font-medium text-espresso">
            {price}
          </span>
          <span className="text-xs text-espresso/60 tracking-normal">
            VAT & complimentary shipping included
          </span>
        </div>
      </div>

      {/* Star Rating */}
      <div className="flex items-center gap-2" aria-label={`Rated ${rating} out of 5 stars from ${reviewCount} reviews`}>
        <div className="flex items-center text-copper">
          {[...Array(5)].map((_, i) => {
            const isFilled = i < Math.floor(rating);
            const isHalf = !isFilled && i < rating;
            return (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  isFilled ? 'fill-current' : isHalf ? 'fill-current opacity-60' : 'text-espresso/20'
                }`}
              />
            );
          })}
        </div>
        <span className="text-xs font-semibold text-espresso">
          {rating}
        </span>
        <span className="text-xs text-espresso/50">
          ({reviewCount} verified reviews)
        </span>
      </div>

      {/* Short Description */}
      <p className="text-sm md:text-base text-espresso/80 leading-relaxed font-sans max-w-xl">
        {description}
      </p>

      <hr className="border-espresso/10" />

      {/* Variant Selector */}
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-espresso">
            Color Variant
          </span>
          <span className="text-xs text-espresso/70">
            Selected: <strong className="font-semibold text-espresso">{activeVariant.name}</strong>
            {!activeVariant.inStock && (
              <span className="ml-2 text-red-600 font-semibold">(Out of Stock)</span>
            )}
          </span>
        </div>

        <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Select color variant">
          {variants.map((variant) => {
            const isSelected = variant.id === activeVariantId;
            return (
              <button
                key={variant.id}
                role="radio"
                aria-checked={isSelected}
                aria-label={`${variant.name} variant ${!variant.inStock ? '(Out of stock)' : ''}`}
                onClick={() => onSelectVariant(variant.id)}
                className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-md border text-xs font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-espresso bg-espresso text-cream shadow-sm ring-1 ring-espresso'
                    : 'border-espresso/20 hover:border-espresso/60 text-espresso bg-transparent'
                }`}
              >
                {/* Swatch color bubble */}
                <span
                  className="h-3 w-3 rounded-full border border-espresso/10"
                  style={{ backgroundColor: variant.colorCode }}
                />
                <span>{variant.name}</span>

                {/* Diagonal line for out of stock swatches */}
                {!variant.inStock && (
                  <span className="absolute inset-x-0 top-1/2 h-[1px] bg-espresso/45 rotate-[8deg] pointer-events-none" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Actions: Stepper and Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-4 mt-2">
        {/* Quantity Stepper */}
        <div className="flex flex-col gap-2">
          <label htmlFor="quantity-stepper" className="text-[10px] font-bold uppercase tracking-wider text-espresso">
            Quantity
          </label>
          <div
            id="quantity-stepper"
            className="flex items-center justify-between border border-espresso/25 rounded-md h-12 w-full sm:w-32 bg-cream-light p-1"
          >
            <button
              onClick={handleDecrement}
              disabled={quantity <= 1 || isOutOfStock}
              className="flex h-10 w-10 items-center justify-center rounded text-espresso/70 hover:text-espresso hover:bg-cream-dark/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span
              className="w-8 text-center text-sm font-semibold font-mono text-espresso"
              aria-live="polite"
            >
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              disabled={quantity >= 10 || isOutOfStock}
              className="flex h-10 w-10 items-center justify-center rounded text-espresso/70 hover:text-espresso hover:bg-cream-dark/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Add to Cart button */}
        <div className="flex-1 flex flex-col justify-end">
          <button
            onClick={onAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center justify-center gap-2.5 h-12 w-full px-8 rounded-md font-medium text-sm tracking-widest uppercase transition-all duration-300 shadow cursor-pointer focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-copper ${
              isOutOfStock
                ? 'bg-espresso/10 border border-espresso/10 text-espresso/40 cursor-not-allowed shadow-none'
                : 'bg-espresso hover:bg-espresso-light text-cream hover:shadow-md active:scale-[0.99]'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{isOutOfStock ? 'Sold Out' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>

      {/* Out of stock alert message if variant is unavailable */}
      {isOutOfStock && (
        <div className="flex items-center gap-2.5 text-xs text-copper-dark bg-copper/5 border border-copper/10 rounded-md p-3">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <p>
            The <strong className="font-semibold">{activeVariant.name}</strong> variant is currently out of stock. Leave your email below to be notified when it returns, or choose another color.
          </p>
        </div>
      )}
    </div>
  );
};
