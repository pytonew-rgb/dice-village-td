var Game = window.Game || (window.Game = {});

Game.village = (function () {
  var LOCKED_MENUS = { pokemon: true, hardmode: true };
  var PLACEHOLDER_MENUS = { battle: true, upgrade: true };

  function handleMenuClick(menu) {
    if (LOCKED_MENUS[menu]) {
      Game.ui.showMessage("챕터 조건 미달");
      return;
    }
    if (menu === "shop") {
      Game.shop.open();
      return;
    }
    if (PLACEHOLDER_MENUS[menu]) {
      Game.ui.showMessage("준비중입니다");
      return;
    }
  }

  function bindSideRail() {
    document.querySelectorAll(".side-rail button:not(.locked)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Game.ui.showMessage("준비중입니다");
      });
    });

    document.querySelectorAll(".side-rail button.locked").forEach(function (btn) {
      btn.addEventListener("click", function () {
        Game.ui.showMessage("챕터 조건 미달");
      });
    });

    var menuToggle = document.getElementById("btn-menu-toggle");
    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        Game.ui.showMessage("준비중입니다");
      });
    }
  }

  function init() {
    var buttons = document.querySelectorAll("#bottom-menu button[data-menu]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        handleMenuClick(btn.dataset.menu);
      });
    });

    document.getElementById("btn-solo").addEventListener("click", function () {
      Game.ui.showMessage("출동! (준비중인 기능입니다)");
    });

    bindSideRail();
  }

  return { init: init };
})();
