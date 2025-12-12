export interface Product {
  id: number;
  title: string;  // Было name, должно быть title по заданию
  price: number;
  description: string;
  images: string[];  // Было image, должно быть images
  stock?: number;    // Опционально для ProductCard
  discount?: number; // Опционально для ProductCard
}

export interface CartItemType {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;     // Одна картинка для корзины
}

export interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItemType[];
  onRemoveItem: (id: number) => void;
}

export interface CartItemProps {
  item: CartItemType;
  onRemoveItem: (id: number) => void; // Исправлено onRemove → onRemoveItem
}

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}