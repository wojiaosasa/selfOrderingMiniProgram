import type { Dish, DishCategory } from '../types/index';

export interface DishCategoryOption {
  label: string;
  value: DishCategory;
}

export interface DishForm {
  name: string;
  imageUrl: string;
  category: DishCategory;
  recipe: string;
  tasteNote: string;
  price: string;
  portionNote: string;
  sortOrder: number;
}

export interface DishFormPayload {
  name: string;
  imageUrl: string | null;
  category: DishCategory;
  recipe: string | null;
  tasteNote: string | null;
  price: string | null;
  portionNote: string | null;
  sortOrder: number;
}

export const dishCategoryOptions: DishCategoryOption[] = [
  { label: '大荤', value: 'meat' },
  { label: '小荤', value: 'small_meat' },
  { label: '蔬菜', value: 'vegetable' },
  { label: '汤', value: 'soup' },
];

export function createDishForm(dish?: Dish | null): DishForm {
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

export function categoryIndexForDish(dish?: Dish | null): number {
  const category = dish?.category ?? 'meat';
  const index = dishCategoryOptions.findIndex((option) => option.value === category);
  return index >= 0 ? index : 0;
}

export function dishFormTitle(dish?: Dish | null): string {
  return dish ? '编辑菜品' : '新增菜品';
}

export function dishPayloadFromForm(form: DishForm): DishFormPayload {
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
