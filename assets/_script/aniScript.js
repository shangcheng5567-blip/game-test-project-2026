cc.Class({
  extends: cc.Component,
  properties: {},
  onLoad: function () {
    this.node.getComponent(cc.Animation).on("finished", this.onFinished, this);
  },
  start: function () {},
  onFinished: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});