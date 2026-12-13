export default class Movie {
  readonly id: number;
  readonly name: string;
  readonly originalName: string;
  readonly year: number;
  readonly country: string;
  readonly genre: string;
  readonly duration: number; // в минутах
  readonly rating: number;
  readonly price: number;

  constructor(
    id: number,
    name: string,
    originalName: string,
    year: number,
    country: string,
    genre: string,
    duration: number,
    rating: number,
    price: number,
  ) {
    this.id = id;
    this.name = name;
    this.originalName = originalName;
    this.year = year;
    this.country = country;
    this.genre = genre;
    this.duration = duration;
    this.rating = rating;
    this.price = price;
  }

  // Информация о фильме — как на КиноПоиске
  getInfo(): string {
    return [
      `${this.name} (${this.originalName})`,
      `Год: ${this.year}`,
      `Страна: ${this.country}`,
      `Жанр: ${this.genre}`,
      `Продолжительность: ${this.duration} мин`,
      `Рейтинг: ${this.rating}`,
      `Цена: ${this.price} ₽`,
    ].join('\n');
  }
}
