import { getChefMenu } from '../../../services/diner';
import type { ChefProfile, Dish } from '../../../types/index';
import { dishCategoryLabel } from '../../../utils/diner';
import { addDishToCart, cartItemCount, emptyCart, loadCart, saveCart } from '../../../utils/order';

type DishListItem = Dish & {
  categoryLabel: string;
  displayNote: string;
  thumbText: string;
};

Page({
  data: {
    categories: ['全部', '大荤', '小荤', '蔬菜', '汤'],
    chef: null as ChefProfile | null,
    chefTitle: '菜单',
    chefSubtitle: '',
    dishes: [] as DishListItem[],
    cartCount: 0,
    cartButtonText: '点菜单',
    loading: false,
  },

  onLoad(query: Record<string, string | undefined>) {
    const chefId = Number(query.chefId);
    if (!Number.isInteger(chefId) || chefId <= 0) {
      wx.showToast({ title: '厨师信息无效', icon: 'none' });
      return;
    }

    void this.loadMenu(chefId);
  },

  async loadMenu(chefId: number) {
    if (this.data.loading) {
      return;
    }

    this.setData({ loading: true });
    try {
      const menu = await getChefMenu(chefId);
      const currentCart = loadCart();
      const count = cartItemCount(currentCart?.chefId === menu.chef.userId ? currentCart : emptyCart(menu.chef));
      this.setData({
        chef: menu.chef,
        chefTitle: menu.chef.displayName,
        chefSubtitle: menu.chef.serviceNote ?? '',
        dishes: menu.dishes.map((dish) => ({
          ...dish,
          categoryLabel: dishCategoryLabel(dish.category),
          displayNote: dish.tasteNote || dish.portionNote || dishCategoryLabel(dish.category),
          thumbText: dishThumbText(dish),
        })),
        cartCount: count,
        cartButtonText: cartButtonText(count),
      });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载菜单失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  addDish(event: WechatMiniprogram.TouchEvent) {
    const dishId = Number(event.currentTarget.dataset.dishId);
    const chef = this.data.chef;
    const dish = this.data.dishes.find((item) => item.id === dishId);
    if (!chef || !dish) {
      wx.showToast({ title: '菜品信息无效', icon: 'none' });
      return;
    }

    // 购物车只保留一个厨师的点菜单，避免跨厨师混单。
    const currentCart = loadCart();
    const baseCart = currentCart?.chefId === chef.userId ? currentCart : emptyCart(chef);
    const nextCart = addDishToCart(baseCart, dish);
    const count = cartItemCount(nextCart);
    saveCart(nextCart);
    this.setData({ cartCount: count, cartButtonText: cartButtonText(count) });
    wx.showToast({ title: '已加入点菜单', icon: 'success' });
  },

  goCart() {
    wx.navigateTo({ url: '/pages/diner/cart/index' });
  },
});

function cartButtonText(count: number): string {
  return count > 0 ? `点菜单(${count})` : '点菜单';
}

function dishThumbText(dish: Dish): string {
  if (dish.category === 'soup') {
    return '慢炖';
  }
  if (dish.category === 'vegetable') {
    return '清爽';
  }
  if (dish.category === 'small_meat') {
    return '鲜味';
  }
  return '现做';
}
