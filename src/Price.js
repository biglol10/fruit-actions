// 과일 값과, 배송비를 더한 낼 돈
export const price = { 사과: 3000, 배: 4000, 귤: 1600, 딸기: 9000 };
export const pay = (sum) => (sum >= 30000 ? sum : sum + 3000);   // 3만 원부터 배송비가 없어요
