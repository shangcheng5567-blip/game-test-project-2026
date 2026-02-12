cc.Class({
  extends: cc.Component,
  properties: {
    idLabel: cc.Label,
    headSp: cc.Sprite
  },
  start: function () {
    this.updateData();
  },
  updateData: function () {
    this.idLabel.string = "ID:" + cc.vv.UserInfo.userId;
    cc.vv.UserInfo.url_str.split("?");
    cc.loader.load(cc.vv.UserInfo.img, function (t, i) {
      this.headSp.spriteFrame = t ? null : new cc.SpriteFrame(i);
    }.bind(this));
  },
  clickXiugaimima: function () {
    cc.vv.PrefabFactory.loadPrefab("xiugaimimaLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickXiugaimibao: function () {
    cc.vv.PrefabFactory.loadPrefab("xiugaimibaoLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});