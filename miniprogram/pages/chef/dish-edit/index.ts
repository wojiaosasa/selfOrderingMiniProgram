import { createDish, listChefDishes, updateDish, uploadDishImage } from '../../../services/chef';
import type { Dish, DishCategory } from '../../../types/index';
import {
  categoryIndexForDish,
  createDishForm,
  dishCategoryOptions,
  dishFormTitle,
  dishPayloadFromForm,
  type DishForm,
} from '../../../utils/dish-form';

Page({
  data: {
    dishId: null as number | null,
    title: '新增菜品',
    form: createDishForm(),
    categories: dishCategoryOptions.map((option) => option.label),
    categoryIndex: 0,
    loading: false,
    saving: false,
    uploading: false,
  },

  onLoad(query: Record<string, string | undefined>) {
    const dishId = Number(query.id);
    if (Number.isInteger(dishId) && dishId > 0) {
      this.setData({ dishId });
      void this.loadDish(dishId);
    }
  },

  async loadDish(dishId: number) {
    this.setData({ loading: true });
    try {
      const dishes = await listChefDishes();
      const dish = dishes.find((item) => item.id === dishId);
      if (!dish) {
        wx.showToast({ title: '菜品不存在', icon: 'none' });
        return;
      }

      this.setData({
        title: dishFormTitle(dish),
        form: createDishForm(dish),
        categoryIndex: categoryIndexForDish(dish),
      });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '加载菜品失败',
        icon: 'none',
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  handleNameInput(event: WechatMiniprogram.Input) {
    this.updateForm({ name: event.detail.value });
  },

  handleRecipeInput(event: WechatMiniprogram.Input) {
    this.updateForm({ recipe: event.detail.value });
  },

  handleTasteInput(event: WechatMiniprogram.Input) {
    this.updateForm({ tasteNote: event.detail.value });
  },

  handlePriceInput(event: WechatMiniprogram.Input) {
    this.updateForm({ price: event.detail.value });
  },

  handlePortionInput(event: WechatMiniprogram.Input) {
    this.updateForm({ portionNote: event.detail.value });
  },

  handleSortInput(event: WechatMiniprogram.Input) {
    const sortOrder = Number(event.detail.value);
    this.updateForm({ sortOrder: Number.isInteger(sortOrder) && sortOrder >= 0 ? sortOrder : 0 });
  },

  handleCategoryChange(event: WechatMiniprogram.PickerChange) {
    const index = Number(event.detail.value);
    const option = dishCategoryOptions[index];
    if (!option) {
      return;
    }

    this.setData({
      categoryIndex: index,
      form: { ...this.data.form, category: option.value },
    });
  },

  updateForm(patch: Partial<DishForm>) {
    this.setData({ form: { ...this.data.form, ...patch } });
  },

  chooseImage() {
    if (this.data.uploading) {
      return;
    }

    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (result) => {
        const filePath = result.tempFiles[0]?.tempFilePath;
        if (filePath) {
          void this.uploadImage(filePath);
        }
      },
      fail: () => {
        wx.showToast({ title: '选择图片失败', icon: 'none' });
      },
    });
  },

  async uploadImage(filePath: string) {
    this.setData({ uploading: true });
    try {
      // 图片先上传拿 URL，再随菜品表单保存，避免菜品保存失败时丢失本地文件路径。
      const result = await uploadDishImage(filePath);
      this.updateForm({ imageUrl: result.url });
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '上传图片失败',
        icon: 'none',
      });
    } finally {
      this.setData({ uploading: false });
    }
  },

  async saveDish() {
    if (this.data.saving) {
      return;
    }

    const payload = dishPayloadFromForm(this.data.form);
    if (!payload.name) {
      wx.showToast({ title: '请填写菜品名称', icon: 'none' });
      return;
    }

    this.setData({ saving: true });
    try {
      // 新增和编辑共用同一份表单，只在提交入口区分接口。
      const dish: Dish = this.data.dishId
        ? await updateDish(this.data.dishId, payload)
        : await createDish(payload);
      this.setData({
        dishId: dish.id,
        title: dishFormTitle(dish),
        form: createDishForm(dish),
        categoryIndex: categoryIndexForDish(dish),
      });
      wx.showToast({ title: '已保存', icon: 'success' });
      setTimeout(() => wx.navigateBack(), 400);
    } catch (error) {
      wx.showToast({
        title: error instanceof Error ? error.message : '保存失败',
        icon: 'none',
      });
    } finally {
      this.setData({ saving: false });
    }
  },
});
