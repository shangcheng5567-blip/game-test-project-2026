const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    pushTipLabel: cc.Label,
    pushStrLabel: cc.Label,
    recordItem: cc.Prefab,
    contentNode: cc.Node,
    scrollView: cc.Node,
    _list_arr: null,
    _count_int: 0,
    _localYema_int: 0,
    _type_int: 0
  },
  start: function () {
    this._type_int = 0;
    //this.pushTipLabel.string = cc.vv.UserInfo.rule1;
    this.pushStrLabel.string = cc.vv.UserInfo.url_str;
    this._list_arr = new Array();
    this.scrollView.on("scroll-to-bottom", this._onBottom.bind(this));
    this.getInfo(this._localYema_int, this._type_int);
    this.schedule(this.refreshInfo, cc.vv.UserInfo.interval);
  },
  refreshInfo: function () {
    var t = {
      offset: 0,
      length: 10,
      grade: this._type_int
    };
    cc.vv.Http.postRequest("/index/game/distribution", null, function (t) {
      if (1 == t.code) {
        var i = t.data.data;
        if (1 == this.duibi(i)) {
          this._list_arr = t.data.data;
          this._count_int = t.data.count;
          this.contentNode.destroyAllChildren();
          this.updateList();
        }
      } else {
        t.msg && cc.vv.Logic.addPopBox(t.msg);
      }
    }.bind(this), null, JSON.stringify(t));
  },
  duibi: function (t) {
    if (null == this._list_arr) {
      return true;
    }
    var i = this._list_arr[0];
    var n = t[0];
    return JSON.stringify(i) != JSON.stringify(n);
  },
  getInfo: function (t, i) {
    var n = {
      offset: t,
      length: 10,
      grade: i
    };
    cc.vv.Http.postRequest("/index/game/distribution", null, function (t) {
      if (1 == t.code) {
        this._list_arr = t.data.data;
        this._count_int = t.data.count;
        this.updateList();
      } else {
        t.msg && cc.vv.Logic.addPopBox(t.msg);
      }
    }.bind(this), null, JSON.stringify(n));
  },
  clickCopy: function () {
    cc.vv.Utils.webCopyString(cc.vv.UserInfo.url_str);
    if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.CHINESE) {
      cc.vv.Logic.addPopBox("复制成功");
    }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
      cc.vv.Logic.addPopBox("複製成功");
    }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
      cc.vv.Logic.addPopBox("CopySuccessful");
    }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.JAPANESE) {
      cc.vv.Logic.addPopBox("コピー成功");
    }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.KOREAN) {
      cc.vv.Logic.addPopBox("복사성공");
    }
  },
  clickLv1: function () {
    this._type_int = 0;
    this.contentNode.destroyAllChildren();
    this.getInfo(0, this._type_int);
  },
  clickLv2: function () {
    this._type_int = 1;
    this.contentNode.destroyAllChildren();
    this.getInfo(0, this._type_int);
  },
  updateList: function () {
    for (var t = 0; t < this._list_arr.length; t++) {
      var i = this._list_arr[t];
      var n = cc.instantiate(this.recordItem);
      n.getChildByName("nickNameLabel").getComponent(cc.Label).string = (this._type_int, i.user_id);
      n.getChildByName("timeLabel").getComponent(cc.Label).string = i.fx_time;
      n.getChildByName("cashLabel").getComponent(cc.Label).string = 0 == this._type_int ? i.a_money : i.b_money;
      this.contentNode.addChild(n);
    }
  },
  _onBottom: function () {
    this._localYema_int += 10;
    this._localYema_int < this._count_int && this.getInfo(this._localYema_int, this._type_int);
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});