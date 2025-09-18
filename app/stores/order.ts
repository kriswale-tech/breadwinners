import type { BreadType, Option } from "~/types/breadTypes";

interface OrderType1 extends BreadType {
  quantity: number;
}
interface OrderType2 extends Option {
  quantity: number;
}

type Order = OrderType1 | OrderType2;

export const useOrderStore = defineStore(
  "order",
  () => {
    const order = ref<Order[]>([]);

    const totalPrice = computed(() => {
      return order.value.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
    });

    const itemCount = computed(() => {
      return order.value.length;
    });

    const totalQuantity = computed(() => {
      return order.value.reduce((acc, item) => acc + item.quantity, 0);
    });

    const addToOrder = (bread: BreadType | Option) => {
      order.value.push({ ...bread, quantity: 1 });
    };

    const removeFromOrder = (id: string) => {
      order.value = order.value.filter((item) => item._id !== id);
    };

    const clearOrder = () => {
      order.value = [];
    };

    const increaseQuantity = (id: string) => {
      order.value = order.value.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    };

    const decreaseQuantity = (id: string) => {
      if (order.value.find((item) => item._id === id)?.quantity === 1) {
        removeFromOrder(id);
        return;
      }
      order.value = order.value.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
    };

    return {
      order,
      addToOrder,
      removeFromOrder,
      clearOrder,
      totalPrice,
      itemCount,
      increaseQuantity,
      decreaseQuantity,
      totalQuantity,
    };
  },
  {
    persist: true,
  }
);
