const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    mask: cc.Node,
    shuzibenlun: cc.Node,
    shuziBox: cc.Node,
    jpNodes: [cc.Node],
    lightNodes: [cc.Node],
    centerNode: cc.Node,
    _local_pos_int: 1,
    _result_type_int: -1,
    _result_pos_arr: [],
    _result_num_int: 0,
    _result_money_arr: null,
    _isWin_bool: false,
    _win_callback: null,
    _playing: false,
    _win_music: 0
  },
  start: function () {   

    var t = cc.sys.localStorage.getItem("lastPos");
    t && (this._local_pos_int = parseInt(t));
    this._initPos();
    cc.vv.PrefabFactory.setContent();
  },
  _initPos: function () {
    this.pos_Children = this.centerNode.children;
    this.setPosShow(this._local_pos_int, true);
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
  setPlaying:function(state){
    this._playing = state;
  },
  restart: function () {
    this._playing = false;
    cc.vv.AudioMgr.pauseAll();
    this.stopAllAni();
    this.shuziBox.getComponent("ShuziBoxLogic").setNum("", true);
    cc.log("重新开始");
    this.mask.active = false;
    var t = this._result_pos_arr.length;
    this._local_pos_int = this._result_pos_arr[t - 1];
    cc.sys.localStorage.setItem("lastPos", this._local_pos_int);
    cc.log("新的位置" + this._local_pos_int);
    for (var i = 0; i < this.pos_Children.length; i++) {
      this.pos_Children[i].getChildByName("bg2").active = i + 1 == this._local_pos_int;
    }
  },
  stopAllAni: function () {
    this.unscheduleAllCallbacks();
  },
  play: function (t, i, n, e) {
    if (1 != this._playing) {
      this._playing = true;
      this._result_type_int = t;
      this._result_pos_arr = i;
      this._isWin_bool = n;
      this._win_callback = e;
      if (1 == t) {
        this.playNormal(3, this._local_pos_int, this._result_pos_arr[0]);
      } else {
        this.playLuck(3, this._local_pos_int, this._result_pos_arr[0]);
      }
      cc.log(this._result_pos_arr);
    } else {
      // if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.CHINESE) {
      //   cc.vv.Logic.addPopBox("开奖中！");
      // } else {
      //   cc.vv.Logic.addPopBox("Drawing in progress!");
      // }
    }
  },
  playNormal: function (t, i, n) {
    var e = new Array();
    var s = n - i;
    n < i && (s = 24 + n - i);
    cc.log("det_int" + s);
    cc.log("round_int" + t);
    for (var c = i; c <= 24 * t + i + s; c++) {
      e.push(c);
    }
    cc.log("转圈的数组" + e);
    var o = 1 + parseInt(8 * Math.random());
    cc.vv.AudioMgr.playSFX("sounds/normal/Y02" + o, false, function () { }.bind(this));
    this.showJp(-1, 1);
    this.cycleShow(e, {
      index_int: 0
    }, function () {
      cc.log("循环结束");
      this._result_callback();
    }.bind(this));
  },
  playLuck: function (t, i, n) {
    var e = new Array();
    var s = n - i;
    n < i && (s = 24 + n - i);
    for (var c = i; c <= 24 * t + i + s; c++) {
      e.push(c);
    }
    cc.vv.AudioMgr.playSFX("sounds/normal/Y024", false, function () { }.bind(this));
    this.showJp(-1, 1);
    this.cycleShow(e, {
      index_int: 0
    }, function () {
      if (-1 == this._result_type_int) {
        var t = parseInt(2 * Math.random()) + 6;
        cc.vv.AudioMgr.playSFX("sounds/fail/Y01" + t, false, function () {
          this._result_callback();
        }.bind(this));
      } else if (1e3 == this._result_type_int) {
        this.playShuaiDao();
      } else {
        this.shuziBox.getComponent("ShuziBoxLogic").gundong1(this._result_type_int, 30, function () {
          this.shuziBox.getComponent("ShuziBoxLogic").setNum(this._result_type_int);
          if (7777 == this._result_type_int) {
            this.playTnsh();
          } else if (4444 == this._result_type_int) {
            this.playDsixi();
          } else if (8888 == this._result_type_int) {
            this.playTlbb();
          } else if (5555 == this._result_type_int) {
            this.playXSanyuan();
          } else if (6666 == this._result_type_int) {
            this.playDSanyuan();
          } else if (9999 == this._result_type_int) {
            this.playDmg();
          } else if (3333 == this._result_type_int) {
            this.playHuoche();
          } else if (1111 == this._result_type_int) {
            this.playHuoche();
          } else {
            2222 == this._result_type_int && this.playHuoche();
          }
        }.bind(this));
      }
    }.bind(this));
  },
  playTnsh: function () {
    this.showJp(0, 1);
    cc.vv.PrefabFactory.loadPrefab("tnsh", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/lucky/Y122", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.startPlayTnshAni(2, .03, {
        index_int: 0
      }, function () {
        this.playShuaiDao();
      }.bind(this));
      this.startPlayTnshAni(8, .03, {
        index_int: 0
      }, null);
      this.startPlayTnshAni(14, .03, {
        index_int: 0
      }, null);
      this.startPlayTnshAni(20, .03, {
        index_int: 0
      }, null);
    }.bind(this), true);
  },
  startPlayTnshAni: function (t, i, n, e) {
    var s = n.index_int;
    var c = this.changeNumTo24(t + s);
    if (24 != s) {
      n.index_int++;
      this.setPosShow(c, true);
      this.scheduleOnce(function () {
        if (0 == parseInt((s + 1) % 6)) {
          this.scheduleOnce(function () {
            this.setPosShow(c, false);
            this.startPlayTnshAni(t, i, n, e);
          }.bind(this), .16);
        } else {
          this.scheduleOnce(function () {
            this.setPosShow(c, false);
          }.bind(this), .1);
          this.startPlayTnshAni(t, i, n, e);
        }
      }.bind(this), i);
    } else {
      e && e();
    }
  },
  playShuaiDao: function () {
    var t = new Array();
    for (var i = 0; i < this._result_pos_arr.length - 1; i++) {
      var n = this._result_pos_arr[i];
      var e = this._result_pos_arr[i + 1];
      t.push([n, e]);
    }
    this.startShuaiDaoAni(t, .1, {
      index_int: 0
    }, function () {
      this._result_callback();
    }.bind(this));
  },
  startShuaiDaoAni: function (t, i, n, e, s) {
    var c = n.index_int;
    if (c != t.length) {
      var o = t[c][0];
      var a = t[c][1];
      n.index_int++;
      var r = [3, 4, 9];
      var u = parseInt(3 * Math.random());
      var l = 5;
      0 == c && (l = 11);
      this.setPosShan(o, .1, l, function (s) {
        if (s % 2 == 0) {
          this.showJp(-1, 2);
          cc.vv.AudioMgr.playSFX("sounds/lukeyShan/Y00" + r[u], false, function () { }, false);
        }
        if (s == l) {
          this.showJp(0, 1);
          this.scheduleOnce(function () {
            var s = new Array();
            var r = 0;
            if (1 == (r = 2)) {
              o < a && (o += 24);
            } else {
              2 == r && a < o && (a += 24);
            }
            var u = new Array();
            if (1 == r) {
              for (var l = o; l >= a; l--) {
                0 == l || l == o || this.isInTheArray(this._result_pos_arr, c + 1, l) || u.push(l);
              }
            } else if (2 == r) {
              for (var h = o; h < a; h++) {
                0 == h || h == o || this.isInTheArray(this._result_pos_arr, c + 1, h) || u.push(h);
              }
            }
            cc.log("canUsePos_arr" + u);
            var d = 0;
            for (var p = 0; p < u.length && !(d > 3); p++) {
              var g = parseInt(u.length / 4);
              g < 2 || (p += g - 2 + parseInt(2 * Math.random()));
              s.push(u[p]);
              d++;
            }
            s.push(a);
            cc.log("pos_new_arr" + s);
            var v = 12 + parseInt(2 * Math.random());
            cc.vv.AudioMgr.playSFX("sounds/tnsh/Y0" + v, false, null);
            this.fastShow(s, {
              index_int: 0
            }, function () {
              this.startShuaiDaoAni(t, i, n, e, 2);
            }.bind(this));
          }.bind(this), .2);
        }
      }.bind(this));
    } else {
      e && e();
    }
  },
  isInTheArray: function (t, i, n) {
    for (var e = 0; e < i; e++) {
      if (30 == n) {
        cc.log("index_int" + i);
        cc.log("changeNumTo24" + this.changeNumTo24(t[e]));
        cc.log("pos_array" + t[e]);
      }
      if (this.changeNumTo24(t[e]) == this.changeNumTo24(n)) {
        return true;
      }
    }
    return false;
  },
  cycleShow: function (t, i, n) {
    var e = 0;
    var s = i.index_int;
    var c = false;
    if (s <= 5) {
      e = .3 - .05 * s;
    } else if (s > 5 && s < t.length - 6) {
      6 == s && cc.vv.AudioMgr.playSFX("sounds/normal/Y029", true, null, true);
      e = .01;
      c = true;
    } else {
      s == t.length - 6 && cc.vv.AudioMgr.playSFX("sounds/normal/Y030", false, function () {
        var t = 1 == this._result_type_int ? "sounds/normal/Y002" : "sounds/lucky/Y005";
        cc.vv.AudioMgr.playSFX(t, false, null, null);
      }.bind(this), true);
      e = .5 - .05 * (t.length - s);
    }
    if (i.index_int != t.length) {
      var o = t[i.index_int];
      o = this.changeNumTo24(o);
      this.setPosShow(o, true);
      var a = o - 1;
      o - 1 <= 0 && (a = 24);
      c && this.setPosShow(a, true);
      i.index_int++;
      this.scheduleOnce(function () {
        if (s == t.length - 6) {
          this.scheduleOnce(function () {
            c && this.setPosShow(a, false, true);
            this.setPosShow(o, false, true);
          }.bind(this), .3);
        } else if (s == t.length - 1) {
          c && this.setPosShow(a, false, true);
          this.setPosShow(o, true);
          this.node.getComponent("MenuLogic").addWinNum(o);
        } else {
          c && this.setPosShow(a, false, true);
          this.setPosShow(o, false, true);
        }
        this.cycleShow(t, i, n);
      }.bind(this), e);
    } else {
      n && n();
    }
  },
  fastShow: function (t, i, n) {
    var e = i.index_int;
    if (e != t.length) {
      if (t.length == e + 1) {
        if (4444 == this._result_type_int) {
          cc.vv.AudioMgr.playSFX("sounds/khc/Y001-3", false, null);
        } else {
          cc.vv.AudioMgr.playSFX("sounds/shuai/Y001", false, null);
        }
      }
      var s = t[i.index_int];
      s = this.changeNumTo24(s);
      this.setPosShow(s, true);
      i.index_int++;
      this.scheduleOnce(function () {
        if (e == t.length - 1) {
          this.setPosShow(s, true);
          this.node.getComponent("MenuLogic").addWinNum(s);
        } else {
          this.scheduleOnce(function () {
            this.setPosShow(s, false);
          }.bind(this), .05);
        }
        this.fastShow(t, i, n);
      }.bind(this), .05);
    } else {
      n && n();
    }
  },
  setPosShow: function (t, i) {
    this.pos_Children[t - 1].getChildByName("bg2").active = i;
  },
  setPosShan: function (t, i, n, e) {
    var s = this.pos_Children[t - 1].getChildByName("bg2");
    var c = 0;
    this.schedule(function () {
      s.active = !s.active;
      if (e) {
        e(c);
        c++;
      }
    }.bind(this), i, n);
  },
  changeNumTo24: function (t) {
    var i = t % 24;
    0 == i && (i = 24);
    return i;
  },
  _result_callback: function () {
    this.mask.active = true;
    var t = 1 == this._isWin_bool ? 1 : 0;
    this.showJp(0, 1);
    this.scheduleOnce(function () {
      var i = new Array();
      for (var n = 0; n < this._result_pos_arr.length; n++) {
        var e = this._result_pos_arr[n];
        var s = this.getShuiGuoType(e);
        0 != s && i.push(s);
      }
      if (1 == t) {
        this.playshuiguo(i, {
          index_int: 0
        }, function () {
          if (1 == this.node.getComponent("MenuLogic").isAutoPut_bool && this._win_callback) {
            cc.log("自动");
            return void this._win_callback();
          }
          this.showLight(-1, 1);
          for (var t = 0; t < this._result_pos_arr.length; t++) {
            var i = this._result_pos_arr[t];
            i = this.changeNumTo24(i);
            (0 != t || 10 != i && 22 != i) && this.setPosShan(i, .1);
          }
          var n = 1 + parseInt(3 * Math.random());
          cc.vv.AudioMgr.playSFX("sounds/" + n, true, function (t) {
            this._win_music = t;
            if (1 == this.node.getComponent("MenuLogic").isAutoPut_bool) {
              this._win_callback && this._win_callback();
            } else {
              this.shuziBox.getComponent("ShuziBoxLogic").gundong2();
              this._win_callback && this._win_callback();
            }
          }.bind(this), false);
        }.bind(this));
      } else {
        if (0 == this._result_pos_arr[0] && this._win_callback) {
          return void this._win_callback();
        }
        for (var c = 0; c < this._result_pos_arr.length; c++) {
          var o = this._result_pos_arr[c];
          (0 != c || 10 != o && 22 != o) && this.setPosShow(o, true);
        }
        this.playshuiguo(i, {
          index_int: 0
        }, function () {
          this._win_callback && this._win_callback();
        }.bind(this));
      }
    }.bind(this), .3);
  },
  setAutoShan: function (t) {
    var i = 0;
    for (var n = 0; n < this._result_pos_arr.length; n++) {
      var e = this._result_pos_arr[n];
      e = this.changeNumTo24(e);
      (0 != n || 10 != e && 22 != e) && this.setPosShan(e, .1, 3, function (n) {
        if (3 == n && 0 == i) {
          i = 1;
          t && t();
        }
      }.bind(this));
    }
  },
  showJp: function (t, i) {
    var n = .1;
    if (1 == i) {
      n = .5;
    } else {
      2 == i && (n = .05);
    }
    this.jp_sche && this.unschedule(this.jp_sche);
    if (0 == t) {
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
  playshuiguo: function (t, i, n) {
    var e = i.index_int;
    var s = 0;
    var c = 0;
    for (var o = 0; o < t.length; o++) {
      if (e == s) {
        c = t[o];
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
    } else if (15 == t || 16 == t) {
      i = 107;
    } else {
      3 != t && 4 != t || (i = 108);
    }
    return i;
  },
  playDsixi: function () {
    this.showJp(0, 1);
    cc.vv.PrefabFactory.loadPrefab("dsx", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/sixi/Y117", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.startPlayTnshAni(2, .04, {
        index_int: 0
      }, function () {
        this.playJiujiujiu();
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
  playJiujiujiu: function (t) {
    var i = this._result_pos_arr[0];
    var n = this._result_pos_arr[1];
    var e = new Array();
    var s = n - i;
    n < i && (s = 24 + n - i);
    for (var c = i; c <= i + s; c++) {
      e.push(c);
    }
    cc.vv.AudioMgr.playSFX("sounds/sixi/Y011", false, function () { }, true);
    this.jiujiujiuShow(e, {
      index_int: 0
    }, function () {
      this.showSixiShan(t, {
        index_int: 0
      }, function () {
        this.playShuaiDao();
      }.bind(this));
    }.bind(this));
  },
  jiujiujiuShow: function (t, i, n) {
    var e = i.index_int;
    if (e != t.length) {
      var s = t[i.index_int];
      s = this.changeNumTo24(s);
      this.setPosShow(s, true);
      i.index_int++;
      this.scheduleOnce(function () {
        if (e == t.length - 1) {
          this.setPosShow(s, false);
        } else {
          this.scheduleOnce(function () {
            this.setPosShow(s, false);
          }.bind(this), .05);
        }
        this.jiujiujiuShow(t, i, n);
      }.bind(this), .035);
    } else {
      n && n();
    }
  },
  showSixiShan: function (t, i, n) {
    var e = this;
    if (3 != i.index_int) {
      cc.vv.AudioMgr.playSFX("sounds/lukeyShan/Y009", false, function () { }, true);
      i.index_int++;
      var s = null != t ? t : this._result_pos_arr;
      var c = function (c) {
        var o = s[c];
        e.setPosShan(o, .1, 3, function (e) {
          if (3 == e) {
            this.setPosShan(this.changeNumTo24(o + 1), .1, 3, function () { });
            this.setPosShan(this.changeNumTo24(o - 1), .1, 3, function (e) {
              cc.log("showSixiShan" + e);
              3 == e && 3 == c && this.showSixiShan(t, i, n);
            }.bind(this));
          }
        }.bind(e));
      };
      for (var o = 1; o < s.length; o++) {
        c(o);
      }
    } else {
      n && n();
    }
  },
  playTlbb: function () {
    this.showJp(0, 1);
    cc.vv.PrefabFactory.loadPrefab("tlbb", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/tlbb/Y123", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.startPlayTnshAni(2, .04, {
        index_int: 0
      }, function () {
        this.playShuaiDao();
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
  playXSanyuan: function () {
    this.showJp(0, 1);
    cc.vv.PrefabFactory.loadPrefab("xsy", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/sy/Y115", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.startPlayTnshAni(2, .04, {
        index_int: 0
      }, function () {
        this.playJiujiujiu();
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
  playDSanyuan: function () {
    this.showJp(0, 1);
    cc.vv.PrefabFactory.loadPrefab("dsy", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/sy/Y114", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.startPlayTnshAni(2, .04, {
        index_int: 0
      }, function () {
        this.playJiujiujiu();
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
  playDmgJiujiujiu: function (t) {
    var i = this._result_pos_arr[0];
    var n = this._result_pos_arr[1];
    var e = new Array();
    var s = n - i;
    n < i && (s = 24 + n - i);
    for (var c = i; c <= i + s; c++) {
      e.push(c);
    }
    cc.vv.AudioMgr.playSFX("sounds/sixi/Y011", false, function () { }, true);
    this.jiujiujiuShow(e, {
      index_int: 0
    }, function () {
      var t = this;
      var i = function (i) {
        var n = i + 1;
        t.setPosShan(n, .6, 7, function (t) {
          if (0 == i && t % 2 == 0) {
            this.showJp(-1, 2);
            cc.vv.AudioMgr.playSFX("sounds/sixi/Y011", false, function () { }, true);
          }
          0 == i && 7 == t && this.playShuaiDao();
        }.bind(t));
      };
      for (var n = 0; n < 24; n++) {
        i(n);
      }
    }.bind(this));
  },
  playDmg: function () {
    this.showJp(0, 1);
    cc.vv.PrefabFactory.loadPrefab("dmg", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/manguan/Y120", false, function () {
      cc.vv.AudioMgr.playSFX("sounds/tnsh/Y015", false, function () { }.bind(this), true);
      this.playDmgJiujiujiu();
    }.bind(this), true);
  },
  playHuoche: function () {
    cc.vv.PrefabFactory.loadPrefab("khc", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
    cc.vv.AudioMgr.playSFX("sounds/khc/Y124", false, function () {
      var t = this._result_pos_arr[0];
      var i = this._result_pos_arr[this._result_pos_arr.length - 1];
      var n = new Array();
      var e = i - t;
      i < t && (e = 24 + i - t);
      for (var s = t; s <= 144 + t + e; s++) {
        n.push(s);
      }
      var c = 1 + parseInt(8 * Math.random());
      cc.vv.AudioMgr.playSFX("sounds/normal/Y02" + c, false, function () { }.bind(this));
      this.showJp(-1, 1);
      this.huoCheCycleShow(n, {
        index_int: 0
      }, function () {
        this.playZhazhazha();
      }.bind(this));
    }.bind(this));
  },
  huoCheCycleShow: function (t, i, n) {
    var e = this._result_pos_arr.length - 1;
    var s = 0;
    var c = i.index_int;
    if (c < 11) {
      s = .1;
    } else if (c >= 11 && c < t.length - e - 5) {
      11 == c && cc.vv.AudioMgr.playSFX("sounds/khc/Y019", false, null, true);
      s = .005 + .001 * parseInt(c / 10);
    } else {
      s = .1;
    }
    if (i.index_int != t.length) {
      var o = t[i.index_int];
      o = this.changeNumTo24(o);
      this.setPosShow(o, true);
      i.index_int++;
      this.scheduleOnce(function () {
        if (c >= 11 && c < t.length - e - 5) {
          this.scheduleOnce(function () {
            this.setPosShow(o, false, true);
          }.bind(this), s * e);
        } else if (c < 11) {
          this.setPosShow(o, false, true);
        } else {
          c >= t.length - e || this.scheduleOnce(function () {
            this.setPosShow(o, false, true);
          }.bind(this), s * e);
        }
        this.huoCheCycleShow(t, i, n);
      }.bind(this), s);
    } else {
      n && n();
    }
  },
  playZhazhazha: function () {
    var t = this._result_pos_arr[this._result_pos_arr.length - 1];
    t = this.changeNumTo24(t);
    cc.log("炸完了" + t);
    for (var i = 1; i <= 24; i++) {
      if (i != t) {
        this.setPosShow(i, false);
      } else {
        this.setPosShow(i, true);
      }
    }
    this.node.getComponent("MenuLogic").addWinNum(t);
    this.showOnePos({
      index_int: 0
    }, function () {
      this._result_callback();
    }.bind(this));
  },
  showOnePos: function (t, i) {
    var n = t.index_int;
    if (n != this._result_pos_arr.length - 1) {
      var e = this._result_pos_arr[this._result_pos_arr.length - n - 2];
      e = this.changeNumTo24(e);
      t.index_int++;
      var s = [4, 5, 4, 5, 4, 4, 5, 5];
      if (9 == this._result_pos_arr.length) {
        s = [4, 5, 4, 5, 4, 4, 5, 5];
      } else if (8 == this._result_pos_arr.length) {
        s = [4, 5, 5, 4, 4, 5, 5];
      } else if (7 == this._result_pos_arr.length) {
        s = [4, 5, 4, 4, 5, 5];
      } else if (6 == this._result_pos_arr.length) {
        s = [4, 5, 4, 4, 5];
      } else if (5 == this._result_pos_arr.length) {
        s = [4, 5, 4, 5];
      } else {
        4 == this._result_pos_arr.length && (s = [4, 4, 5]);
      }
      cc.vv.AudioMgr.playSFX("sounds/khc/Y001-" + s[t.index_int - 1], false, function () { }.bind(this));
      this.scheduleOnce(function () {
        this.setPosShow(e, true);
        this.node.getComponent("MenuLogic").addWinNum(e);
        this.showOnePos(t, i);
      }.bind(this), .5);
    } else {
      i && i();
    }
  },
  clickExit: function () {
    if (1 != this._playing) {
      cc.sys.localStorage.setItem("sg_pwd", "");
      cc.director.loadScene("login");
      //window.history.back();
    } else {
      switch(LanguageManager.getInstance().getCurrentLanguage()){
          case  LanguageType.ENGLISH:{
              cc.vv.Logic.addPopBox("You cannot exit during the lottery draw!");
          }break;
          case  LanguageType.TRADITIONALCHINESE:{
            cc.vv.Logic.addPopBox("開獎中不能退出！");
          }break;
          case  LanguageType.JAPANESE:{
            cc.vv.Logic.addPopBox("抽選中は退出できません");
          }break;
          case  LanguageType.KOREAN:{
            cc.vv.Logic.addPopBox("추첨 중에는 나갈 수 없습니다");
          }break;
      }
    }
  }
});