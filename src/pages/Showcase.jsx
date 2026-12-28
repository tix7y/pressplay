import React, { useMemo, useState } from "react";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { TabBar } from "../components/ui/TabBar.jsx";
import { BottomSheet } from "../components/ui/BottomSheet.jsx";
import { RevealGroup, ScreenTransition } from "../components/ui/MotionPrimitives.jsx";
import { hapticForConfirmation } from "../lib/motion.js";

const products = [
  { id: "ethiopia", type: "coffee", name: "Ethiopia Guji", detail: "Обжарка под фильтр · 250 г", price: 420, note: "Ягоды · жасмин", code: "COFFEE / 01" },
  { id: "colombia", type: "coffee", name: "Colombia Huila", detail: "Средняя обжарка · 250 г", price: 380, note: "Карамель · какао", code: "COFFEE / 02" },
  { id: "blue-note", type: "vinyl", name: "Blue Note Sessions", detail: "Jazz · 180 г · 33⅓ RPM", price: 1450, note: "Original pressing", code: "VINYL / 01" },
  { id: "after-hours", type: "vinyl", name: "After Hours", detail: "Soul · 180 г · 33⅓ RPM", price: 1290, note: "Remastered edition", code: "VINYL / 02" },
  { id: "morning-set", type: "combo", name: "Slow Morning Set", detail: "Кофе + винил", price: 1590, note: "Выбор команды", code: "SET / 01" }
];
const filters = [{ id: "all", label: "Все" }, { id: "coffee", label: "Кофе" }, { id: "vinyl", label: "Винил" }, { id: "combo", label: "Комбо" }];
const tabs = [{ id: "home", label: "Витрина" }, { id: "search", label: "Поиск" }, { id: "cart", label: "Корзина" }];
const money = value => new Intl.NumberFormat("uk-UA").format(value) + " ₴";

export default function Showcase() {
  const [tab, setTab] = useState("home");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [option, setOption] = useState("");
  const [cart, setCart] = useState([]);
  const [delivery, setDelivery] = useState("pickup");

  const visibleProducts = useMemo(() => products.filter(product => {
    const matchesFilter = filter === "all" || product.type === filter;
    const matchesQuery = (product.name + " " + product.detail + " " + product.note).toLowerCase().includes(query.trim().toLowerCase());
    return matchesFilter && matchesQuery;
  }), [filter, query]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + (delivery === "courier" && cart.length ? 90 : 0);
  const openProduct = product => {
    setSelected(product);
    setOption(product.type === "coffee" ? "В зёрнах" : product.type === "vinyl" ? "Near Mint" : "Фирменный сет");
  };
  const addToCart = () => {
    if (!selected) return;
    setCart(current => {
      const key = selected.id + ":" + option;
      const existing = current.find(item => item.key === key);
      return existing
        ? current.map(item => item.key === key ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { key, id: selected.id, name: selected.name, detail: selected.detail, price: selected.price, option, quantity: 1 }];
    });
    hapticForConfirmation("pressplay-add");
    setSelected(null);
    setTab("cart");
  };
  const changeQuantity = (key, delta) => setCart(current => current.map(item => item.key === key ? { ...item, quantity: item.quantity + delta } : item).filter(item => item.quantity > 0));

  const productGrid = <div className="product-grid">
    {visibleProducts.map((product, index) => <Card key={product.id} className="product-card">
      <button type="button" className={`product-art product-art--${product.type}`} onClick={() => openProduct(product)} aria-label={`Открыть ${product.name}`}>
        <span className="product-art__code">{product.code}</span>
        <span className="product-art__mark">{product.type === "coffee" ? "PP" : product.type === "vinyl" ? "33⅓" : "SIDE A"}</span>
        <span className="product-art__caption">{product.note}</span>
      </button>
      <div className="product-card__copy"><div><h3>{product.name}</h3><p>{product.detail}</p></div><strong>{money(product.price)}</strong></div>
      <Button className="product-card__add" variant="secondary" onClick={() => openProduct(product)}>Выбрать</Button>
    </Card>)}
    {!visibleProducts.length && <div className="empty-state"><span className="eyebrow">NOT FOUND</span><h3>Ничего не найдено</h3><p>Попробуйте изменить запрос или фильтр.</p></div>}
  </div>;

  return <main className="pressplay">
    <header className="pressplay__header">
      <div className="brand-lockup"><span className="brand-lockup__disc" aria-hidden="true" /><span>PressPlay</span></div>
      <span className="header-note">COFFEE · RECORDS · GOOD SOUND</span>
    </header>

    <ScreenTransition transitionKey={tab}>
      {tab === "home" && <section className="home-screen">
        <div className="hero-copy"><p className="eyebrow">A GOOD DAY HAS A SOUNDTRACK</p><h1>Кофе.<br/><em>Винил.</em><br/>Твой ритм.</h1><p className="hero-copy__sub">Выбирай зерно, находи свою пластинку и включай день.</p></div>
        <div className="daily-set">
          <div className="daily-set__copy"><span className="eyebrow">PRESSPLAY SELECTS / 01</span><h2>Сет дня</h2><p>Эфиопия Guji и джазовая сторона утра.</p><strong>{money(1590)}</strong></div>
          <div className="daily-set__record" aria-hidden="true"><span>PP<br/>SIDE A</span></div>
          <button type="button" className="daily-set__action" onClick={() => openProduct(products[4])} aria-label="Открыть сет дня">↗</button>
        </div>
        <div className="catalog-heading"><div><span className="eyebrow">THE SELECTION</span><h2>Найди своё</h2></div><span className="catalog-count">{visibleProducts.length.toString().padStart(2, "0")} ITEMS</span></div>
        <div className="filter-row" role="group" aria-label="Фильтры каталога">{filters.map(item => <button key={item.id} type="button" className={`filter-chip ${filter === item.id ? "is-active" : ""}`} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div>
        <RevealGroup className="product-reveal">{productGrid}</RevealGroup>
      </section>}

      {tab === "search" && <section className="search-screen">
        <span className="eyebrow">DISCOVER SOMETHING GOOD</span><h1>Поиск</h1>
        <label className="search-field"><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Кофе, артист или настроение" aria-label="Поиск по каталогу"/><button type="button" onClick={() => setQuery("")} aria-label="Очистить поиск">×</button></label>
        <div className="filter-row" role="group" aria-label="Фильтры поиска">{filters.map(item => <button key={item.id} type="button" className={`filter-chip ${filter === item.id ? "is-active" : ""}`} aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div>
        {productGrid}
      </section>}

      {tab === "cart" && <section className="cart-screen">
        <span className="eyebrow">YOUR NEXT LISTEN</span><h1>Корзина <span>{cartCount.toString().padStart(2, "0")}</span></h1>
        {!cart.length ? <div className="empty-cart"><div className="empty-cart__disc">PP</div><h2>Пока здесь тихо.</h2><p>Добавь кофе или пластинку — соберём твой заказ.</p><Button onClick={() => setTab("home")}>Перейти в витрину</Button></div> : <>
          <div className="cart-items">{cart.map(item => <article className="cart-item" key={item.key}><div className="cart-item__copy"><h3>{item.name}</h3><p>{item.option} · {money(item.price)}</p></div><div className="quantity-stepper"><button type="button" aria-label={`Уменьшить количество ${item.name}`} onClick={() => changeQuantity(item.key, -1)}>−</button><span>{item.quantity}</span><button type="button" aria-label={`Увеличить количество ${item.name}`} onClick={() => changeQuantity(item.key, 1)}>+</button></div></article>)}</div>
          <div className="delivery-block"><span className="eyebrow">HOW TO GET IT</span><div className="delivery-switch"><button type="button" className={delivery === "pickup" ? "is-active" : ""} aria-pressed={delivery === "pickup"} onClick={() => setDelivery("pickup")}>Заберу сам</button><button type="button" className={delivery === "courier" ? "is-active" : ""} aria-pressed={delivery === "courier"} onClick={() => setDelivery("courier")}>Курьером</button></div></div>
          <div className="cart-total"><div><span>Товары</span><strong>{money(subtotal)}</strong></div><div><span>Доставка</span><strong>{delivery === "courier" ? money(90) : "Бесплатно"}</strong></div><div className="cart-total__final"><span>Итого</span><strong>{money(total)}</strong></div></div>
          <Button block className="checkout-button" onClick={() => hapticForConfirmation("pressplay-checkout")}>Оформить заказ</Button>
          <p className="checkout-note">Следующий шаг — подтверждение заказа.</p>
        </>}
      </section>}
    </ScreenTransition>

    <TabBar tabs={tabs.map(item => ({ ...item, label: item.id === "cart" && cartCount ? `Корзина · ${cartCount}` : item.label }))} value={tab} onChange={setTab} label="Основная навигация"/>

    <BottomSheet open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name || "Выбор позиции"}>
      {selected && <div className="product-sheet">
        <p className="product-sheet__detail">{selected.detail}</p><p className="product-sheet__note">{selected.note}</p>
        <span className="eyebrow">{selected.type === "coffee" ? "ВЫБЕРИ ПОМОЛ" : selected.type === "vinyl" ? "СОСТОЯНИЕ ПЛАСТИНКИ" : "КОМПЛЕКТАЦИЯ"}</span>
        <div className="option-list">{(selected.type === "coffee" ? ["В зёрнах", "Эспрессо", "Фильтр", "Френч-пресс"] : selected.type === "vinyl" ? ["Mint", "Near Mint", "Very Good+"] : ["Фирменный сет", "Подарочная упаковка"]).map(value => <button key={value} type="button" className={option === value ? "is-active" : ""} aria-pressed={option === value} onClick={() => setOption(value)}>{value}</button>)}</div>
        <div className="sheet-buy-row"><strong>{money(selected.price)}</strong><Button onClick={addToCart}>В корзину</Button></div>
      </div>}
    </BottomSheet>
  </main>;
}
