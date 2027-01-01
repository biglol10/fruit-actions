// 아침 9시부터 저녁 8시까지 열어요
export const isOpen = (now) => now.getHours() >= 9 && now.getHours() < 20;
