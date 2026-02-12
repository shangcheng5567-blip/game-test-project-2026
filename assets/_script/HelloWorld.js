cc.Class({
  extends: cc.Component,
  properties: {
    label: {
      default: null,
      type: cc.Label
    },
    text: "Hello, World!"
  },
  onLoad: function () {
    this.label.string = this.text;
  },
  openWx: function () {
    this.test();
  },
  test: function () {
    var t = document.createElement("a");
    t.id = "jikey";
    t.href = "weixin://";
    t.click();
  },
  update: function (t) {}
});