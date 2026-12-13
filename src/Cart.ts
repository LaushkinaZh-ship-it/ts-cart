import Movie from './Movie';

export default class Cart {
  private items: Movie[] = [];

  add(item: Movie): void {
    this.items.push(item);
  }

  getItems(): Movie[] {
    return [...this.items];
  }

  // Суммарная стоимость без учёта скидки
  getTotalWithoutDiscount(): number {
    return this.items.reduce((sum: number, item: Movie): number => sum + item.price, 0);
  }

  // Суммарная стоимость с учётом скидки (скидка в процентах)
  getTotalWithDiscount(discount: number): number {
    const total: number = this.getTotalWithoutDiscount();
    return total * (1 - discount / 100);
  }

  // Удаление добавленного объекта по полю id
  removeById(id: number): void {
    this.items = this.items.filter((item: Movie): boolean => item.id !== id);
  }
}
