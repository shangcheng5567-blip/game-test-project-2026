cc.Class({
  extends: cc.Component,
  properties: {
    pushTipLabel: cc.Label
  },
  start: function () {
    this.pushTipLabel.string = cc.vv.UserInfo.rule2;
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});