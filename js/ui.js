var Game = window.Game || (window.Game = {});

Game.ui = (function () {
  function showScreen(name) {
    var screens = document.querySelectorAll(".screen");
    for (var i = 0; i < screens.length; i++) {
      screens[i].hidden = screens[i].id !== "screen-" + name;
    }
  }

  function showMessage(text) {
    alert(text);
  }

  function renderCurrencyBar() {
    document.getElementById("cur-doobi").textContent = Game.state.get("doobi");
    document.getElementById("cur-crystal").textContent = Game.state.get("crystal");
    document.getElementById("cur-coin").textContent = Game.state.get("coin");
    var rubyEl = document.getElementById("cur-ruby");
    if (rubyEl) rubyEl.textContent = Game.state.get("ruby");
  }

  return {
    showScreen: showScreen,
    showMessage: showMessage,
    renderCurrencyBar: renderCurrencyBar
  };
})();
