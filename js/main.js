var Game = window.Game || (window.Game = {});

document.addEventListener("DOMContentLoaded", function () {
  Game.ui.renderCurrencyBar();
  Game.village.init();
  Game.shop.init();
  Game.ui.showScreen("village");
});
