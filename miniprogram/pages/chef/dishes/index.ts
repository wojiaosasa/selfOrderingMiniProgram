import { deleteDish, listChefDishes, updateDishStatus } from '../../../services/chef';
import type { Dish, DishStatus } from '../../../types/index';
import { dishEditPath, dishStatusText } from '../../../utils/chef';
import { dishCategoryLabel } from '../../../utils/diner';

type DishListItem = Dish & {
  categoryLabel: string;
  statusText: string;
  displayNote: string;
  swatchClass: string;
  nextStatus: DishStatus;
  toggleText: string;
};

Page({
  data: {
    dishes: [] as DishListItem[],
    loading: false,
  },

  onShow() {
    void this.loadDishes();
  },

  async loadDishes() {
    if (this.data.loading) {
      return;
    }

    this.setData({ loading: true });
    try {
      const dishes = await listChefDishes();
      this.setData({ dishes: dishes.map(toDishListItem) });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载菜品失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  goEdit() {
    wx.navigateTo({ url: dishEditPath() });
  },

  editDish(event: WechatMiniprogram.TouchEvent) {
    const dishId = Number(event.currentTarget.dataset.dishId);
    if (!Number.isInteger(dishId) || dishId <= 0) {
      wx.showToast({ title: '菜品信息无效', icon: 'none' });
      return;
    }

    wx.navigateTo({ url: dishEditPath(dishId) });
  },

  async toggleDishStatus(event: WechatMiniprogram.TouchEvent) {
    const dishId = Number(event.currentTarget.dataset.dishId);
    const status = event.currentTarget.dataset.nextStatus as DishStatus | undefined;
    if (!Number.isInteger(dishId) || dishId <= 0 || (status !== 'active' && status !== 'inactive')) {
      wx.showToast({ title: '菜品状态无效', icon: 'none' });
      return;
    }

    try {
      await updateDishStatus(dishId, status);
      await this.loadDishes();
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '更新失败',
        icon: 'none',
      });
    }
  },

  deleteDish(event: WechatMiniprogram.TouchEvent) {
    const dishId = Number(event.currentTarget.dataset.dishId);
    if (!Number.isInteger(dishId) || dishId <= 0) {
      wx.showToast({ title: '菜品信息无效', icon: 'none' });
      return;
    }

    wx.showModal({
      title: '删除菜品',
      content: '删除后不可恢复',
      success: (result) => {
        if (result.confirm) {
          void this.confirmDeleteDish(dishId);
        }
      },
    });
  },

  async confirmDeleteDish(dishId: number) {
    try {
      await deleteDish(dishId);
      await this.loadDishes();
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '删除失败',
        icon: 'none',
      });
    }
  },
});

function toDishListItem(dish: Dish): DishListItem {
  const nextStatus = dish.status === 'active' ? 'inactive' : 'active';
  const swatchClass = dish.status === 'active' ? 'online' : 'offline';

  return {
    ...dish,
    categoryLabel: dishCategoryLabel(dish.category),
    statusText: dishStatusText(dish.status),
    displayNote: dish.tasteNote || dish.portionNote || dishCategoryLabel(dish.category),
    swatchClass,
    nextStatus,
    toggleText: nextStatus === 'active' ? '上架' : '下架',
  };
}
