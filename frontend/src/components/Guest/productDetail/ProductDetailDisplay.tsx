import React, { useState } from 'react';
import { FileText, ListChecks, MessageSquareText } from 'lucide-react';
import type { Product } from '../../../types/Product';
import ProductRating from './ProductRating';
import ProductComments from './ProductComments';

interface ProductDetailDisplayProps {
  product: Product;
  className?: string;
}

const ProductDetailDisplay: React.FC<ProductDetailDisplayProps> = ({ product, className = '' }) => {
  const hasDescription = Boolean(product.description && product.description.trim().length > 0);
  const hasRichDescription = Boolean(
    product.richDescription &&
      (typeof product.richDescription === 'object'
        ? product.richDescription.content && product.richDescription.content.trim().length > 0
        : false)
  );
  const hasSpecifications = Boolean(
    product.specifications && Object.keys(product.specifications).length > 0
  );

  const defaultTab = hasDescription || hasRichDescription ? 'description' : 'reviews';
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>(defaultTab);

  const productIdStr = String((product as any)._id || product.id || '');

  return (
    <div className={`card-3d overflow-hidden ${className}`}>
      {/* Clean Pill Tab Bar */}
      <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-stone-200/80 dark:border-white/10 bg-[#FAF9F5] dark:bg-white/3 flex flex-wrap gap-2">
        {(hasDescription || hasRichDescription) && (
          <button
            type="button"
            onClick={() => setActiveTab('description')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'description'
                ? 'bg-[#0F3D2E] text-white shadow-[0_3px_0_#071f17]'
                : 'bg-white dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/10'
            }`}
          >
            <FileText size={15} />
            <span>Thông tin chi tiết</span>
          </button>
        )}

        {hasSpecifications && (
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'specs'
                ? 'bg-[#0F3D2E] text-white shadow-[0_3px_0_#071f17]'
                : 'bg-white dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/10'
            }`}
          >
            <ListChecks size={15} />
            <span>Thông số & Nguồn gốc</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setActiveTab('reviews')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'reviews'
              ? 'bg-[#0F3D2E] text-white shadow-[0_3px_0_#071f17]'
              : 'bg-white dark:bg-white/6 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/10'
          }`}
        >
          <MessageSquareText size={15} />
          <span>
            Đánh giá khách hàng{product.totalRatings ? ` (${product.totalRatings})` : ''}
          </span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-6 sm:p-8">
        {activeTab === 'description' && (
          <div className="space-y-6 max-w-4xl">
            {hasDescription && (
              <div className="text-stone-700 dark:text-stone-200 leading-relaxed whitespace-pre-wrap text-[15px]">
                {product.description}
              </div>
            )}

            {hasRichDescription && (
              <div
                className="prose dark:prose-invert max-w-none text-stone-700 dark:text-stone-200"
                dangerouslySetInnerHTML={{
                  __html:
                    typeof product.richDescription === 'object'
                      ? product.richDescription.content
                      : '',
                }}
              />
            )}
          </div>
        )}

        {activeTab === 'specs' && hasSpecifications && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl">
            {Object.entries(product.specifications!).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between items-center py-3 px-4 rounded-xl bg-[#F5F4EE] dark:bg-white/5 border border-stone-200/60 dark:border-white/8 text-sm"
              >
                <span className="font-medium text-stone-500 dark:text-stone-400">{key}</span>
                <span className="font-bold text-stone-900 dark:text-white">{String(value)}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-8">
            <ProductRating productId={productIdStr} />
            <ProductComments productId={productIdStr} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailDisplay;
