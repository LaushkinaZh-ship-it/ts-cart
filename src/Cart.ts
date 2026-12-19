import Movie from './Movie';

export default class Cart {
  private items: Movie[] = [];

  add(item: Movie): void {
    this.items.push(item);
  }

  getItems(): Movie[] {
    return [...this.items];
  }

  getTotalWithoutDiscount(): number {
    return this.items.reduce((sum: number, item: Movie): number => sum + item.price, 0);
  }

  getTotalWithDiscount(discount: number): number {
    return this.getTotalWithoutDiscount() * (1 - discount / 100);
  }

  removeById(id: number): void {
    this.items = this.items.filter((item: Movie): boolean => item.id !== id);
  }
}
