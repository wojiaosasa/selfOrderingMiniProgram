"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dishCategoryOptions = void 0;
exports.createDishForm = createDishForm;
exports.categoryIndexForDish = categoryIndexForDish;
exports.dishFormTitle = dishFormTitle;
exports.dishPayloadFromForm = dishPayloadFromForm;
exports.dishCategoryOptions = [
    { label: '大荤', value: 'meat' },
    { label: '小荤', value: 'small_meat' },
    { label: '蔬菜', value: 'vegetable' },
    { label: '汤', value: 'soup' },
];
function createDishForm(dish) {
    return {
        name: dish?.name ?? '',
        imageUrl: dish?.imageUrl ?? '',
        category: dish?.category ?? 'meat',
        recipe: dish?.recipe ?? '',
        tasteNote: dish?.tasteNote ?? '',
        price: dish?.price ?? '',
        portionNote: dish?.portionNote ?? '',
        sortOrder: dish?.sortOrder ?? 0,
    };
}
function categoryIndexForDish(dish) {
    const category = dish?.category ?? 'meat';
    const index = exports.dishCategoryOptions.findIndex((option) => option.value === category);
    return index >= 0 ? index : 0;
}
function dishFormTitle(dish) {
    return dish ? '编辑菜品' : '新增菜品';
}
function dishPayloadFromForm(form) {
    return {
        name: form.name.trim(),
        imageUrl: form.imageUrl.trim() || null,
        category: form.category,
        recipe: form.recipe.trim() || null,
        tasteNote: form.tasteNote.trim() || null,
        price: form.price.trim() || null,
        portionNote: form.portionNote.trim() || null,
        sortOrder: form.sortOrder,
    };
}
