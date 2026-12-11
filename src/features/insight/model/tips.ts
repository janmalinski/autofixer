export const assistantTips: string[] = [
  'Tuleje wahaczy wymieniaj parami — na obu stronach osi. Dzięki temu zawieszenie pracuje symetrycznie, a auto prowadzi się przewidywalnie.',
  'Stukanie na nierównościach i „pływanie” kierownicy to klasyczne objawy zużytej tulei wahacza. Warto wtedy sprawdzić całe zawieszenie.',
  'Hydrołożysko w tej tulei tłumi drgania lepiej niż zwykła guma — mniej wibracji trafia na kierownicę przy prędkości autostradowej.',
  'Po wymianie tulei wykonaj geometrię kół. Źle ustawiona zbieżność potrafi skrócić życie nowej części nawet o połowę.',
  'LEMFÖRDER dostarcza części na pierwszy montaż do wielu marek — to jakość OE w cenie zamiennika.',
  'Montaż „na sucho”, bez środka poślizgowego dedykowanego do gumy, może uszkodzić tuleję już przy wciskaniu.',
  'Szacowana żywotność 100–200 tys. km zależy od stylu jazdy. Częsta jazda po dziurach skraca ją najbardziej.',
  'Zanim zamówisz — sprawdź część po numerze VIN. Zajmuje to chwilę, a eliminuje ryzyko pomyłki w doborze.',
];

export function pickRandomTip(exclude?: string): string {
  const pool = exclude ? assistantTips.filter((tip) => tip !== exclude) : assistantTips;
  return pool[Math.floor(Math.random() * pool.length)] ?? assistantTips[0];
}
