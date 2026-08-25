"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chef_1 = require("../../../services/chef");
const chef_2 = require("../../../utils/chef");
const diner_1 = require("../../../utils/diner");
Page({
    data: {
        dishes: [],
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
            const dishes = await (0, chef_1.listChefDishes)();
            this.setData({ dishes: dishes.map(toDishListItem) });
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
    goEdit() {
        wx.navigateTo({ url: (0, chef_2.dishEditPath)() });
    },
    editDish(event) {
        const dishId = Number(event.currentTarget.dataset.dishId);
        if (!Number.isInteger(dishId) || dishId <= 0) {
            wx.showToast({ title: '菜品信息无效', icon: 'none' });
            return;
        }
        wx.navigateTo({ url: (0, chef_2.dishEditPath)(dishId) });
    },
    async toggleDishStatus(event) {
        const dishId = Number(event.currentTarget.dataset.dishId);
        const status = event.currentTarget.dataset.nextStatus;
        if (!Number.isInteger(dishId) || dishId <= 0 || (status !== 'active' && status !== 'inactive')) {
            wx.showToast({ title: '菜品状态无效', icon: 'none' });
            return;
        }
        try {
            await (0, chef_1.updateDishStatus)(dishId, status);
            await this.loadDishes();
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '更新失败',
                icon: 'none',
            });
        }
    },
    deleteDish(event) {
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
    async confirmDeleteDish(dishId) {
        try {
            await (0, chef_1.deleteDish)(dishId);
            await this.loadDishes();
        }
        catch (error) {
            wx.showToast({
                title: error instanceof Error ? error.message : '删除失败',
                icon: 'none',
            });
        }
    },
});
function toDishListItem(dish) {
    const nextStatus = dish.status === 'active' ? 'inactive' : 'active';
    const swatchClass = dish.status === 'active' ? 'online' : 'offline';
    return {
        ...dish,
        categoryLabel: (0, diner_1.dishCategoryLabel)(dish.category),
        statusText: (0, chef_2.dishStatusText)(dish.status),
        displayNote: dish.tasteNote || dish.portionNote || (0, diner_1.dishCategoryLabel)(dish.category),
        swatchClass,
        nextStatus,
        toggleText: nextStatus === 'active' ? '上架' : '下架',
    };
}
