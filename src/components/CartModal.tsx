import React from 'react';
import CartItem from './CartItem';
import { CartModalProps } from '../types';
import './CartModal.css';

const CartModal: React.FC<CartModalProps> = ({ 
  isOpen, 
  onClose, 
  cartItems, 
  onRemoveItem 
}) => {
  if (!isOpen) return null;

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Корзина</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              Корзина пуста
            </div>
          ) : (
            <>
              <div className="cart-table-container">
                <table className="cart-table">
                  <thead>
                    <tr>
                      <th>Товар</th>
                      <th>Цена</th>
                      <th>Количество</th>
                      <th>Сумма</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => (
                      <CartItem
                        key={item.id}
                        item={item}
                        onRemove={onRemoveItem}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Товаров в корзине:</span>
                  <span>{totalItems} шт.</span>
                </div>
                <div className="summary-row total">
                  <span>Общая сумма:</span>
                  <span className="total-price">
                    {totalPrice.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;
