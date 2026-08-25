"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chef_1 = require("../../../services/chef");
const dish_form_1 = require("../../../utils/dish-form");
Page({
    data: {
        dishId: null,
        title: '新增菜品',
        form: (0, dish_form_1.createDishForm)(),
        categories: dish_form_1.dishCategoryOptions.map((option) => option.label),
        categoryIndex: 0,
        loading: false,
        saving: false,
        uploading: false,
    },
    onLoad(query) {
        const dishId = Number(query.id);
        if (Number.isInteger(dishId) && dishId > 0) {
            this.setData({ dishId });
            void this.loadDish(dishId);
        }
    },
    async loadDish(dishId) {
        this.setData({ loading: true });
        try {
            const dishes = await (0, chef_1.listChefDishes)();
            const dish = dishes.find((item) => item.id === dishId);
            if (!dish) {
                wx.showToast({ title: '菜品不存在', icon: 'none' });
                return;
            }
            this.setData({
                title: (0, dish_form_1.dishFormTitle)(dish),
                form: (0, dish_form_1.createDishForm)(dish),
                categoryIndex: (0, dish_form_1.categoryIndexForDish)(dish),
            });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '加载菜品失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ loading: false });
        }
    },
    handleNameInput(event) {
        this.updateForm({ name: event.detail.value });
    },
    handleRecipeInput(event) {
        this.updateForm({ recipe: event.detail.value });
    },
    handleTasteInput(event) {
        this.updateForm({ tasteNote: event.detail.value });
    },
    handlePriceInput(event) {
        this.updateForm({ price: event.detail.value });
    },
    handlePortionInput(event) {
        this.updateForm({ portionNote: event.detail.value });
    },
    handleSortInput(event) {
        const sortOrder = Number(event.detail.value);
        this.updateForm({ sortOrder: Number.isInteger(sortOrder) && sortOrder >= 0 ? sortOrder : 0 });
    },
    handleCategoryChange(event) {
        const index = Number(event.detail.value);
        const option = dish_form_1.dishCategoryOptions[index];
        if (!option) {
            return;
        }
        this.setData({
            categoryIndex: index,
            form: { ...this.data.form, category: option.value },
        });
    },
    updateForm(patch) {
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
    async uploadImage(filePath) {
        this.setData({ uploading: true });
        try {
            const result = await (0, chef_1.uploadDishImage)(filePath);
            this.updateForm({ imageUrl: result.url });
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '上传图片失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ uploading: false });
        }
    },
    async saveDish() {
        if (this.data.saving) {
            return;
        }
        const payload = (0, dish_form_1.dishPayloadFromForm)(this.data.form);
        if (!payload.name) {
            wx.showToast({ title: '请填写菜品名称', icon: 'none' });
            return;
        }
        this.setData({ saving: true });
        try {
            const dish = this.data.dishId
                ? await (0, chef_1.updateDish)(this.data.dishId, payload)
                : await (0, chef_1.createDish)(payload);
            this.setData({
                dishId: dish.id,
                title: (0, dish_form_1.dishFormTitle)(dish),
                form: (0, dish_form_1.createDishForm)(dish),
                categoryIndex: (0, dish_form_1.categoryIndexForDish)(dish),
            });
            wx.showToast({ title: '已保存', icon: 'success' });
            setTimeout(() => wx.navigateBack(), 400);
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '保存失败',
                icon: 'none',
            });
        }
        finally {
            this.setData({ saving: false });
        }
    },
});
