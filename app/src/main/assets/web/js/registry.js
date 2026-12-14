/* 页面注册表（最先加载） */
(function () {
  var PP = window.PP = window.PP || {};
  PP.pages = {};
  PP.registerPage = function (name, page) { PP.pages[name] = page; };
})();
