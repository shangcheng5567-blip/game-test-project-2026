cc.Class({
  extends: cc.Component,
  properties: {
    tip_label: cc.Label,
    _tip_str: "",
    _callback: null
  },
  init: function (t) {
    this._tip_str = t.tip_str ? t.tip_str : "";
    this._callback = t.callback;
  },
  start: function () {
    this.tip_label.string = this._tip_str;
  },
  on_click_close: function () {
    this.node.destroy();
    this._callback && this._callback();
  }
});