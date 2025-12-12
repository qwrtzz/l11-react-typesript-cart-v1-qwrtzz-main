import type { CartItemProps } from '../types'

export default function CartItem({ item, onRemoveItem }: CartItemProps) {
  const total = item.price * item.quantity

  return (
    <tr className="cart-item">
      <td className="product-info">
        <div className="product-name">{item.title}</div>
      </td>
      <td className="price-cell">
        <span className="current-price">{item.price.toLocaleString('ru-RU')} ₽</span>
      </td>
      <td className="quantity-cell">
        <span className="quantity">{item.quantity}</span>
      </td>
      <td className="total-cell">
        <span className="item-total">{total.toLocaleString('ru-RU')} ₽</span>
      </td>
      <td className="actions-cell">
        <button
          className="remove-btn"
          onClick={() => onRemoveItem(item.id)}
          title="Удалить из корзины"
        >
          🗑️
        </button>
      </td>
    </tr>
  )
}