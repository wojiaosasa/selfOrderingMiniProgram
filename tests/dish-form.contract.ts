import type { Dish } from '../miniprogram/types/index';
import {
  categoryIndexForDish,
  createDishForm,
  dishCategoryOptions,
  dishFormTitle,
  dishPayloadFromForm,
} from '../miniprogram/utils/dish-form';

function assertEqual<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const dish: Dish = {
  id: 5,
  chefId: 1,
  name: '红烧肉',
  imageUrl: 'https://example.test/dish.jpg',
  category: 'meat',
  recipe: '小火慢炖',
  tasteNote: '偏甜',
  price: '38',
  portionNote: '2-3人份',
  status: 'active',
  sortOrder: 3,
};

const form = createDishForm(dish);
const payload = dishPayloadFromForm(form);

assertEqual(dishCategoryOptions[0].label, '大荤');
assertEqual(categoryIndexForDish(dish), 0);
assertEqual(dishFormTitle(null), '新增菜品');
assertEqual(dishFormTitle(dish), '编辑菜品');
assertEqual(form.name, '红烧肉');
assertEqual(payload.category, 'meat');
assertEqual(payload.recipe, '小火慢炖');
assertEqual(payload.sortOrder, 3);
