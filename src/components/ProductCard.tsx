import React from 'react'
import type { Product } from '../types'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  // Для совместимости со старым кодом
  const hasStock = product.stock !== undefined;
  const isOutOfStock = hasStock && product.stock === 0;
  const hasDiscount = product.discount !== undefined && product.discount > 0;
  
  // Если stock не указан, считаем что товар есть
  const canAddToCart = !hasStock || product.stock > 0;

  return (
    <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="product-image">
        {product.images && product.images.length > 0 ? (
          <img src={product.images[0]} alt={product.title} />
        ) : (
          <div className="image-placeholder">📱</div>
        )}
        {hasDiscount && (
          <div className="discount-badge">{`-${product.discount}%`}</div>
        )}
        {isOutOfStock && (
          <div className="out-of-stock-badge">Нет в наличии</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-description">{product.description}</p>

        {hasStock && (
          <div className="product-meta">
            <div className="stock-info">
              {isOutOfStock ? 'Нет в наличии' : `В наличии: ${product.stock} шт.`}
            </div>
          </div>
        )}

        <div className="product-pricing">
          {hasDiscount ? (
            <div className="price-with-discount">
              <span className="discount">{`Скидка ${product.discount}%`}</span>
              <span className="current-price">
                {(product.price * (1 - (product.discount || 0) / 100)).toLocaleString('ru-RU')} ₽
              </span>
              <span className="original-price">
                {product.price.toLocaleString('ru-RU')} ₽
              </span>
            </div>
          ) : (
            <div className="current-price">
              {product.price.toLocaleString('ru-RU')} ₽
            </div>
          )}
        </div>

        <button
          className={`add-to-cart-btn ${!canAddToCart ? 'disabled' : ''}`}
          onClick={() => onAddToCart(product)}
          disabled={!canAddToCart}
        >
          {!canAddToCart ? 'Нет в наличии' : 'В корзину'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard