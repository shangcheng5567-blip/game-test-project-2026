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
    this.scrollView.on("scroll-to-bottom", this._onBottom.bind(this));
    this.getInfo(this._localYema_int);
  },
  getInfo: function (t) {
    var i = {
      offset: t,
      length: 7
    };
    cc.vv.Http.postRequest("/index/game/money_log", null, function (t) {
      if (1 == t.code) {
        this._list_arr = t.data.data;
        this._count_int = t.data.count;
        this.updateList();
      } else {
        t.msg && cc.vv.Logic.addPopBox(t.msg);
      }
    }.bind(this), null, JSON.stringify(i));
  },
  updateList: function () {
    for (var t = 0; t < this._list_arr.length; t++) {
      var i = this._list_arr[t];
      var n = cc.instantiate(this.recordItem);
      n.getChildByName("orderLabel").getComponent(cc.Label).string = i.monery_id;
      n.getChildByName("timeLabel").getComponent(cc.Label).string = i.monery_time;
      n.getChildByName("cashLabel").getComponent(cc.Label).string = i.money;
      n.getChildByName("statusLabel").getComponent(cc.Label).string = i.state;
      if ("未打款" == i.state) {
        n.getChildByName("statusLabel").color = new cc.Color(0, 255, 204);
      } else {
        n.getChildByName("statusLabel").color = new cc.Color(11, 215, 1);
      }
      this.contentNode.addChild(n);
    }
  },
  _onBottom: function () {
    this._localYema_int += 7;
    this._localYema_int < this._count_int && this.getInfo(this._localYema_int);
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});