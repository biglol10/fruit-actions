// 아침 9시부터 저녁 8시까지 열어요. 어느 컴퓨터에서 돌아도 한국 시각으로 봐요
const korea = new Intl.DateTimeFormat("en-GB", { hour: "numeric", timeZone: "Asia/Seoul" });
export const isOpen = (now) => Number(korea.format(now)) >= 9 && Number(korea.format(now)) < 20;
