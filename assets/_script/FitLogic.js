cc.Class({
  extends: cc.Component,
  properties: {
    toBar: cc.Node,
    bottomBar: cc.Node
  },
  start: function () {
    var t = (this.node.height - 1032) / 2;
    this.toBar.height = t;
    this.bottomBar.height = t;
  }
});