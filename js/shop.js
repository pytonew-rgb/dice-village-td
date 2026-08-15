var Game = window.Game || (window.Game = {});

Game.shop = (function () {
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
      var row = document.createElement("div");
      row.className = "dice-row";

      var label = document.createElement("span");
      var costText = dice.cost === 0 ? "무료" : dice.cost + " 코인";
      label.textContent = dice.name + " (" + costText + ") 보유: ";

      var ownedEl = document.createElement("span");
      ownedEl.id = "owned-" + dice.id;
      ownedEl.textContent = dice.owned;
      label.appendChild(ownedEl);

      var btn = document.createElement("button");
      btn.textContent = "구매";
      btn.addEventListener("click", function () {
        var result = Game.state.buyDice(dice.id);
        if (!result.success) {
          Game.ui.showMessage("코인이 부족합니다");
          return;
        }
        ownedEl.textContent = dice.owned;
        Game.ui.renderCurrencyBar();
      });

      row.appendChild(label);
      row.appendChild(btn);
      container.appendChild(row);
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
