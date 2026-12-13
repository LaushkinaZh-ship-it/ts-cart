import Movie from '../src/Movie';
import Cart from '../src/Cart';

const mulan = new Movie(
  1, 'Мулан', 'Mulan', 2020, 'США', 'фэнтези', 115, 7.0, 400,
);

const darkKnight = new Movie(
  2, 'Тёмный рыцарь', 'The Dark Knight', 2008, 'США', 'боевик', 152, 8.5, 500,
);

const inception = new Movie(
  3, 'Начало', 'Inception', 2010, 'США', 'фантастика', 148, 8.7, 300,
);

describe('Cart', () => {
  let cart: Cart;

  beforeEach(() => {
    cart = new Cart();
  });

  test('добавление фильма в корзину', () => {
    cart.add(mulan);
    expect(cart.getItems()).toEqual([mulan]);
  });

  test('добавленные объекты Movie работают в корзине', () => {
    cart.add(mulan);
    cart.add(darkKnight);
    expect(cart.getItems().length).toBe(2);
  });

  test('суммарная стоимость без учёта скидки', () => {
    cart.add(mulan);      // 400
    cart.add(darkKnight); // 500
    cart.add(inception);  // 300
    expect(cart.getTotalWithoutDiscount()).toBe(1200);
  });

  test('суммарная стоимость с учётом скидки', () => {
    cart.add(mulan);      // 400
    cart.add(darkKnight); // 500
    expect(cart.getTotalWithDiscount(20)).toBe(720);
  });

  test('скидка 0 — сумма не меняется', () => {
    cart.add(inception);
    expect(cart.getTotalWithDiscount(0)).toBe(300);
  });

  test('удаление добавленного фильма по id', () => {
    cart.add(mulan);
    cart.add(darkKnight);
    cart.removeById(1);
    expect(cart.getItems()).toEqual([darkKnight]);
  });

  test('удаление по несуществующему id не меняет корзину', () => {
    cart.add(mulan);
    cart.removeById(999);
    expect(cart.getItems()).toEqual([mulan]);
  });
});

describe('Movie', () => {
  test('getInfo возвращает информацию о фильме', () => {
    expect(mulan.getInfo()).toContain('Мулан (Mulan)');
    expect(mulan.getInfo()).toContain('Год: 2020');
    expect(mulan.getInfo()).toContain('Продолжительность: 115 мин');
  });
});
