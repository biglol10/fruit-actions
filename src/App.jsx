import { pay, price } from "./Price.js";

export default function App() {
  return (
    <main>
      <h1>과일 가게</h1>
      <ul>
        {Object.entries(price).map(([name, won]) => (
          <li key={name}>{name} {won.toLocaleString()}원</li>
        ))}
      </ul>
      <p>사과 5개를 사면 배송비까지 {pay(price.사과 * 5).toLocaleString()}원</p>
    </main>
  );
}
