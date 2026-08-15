var Game = window.Game || (window.Game = {});

Game.shop = (function () {
  // 다이스 타일 강조색 (표시 전용, state.js 데이터에는 영향 없음)
  var DICE_COLORS = {
    red: "#e53e3e",
    orange: "#dd6b20",
    yellow: "#d69e2e",
    green: "#38a169",
    blue: "#3182ce",
    pink: "#d53f8c",
    purple: "#805ad5",
    brown: "#8b5e3c"
  };

  function open() {
    Game.ui.showScreen("shop");
  }

  function close() {
    Game.ui.showScreen("village");
  }

  function renderDiceList() {
    var container = document.getElementById("dice-list");
    container.innerHTML = "";

    Game.state.diceList.forEach(function (dice) {
      var tile = document.createElement("button");
      tile.type = "button";
      tile.className = "dice-tile" + (dice.cost === 0 ? " dice-tile--free" : "");
      tile.style.setProperty("--dice-color", DICE_COLORS[dice.id] || "#4a7dfc");

      var icon = document.createElement("span");
      icon.className = "dice-icon";
      icon.textContent = "🎲";

      var name = document.createElement("span");
      name.className = "dice-name";
      name.textContent = dice.name;

      var price = document.createElement("span");
      price.className = "dice-price";
      price.textContent = dice.cost === 0 ? "무료" : dice.cost + " 코인";

      var ownedEl = document.createElement("span");
      ownedEl.className = "dice-owned";
      ownedEl.id = "owned-" + dice.id;
      ownedEl.textContent = "보유 " + dice.owned;

      tile.appendChild(icon);
      tile.appendChild(name);
      tile.appendChild(price);
      tile.appendChild(ownedEl);

      tile.addEventListener("click", function () {
        var result = Game.state.buyDice(dice.id);
        if (!result.success) {
          Game.ui.showMessage("코인이 부족합니다");
          return;
        }
        ownedEl.textContent = "보유 " + dice.owned;
        Game.ui.renderCurrencyBar();
      });

      container.appendChild(tile);
    });
  }

  function bindExchangeButtons() {
    document.getElementById("btn-crystal-to-coin").addEventListener("click", function () {
      var result = Game.state.exchangeCrystalToCoin();
      if (!result.success) {
        Game.ui.showMessage("크리스탈이 부족합니다");
        return;
      }
      Game.ui.renderCurrencyBar();
    });

    document.getElementById("btn-coin-to-crystal").addEventListener("click", function () {
      var result = Game.state.exchangeCoinToCrystal();
      if (!result.success) {
        Game.ui.showMessage("코인이 부족합니다");
        return;
      }
      Game.ui.renderCurrencyBar();
    });

    document.getElementById("btn-coin-to-ruby").addEventListener("click", function () {
      var result = Game.state.exchangeCoinToRuby();
      if (!result.success) {
        Game.ui.showMessage("코인이 부족합니다");
        return;
      }
      Game.ui.renderCurrencyBar();
    });

    document.getElementById("btn-back-village").addEventListener("click", close);
  }

  function init() {
    bindExchangeButtons();
    renderDiceList();
  }

  return { open: open, close: close, init: init };
})();
