import { isOpen } from "./hours.js";
import { pay, price } from "./price.js";

export default function App() {
  return (
    <main>
      <h1>과일 가게</h1>
      <p>{isOpen(new Date()) ? "지금 열려 있어요" : "지금은 닫았어요"}</p>
      <ul>
        {Object.entries(price).map(([name, won]) => (
          <li key={name}>{name} {won.toLocaleString()}원</li>
        ))}
      </ul>
      <p>사과 5개를 사면 배송비까지 {pay(price.사과 * 5).toLocaleString()}원</p>
    </main>
  );
}
