var Game = window.Game || (window.Game = {});

Game.state = (function () {
  var currencies = { doobi: 0, crystal: 0, coin: 0, ruby: 0 };

  var diceList = [
    { id: "red", name: "레드", cost: 0, owned: 0 },
    { id: "orange", name: "오렌지", cost: 300, owned: 0 },
    { id: "yellow", name: "옐로", cost: 500, owned: 0 },
    { id: "green", name: "그린", cost: 500, owned: 0 },
    { id: "blue", name: "블루", cost: 700, owned: 0 },
    { id: "pink", name: "핑크", cost: 700, owned: 0 },
    { id: "purple", name: "퍼플", cost: 700, owned: 0 },
    { id: "brown", name: "브라운", cost: 1000, owned: 0 }
  ];

  function isValidCurrency(key) {
    return Object.prototype.hasOwnProperty.call(currencies, key);
  }

  function isValidAmount(amount) {
    return Number.isInteger(amount) && amount >= 0;
  }

  function get(key) {
    return isValidCurrency(key) ? currencies[key] : undefined;
  }

  // 검증 레이어: 화폐 키 유효성, 금액 타입/범위, 잔액 충분 여부
  function spend(key, amount) {
    if (!isValidCurrency(key) || !isValidAmount(amount)) {
      return { success: false, reason: "invalid" };
    }
    if (currencies[key] < amount) {
      return { success: false, reason: "insufficient" };
    }
    currencies[key] -= amount;
    return { success: true };
  }

  function add(key, amount) {
    if (!isValidCurrency(key) || !isValidAmount(amount)) {
      return { success: false, reason: "invalid" };
    }
    currencies[key] += amount;
    return { success: true };
  }

  // 크리스탈 <-> 코인 완전 대칭 (5:100)
  function exchangeCrystalToCoin() {
    var result = spend("crystal", 5);
    if (!result.success) return result;
    add("coin", 100);
    return { success: true };
  }

  function exchangeCoinToCrystal() {
    var result = spend("coin", 100);
    if (!result.success) return result;
    add("crystal", 5);
    return { success: true };
  }

  // 코인 -> 루비 단방향 (역방향 함수 존재하지 않음, 50:3)
  function exchangeCoinToRuby() {
    var result = spend("coin", 50);
    if (!result.success) return result;
    add("ruby", 3);
    return { success: true };
  }

  // 반복 구매 가능, 보유 수량 누적
  function buyDice(diceId) {
    var dice = diceList.filter(function (d) { return d.id === diceId; })[0];
    if (!dice) return { success: false, reason: "invalid" };
    var result = spend("coin", dice.cost);
    if (!result.success) return result;
    dice.owned += 1;
    return { success: true, dice: dice };
  }

  return {
    diceList: diceList,
    get: get,
    spend: spend,
    add: add,
    exchangeCrystalToCoin: exchangeCrystalToCoin,
    exchangeCoinToCrystal: exchangeCoinToCrystal,
    exchangeCoinToRuby: exchangeCoinToRuby,
    buyDice: buyDice
  };
})();
