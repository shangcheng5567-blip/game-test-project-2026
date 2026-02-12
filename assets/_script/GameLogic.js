cc.Class({
  extends: cc.Component,
  properties: {
    jpNodes: [cc.Node],
    lightNodes: [cc.Node],
    centerNode: cc.Node,
    _local_pos_int: 1,
    _result_type_int: -1,
    _result_pos_arr: []
  },
  start: function () {
    cc.vv.PrefabFactory.setContent();
    this._initPos();
    this.getUserInfo();
  },
  initMgr: function () {
    cc.vv = {};
    cc.vv.Http = require("HTTP");
    cc.vv.Logic = require("Logic");
    cc.vv.AudioMgr = require("AudioMgr");
    cc.vv.PrefabFactory = require("PrefabFactory");
    cc.vv.AudioMgr.init();
    cc.vv.Utils = require("Utils");
  },
  _initPos: function () {
    this.pos_Children = this.centerNode.children;
    cc.log(this.pos_Children.length);
    this.setPosShow(this._local_pos_int, 0);
  },
  getUserInfo: function () {
    console.log(33);
    cc.vv.Http.postRequest("/index/login/user_info", null, function (t) {
     // "登录成功" == t.msg || cc.vv.Logic.addPopBox(t.msg);
    }.bind(this), null, "");
  },
  play: function () {
    this._result_type_int = 1;
    this._result_pos_arr = [10];
    this.playNormal();
  },
  playNormal: function () {
    cc.vv.AudioMgr.playSFX("sounds/normal/Y024", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/normal/Y029", true, null);
    }.bind(this));
    var t = this._result_pos_arr[0];
    this._playIndex_int = 0;
    this._pos_arr1 = new Array();
    var i = t - this._local_pos_int;
    t < this._local_pos_int && (i = 24 + t - this._local_pos_int);
    for (var n = this._local_pos_int; n <= 72 + this._local_pos_int + i; n++) {
      this._pos_arr1.push(n);
    }
    this.showJp(-1, 1);
    this.startNormalAni(this._pos_arr1, .01, {
      playIndex_int: this._playIndex_int
    }, this._result_callback.bind(this));
  },
  startNormalAni: function (t, i, n, e) {
    if (t.length != n.playIndex_int) {
      var s = i;
      if (n.playIndex_int < 1) {
        s = 20 * i;
      } else if (n.playIndex_int < 2) {
        s = 19 * i;
      } else if (n.playIndex_int < 3) {
        s = 18 * i;
      } else if (n.playIndex_int < 4) {
        s = 17 * i;
      } else if (n.playIndex_int < 5) {
        s = 16 * i;
      } else if (n.playIndex_int == t.length - 5) {
        setTimeout(function () {
          cc.vv.AudioMgr.playSFX("sounds/normal/Y030", false, function () {
            var t = "";
            t = 1 == this._result_type_int ? "sounds/normal/Y002" : "sounds/lucky/Y005";
            cc.vv.AudioMgr.playSFX(t, false, function () {
              e && e();
            }, null);
          }.bind(this), true);
        }.bind(this), 1e3 * s);
        s = i * (n.playIndex_int - t.length + 35);
      } else {
        n.playIndex_int > t.length - 5 && (s = i * (n.playIndex_int - t.length + 35));
      }
      cc.log("时间" + s);
      var c = this.changeNumTo24(t[n.playIndex_int]);
      setTimeout(function () {
        if (t.length == n.playIndex_int) {
          this.setPosShow(c, 0);
        } else {
          if (1 == n.playIndex_int) {
            this.setPosShow(c, 2e3 * s, true);
          } else if (n.playIndex_int > 8 && n.playIndex_int < t.length - 6) {
            this.setPosShow(c, 2e3 * s);
          } else {
            this.setPosShow(c, 1e3 * s);
          }
          this.startNormalAni(t, i, n, e);
        }
      }.bind(this), 1e3 * s);
      n.playIndex_int++;
    }
  },
  playLuck: function () {
    cc.vv.AudioMgr.playSFX("sounds/normal/Y024", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/normal/Y029", true, null);
    }.bind(this));
    var t = this._result_pos_arr[0];
    this._playIndex_int = 0;
    this._pos_arr1 = new Array();
    var i = t - this._local_pos_int;
    t < this._local_pos_int && (i = 24 + t - this._local_pos_int);
    for (var n = this._local_pos_int; n <= 72 + this._local_pos_int + i; n++) {
      this._pos_arr1.push(n);
    }
    this.showJp(-1, 1);
    var e = null;
    7777 == this._result_type_int && (e = this.playTnsh.bind(this));
    this.startNormalAni(this._pos_arr1, .01, {
      playIndex_int: this._playIndex_int
    }, e);
  },
  playTnsh: function () {
    this.showJp(0, 1);
    cc.vv.AudioMgr.playSFX("sounds/lucky/Y122", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.startPlayTnshAni(2, .04, {
        index_int: 0
      }, function () {
        this.playShuaiDao(this._result_pos_arr, .02, {
          index_int: 0
        }, function () {
          this._result_callback();
        }.bind(this));
      }.bind(this));
      this.startPlayTnshAni(8, .04, {
        index_int: 0
      }, null);
      this.startPlayTnshAni(14, .04, {
        index_int: 0
      }, null);
      this.startPlayTnshAni(20, .04, {
        index_int: 0
      }, null);
    }.bind(this), true);
  },
  startPlayTnshAni: function (t, i, n, e) {
    var s = n.index_int;
    var c = this.changeNumTo24(t + s);
    cc.log("local_pos_int" + c);
    n.index_int++;
    setTimeout(function () {
      if (24 == s) {
        e && e();
      } else if (0 == parseInt((s + 1) % 6)) {
        cc.log("parseInt((index_int + 1) % 6)" + parseInt((s + 1) % 6));
        this.setPosShow(c, 200);
        setTimeout(function () {
          this.startPlayTnshAni(t, i, n, e);
        }.bind(this), 200);
      } else {
        this.setPosShow(c, 1e3 * i + 100);
        this.startPlayTnshAni(t, i, n, e);
      }
    }.bind(this), 1e3 * i);
  },
  playShuaiDao: function (t, i, n, e) {
    var s = n.index_int;
    var c = this.changeNumTo24(t[s]);
    var o = this.changeNumTo24(t[s + 1]);
    n.index_int++;
    if (t.length != s + 1) {
      this._pos_arr1 = new Array();
      var a = o - c;
      o < c && (a = 24 + o - c);
      var r = 2;
      for (var u = c + r; u < c + a; u++) {
        this._pos_arr1.push(u);
        u += r;
        r++;
      }
      this._pos_arr1.push(o);
      var l = 9 + parseInt(5 * Math.random());
      9 == l && (l = "09");
      this.startShanshu([c, c, c, c, c], l, .2, {
        index_int: 0
      }, function () {
        this.startShuaiDaoAni(this._pos_arr1, .03, {
          index_int: 0
        }, function () {
          this.playShuaiDao(t, i, n, e);
        }.bind(this));
      }.bind(this));
    } else {
      e && e();
    }
  },
  startShanshu: function (t, i, n, e, s) {
    var c = e.index_int;
    var o = this.changeNumTo24(t[c]);
    e.index_int++;
    setTimeout(function () {
      if (t.length == c) {
        s && s();
      } else {
        cc.vv.AudioMgr.playSFX("sounds/tnsh/Y004", false, null);
        if (t.length == c + 1) {
          this.setPosShow(o, 0);
        } else {
          this.setPosShow(o, 500 * n, true);
        }
        this.startShanshu(t, i, n, e, s);
      }
    }.bind(this), 1e3 * n);
  },
  startShuaiDaoAni: function (t, i, n, e) {
    var s = ["03", "13"];
    var c = 1 + parseInt(1 * Math.random());
    cc.log("num_int" + c);
    var o = n.index_int;
    var a = this.changeNumTo24(t[o]);
    n.index_int++;
    setTimeout(function () {
      if (t.length == o) {
        e && e();
      } else {
        if (t.length == o + 1) {
          cc.vv.AudioMgr.playSFX("sounds/shuai/Y001", false, function () { });
          this.setPosShow(a, 0);
        } else {
          cc.vv.AudioMgr.playSFX("sounds/tnsh/Y0" + s[c], false, null);
          this.setPosShow(a, 1e3 * i);
        }
        this.startShuaiDaoAni(t, i, n, e);
      }
    }.bind(this), 1e3 * i);
  },
  setPosShow: function (t, i, n) {
    cc.log("展示的位置" + t);
    var e = this.pos_Children[t - 1].getChildByName("bg2");
    var s = e.active;
    e.active = true;
    if (!(0 == i)) {
      if (i > 0 && i < 1) {
        this.pos_Children[t - 1].index = 0;
        this.schedule(function () {
          e.active = !e.active;
        }.bind(this), i);
      } else {
        0 != s && 1 != n || this.scheduleOnce(function () {
          e.active = false;
        }.bind(this), parseFloat(i / 1e3));
      }
    }
    return i;
  },
  changeNumTo24: function (t) {
    var i = t % 24;
    0 == i && (i = 24);
    return i;
  },
  setPosHide: function () { },
  stopAllAni: function () {
    this.unscheduleAllCallbacks();
  },
  showJp: function (t, i) {
    var n = .1;
    1 == i && (n = .5);
    if (0 == t) {
      this.jp_sche && this.unschedule(this.jp_sche);
      this.jpNodes[1].active = false;
    } else if (-1 == t) {
      this.jp_sche = function () {
        this.jpNodes[1].active = !this.jpNodes[1].active;
      }.bind(this);
      this.schedule(this.jp_sche, n);
    } else {
      this.jp_sche && this.unschedule(this.jp_sche);
      this.jpNodes[1].active = true;
    }
  },
  showLight: function (t, i) {
    var n = .1;
    1 == i && (n = .5);
    if (0 == t) {
      this.light_sche && this.unschedule(this.light_sche);
      this.lightNodes[1].active = false;
      this.lightNodes[0].active = true;
    } else if (-1 == t) {
      this.light_sche = function () {
        this.lightNodes[1].active = !this.lightNodes[1].active;
        this.lightNodes[0].active = !this.lightNodes[0].active;
      }.bind(this);
      this.schedule(this.light_sche, n);
    } else {
      this.light_sche && this.unschedule(this.light_sche);
      this.lightNodes[1].active = true;
      this.lightNodes[0].active = false;
    }
  },
  _result_callback: function () {
    parseInt(2 * Math.random());
    this.showJp(0, 1);
    cc.log("win_int1");
    var t = {};
    for (var i = 0; i < this._result_pos_arr.length; i++) {
      var n = this._result_pos_arr[i];
      cc.log("pos_int" + n);
      var e = this.getShuiGuoType(n);
      if (0 != e) {
        cc.log("type_int" + n);
        t[e + ""] = 1;
      }
    }
    this.playshuiguo(t, {
      index_int: 0
    }, function () {
      this.showLight(-1, 1);
      for (var t = 0; t < this._result_pos_arr.length; t++) {
        var i = this._result_pos_arr[t];
        this.setPosShow(i, .1, true);
      }
      var n = 1 + parseInt(2 * Math.random());
      cc.vv.AudioMgr.playSFX("sounds/win" + n, true, function () { }, false);
    }.bind(this));
  },
  playshuiguo: function (t, i, n) {
    var e = i.index_int;
    var s = 0;
    var c = 0;
    for (var o in t) {
      if (e == s) {
        c = parseInt(o);
        break;
      }
      s++;
    }
    if (0 != c) {
      i.index_int++;
      cc.vv.AudioMgr.playSFX("sounds/shuiguo/Y" + c, false, function () {
        this.playshuiguo(t, i, n);
      }.bind(this), false);
    } else {
      n && n();
    }
  },
  getShuiGuoType: function (t) {
    var i = 0;
    if (5 == t || 6 == t || 11 == t || 17 == t || 23 == t) {
      i = 101;
    } else if (1 == t || 12 == t || 13 == t) {
      i = 102;
    } else if (7 == t || 18 == t || 19 == t) {
      i = 103;
    } else if (14 == t || 2 == t || 24 == t) {
      i = 104;
    } else if (8 == t || 9 == t) {
      i = 105;
    } else if (20 == t || 21 == t) {
      i = 106;
    } else {
      15 != t && 16 != t || (i = 107);
    }
    return i;
  }
});