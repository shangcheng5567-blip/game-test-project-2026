var e = {
  _contentLayer: null,
  _mask: null,
  loginLayer: "LoginScene",
  registerLayer: "LoginScene",
  forgetLayer: "LoginScene",
  ruleLayer: "GameScene",
  chargeLayer: "GameScene",
  getMoneyLayer: "GameScene",
  getMoneyRecordLayer: "GameScene",
  gameRecordLayer: "GameScene",
  setLayer: "GameScene",
  pushLayer: "GameScene",
  kefuLayer: "GameScene",
  xiugaimibaoLayer: "LoginScene",
  xiugaimimaLayer: "LoginScene",
  centerLayer: "GameScene",
  statisticsLayer: "GameScene",
  ApplyMembership: "GameScene",
  CancelMembership: "GameScene",
  ApplyMemberSelectPanel: "GameScene",
  cusServerLayer: "GameScene",
  tnsh: "Ani",
  dmg: "Ani",
  dsy: "Ani",
  khc: "Ani",
  tlbb: "Ani",
  xsy: "Ani",
  dsx: "Ani",
  popLayer: "Share",
  loadPrefab: function (t, i) {
    var n = this.hasOwnProperty(t) ? this[t] : null;
    if (null != n) {
      cc.loader.loadRes("Prefabs/" + n + "/" + t, cc.Prefab, function (t, n) {
        if (null == t) {
          null != i && i(n);
        } else {
          cc.log("err:" + t);
        }
      });
    } else {
      cc.log("预制体不存在:" + t + this[t]);
    }
  },
  releasePrefab: function (t) {
    t.destroy();
    var i = t.name;
    var n = this.hasOwnProperty(i) ? this[i] : null;
    if (null != n) {
      cc.loader.releaseRes("Prefabs/" + n + "/" + i, cc.Prefab);
    } else {
      cc.log("预制体不存在:" + i + this[i]);
    }
  },
  addLayer: function (t, i, n) {
    i && i.addChild(t);
    this._contentLayer && this._contentLayer.addChild(t);
    if (1 == n || null == n) {
      t.setScale(.2);
      var e = cc.scaleTo(.1, 1.1, 1.1);
      var s = cc.scaleTo(.1, 1, 1);
      t.runAction(cc.sequence(e, s));
    }
  },
  setContent: function () {
    this._contentLayer = cc.find("Canvas/UIRoot/contentLayer");
    this._mask = cc.find("Canvas/UIRoot/maskLayer");
  }
};
module.exports = e;
