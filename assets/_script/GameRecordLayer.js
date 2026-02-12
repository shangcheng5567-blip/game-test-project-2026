cc.Class({
  extends: cc.Component,
  properties: {
    recordItem: cc.Prefab,
    contentNode: cc.Node,
    scrollView: cc.Node,
    _list_arr: null,
    _count_int: 0,
    _localYema_int: 0
  },
  start: function () {
    this._list_arr = new Array();
    this.getInfo(this._localYema_int);
    this.scrollView.on("scroll-to-bottom", this._onBottom.bind(this));
  },
  testGame: function () {
    cc.vv.Http.postRequest("/index/game/get_gift", null, function (t) {}.bind(this), null, JSON.stringify({
      fruits: [[1, 1], [5, 1]],
      money: 2
    }));
  },
  getInfo: function (t) {
    var i = {
      offset: t,
      length: 10
    };
    cc.vv.Http.postRequest("/index/game/gamelog", null, function (i) {
      if (1 == i.code) {
        this._list_arr = i.data.data;
        this._count_int = i.data.count;
        0 == t && 1 == cc.find("Canvas").getComponent("PlayLogic")._playing && this._list_arr.shift();
        this.updateList();
      } else {
        i.msg && cc.vv.Logic.addPopBox(i.msg);
      }
    }.bind(this), null, JSON.stringify(i));
  },
  updateList: function () {
    for (var t = 0; t < this._list_arr.length; t++) {
      var i = this._list_arr[t];
      var n = cc.instantiate(this.recordItem);
      n.getChildByName("orderCashLabel").getComponent(cc.Label).string = i.money;
      n.getChildByName("timeLabel").getComponent(cc.Label).string = i.log_time;
      n.getChildByName("cashLabel").getComponent(cc.Label).string = i.in_money;
      n.getChildByName("statusLabel").getComponent(cc.Label).string = i.profit;
      var e = parseInt(i.profit);
      n.getChildByName("statusLabel").color = e > 0 ? new cc.Color(255, 0, 0) : new cc.Color(11, 215, 1);
      this.contentNode.addChild(n);
    }
  },
  _onBottom: function () {
    this._localYema_int += 10;
    this._localYema_int < this._count_int && this.getInfo(this._localYema_int);
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});