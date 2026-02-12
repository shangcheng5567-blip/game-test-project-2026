const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    shuziyue: cc.Node,
    shuzibenlun: cc.Node,
    idLabel: cc.Label,
    headSp: cc.Sprite,
    numNode: cc.Node,
    zuoBt: cc.Button,
    youBt: cc.Button,
    daBt: cc.Button,
    xiaoBt: cc.Button,
    allAddBt: cc.Button,
    addClearBt: cc.Button,
    startBt: cc.Button,
    unStartBt: cc.Button,
    moreNode: cc.Node,
    touchMask: cc.Node,
    titleIcon_en: cc.Node,
    titleIcon_ch: cc.Node,
    isAutoPut_bool: false,
    putButtons: [cc.Node],
    _kaishiBiDdaxiao_bool: false,
    _local_index_int: 0,
    _stopAuto: false
  },
  start: function () {
    this.moreNode.active = false;
    this.shuzibenlun.getComponent("ShuziBoxLogic").setNum("0");
    this.getUserInfo();
    this.initButtonListener();
    this.initNum();
    this.initButton();
    cc.vv.AudioMgr.closeBgm();
    this.shuziyue.getComponent("ShuziBoxLogic").setNum(cc.vv.UserInfo.balance + "");
    //                this.sc(this.updateYueInfo, 100),
    cc.vv.UserInfo.allPut_int = 0;
    this.touchMask.on(cc.Node.EventType.TOUCH_END, () => {
      this.moreNode.active = false;
      this.touchMask.active = false;

      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        this.titleIcon_ch.active = false;
        this.titleIcon_en.active = true;
      } else {
        this.titleIcon_ch.active = true;
        this.titleIcon_en.active = false;
      }
    }, this);

    if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
      this.titleIcon_ch.active = false;
      this.titleIcon_en.active = true;
    } else {
      this.titleIcon_ch.active = true;
      this.titleIcon_en.active = false;
    }
  },
  loadRes: function () {
    cc.loader.loadResDir("Ani/", function (t, i, n) { }.bind(this), null);
  },
  yueAdd: function (t) {
    var i = this.shuzibenlun.getComponent("ShuziBoxLogic").getNum();
    this.shuzibenlun.getComponent("ShuziBoxLogic").setNum(parseInt(i) + t + "");
  },
  initNum: function (t) {
    if (null != t) {
      var i = this.numNode.children;
      for (var n = 0; n < i.length; n++) {
        var e = i[n].getComponent("ShuziBoxLogic").getNum();
        if (0 != e && parseInt(t[n]) > 0) {
          i[n].getComponent("ShuziBoxLogic").setNum(e + "");
        } else {
          i[n].getComponent("ShuziBoxLogic").setNum("0");
        }
      }
    } else {
      var s = this.numNode.children;
      for (var c = 0; c < s.length; c++) {
        s[c].getComponent("ShuziBoxLogic").setNum("0");
      }
    }
  },
  getIndexById: function (t) {
    var i = [4, 16, 20, 8, 2, 19, 13, 5];
    for (var n = 0; n < i.length; n++) {
      if (i[n] == t) {
        return n + 1;
      }
    }
  },
  setNumArray: function (t) {
    var i = this.numNode.children;
    for (var n = 0; n < t.length; n++) {
      var e = t[n];
      var s = this.getIndexById(parseInt(e[0]));
      var c = parseInt(e[1]);
      i[s - 1].getComponent("ShuziBoxLogic").setNum(c + "");
    }
  },
  getPosNum: function (t) {
    var i = this.numNode.children[t - 1].getComponent("ShuziBoxLogic").getNum();
    return parseInt(i);
  },
  initButton: function () {
    this._kaishiBiDdaxiao_bool = false;
    for (var t = 0; t < this.putButtons.length; t++) {
      this.putButtons[t].getComponent(cc.Button).interactable = true;
    }
    this.zuoBt.interactable = false;
    this.youBt.interactable = false;
    this.daBt.interactable = false;
    this.xiaoBt.interactable = false;
    this.allAddBt.interactable = true;
    this.addClearBt.interactable = true;
    this.startBt.interactable = true;
  },
  setBidaxiao: function () {
    this._kaishiBiDdaxiao_bool = true;
    for (var t = 0; t < this.putButtons.length; t++) {
      this.putButtons[t].getComponent(cc.Button).interactable = false;
    }
    this.zuoBt.interactable = true;
    this.youBt.interactable = true;
    this.daBt.interactable = true;
    this.xiaoBt.interactable = true;
    this.allAddBt.interactable = false;
    this.addClearBt.interactable = false;
    this.startBt.interactable = true;
  },
  setAllNo: function () {
    for (var t = 0; t < this.putButtons.length; t++) {
      this.putButtons[t].getComponent(cc.Button).interactable = false;
    }
    this.zuoBt.interactable = false;
    this.youBt.interactable = false;
    this.daBt.interactable = false;
    this.xiaoBt.interactable = false;
    this.allAddBt.interactable = false;
    this.addClearBt.interactable = false;
    this.startBt.interactable = false;
  },
  setOtherNo: function () {
    for (var t = 0; t < this.putButtons.length; t++) {
      this.putButtons[t].getComponent(cc.Button).interactable = false;
    }
    this.zuoBt.interactable = false;
    this.youBt.interactable = false;
    this.daBt.interactable = false;
    this.xiaoBt.interactable = false;
    this.allAddBt.interactable = false;
    this.addClearBt.interactable = false;
    this.startBt.interactable = true;
  },
  setIndexAdd: function (t) {
    var i = this.numNode.children;
    var n = 0;
    for (var e = 1; e <= 8; e++) {
      var s = i[e - 1].getComponent("ShuziBoxLogic").getNum();
      "0" != s && (n += parseInt(s));
    }
    if (n >= cc.vv.UserInfo.balance) {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
        cc.vv.Logic.addPopBox("余额不足");
      } else {
        cc.vv.Logic.addPopBox("Not enough money");
      }
      this._stopAuto = true;
      this.initButton();
      this.clickCancelAuto();
      return true;
    }
    var c = i[t - 1].getComponent("ShuziBoxLogic").getNum();
    c = parseInt(c);
    if (++c >= 99) {
      c = 99;
      this.putButtons[t - 1].getComponent(cc.Button).interactable = false;
    }
    i[t - 1].getComponent("ShuziBoxLogic").setNum(c + "");
    return false;
  },
  updateYueInfo: function (t) {
    console.log("111");
    0 == this.node.getComponent("PlayLogic")._playing && cc.vv.Http.postRequest("/index/login/user_info", null, function (i) {
      if (1 == i.code) {
        cc.vv.UserInfo.userId = i.data.id + "";
        cc.vv.UserInfo.img = i.data.img + "";
        cc.vv.UserInfo.balance = parseInt(i.data.balance);
        this.updateData(t);
      } else {
        cc.vv.Logic.addPopBox(i.msg);
      }
    }.bind(this), null, "");
  },
  getUserInfo: function (t) {
    console.log(123);
    cc.vv.Http.postRequest("/index/login/user_info", null, function (i) {
      if (1 == i.code) {
        cc.vv.UserInfo.userId = i.data.id + "";
        cc.vv.UserInfo.img = i.data.img + "";
        cc.vv.UserInfo.balance = parseInt(i.data.balance);
        this.updateData(t);
      } else {
        cc.vv.Logic.addPopBox(i.msg);
      }
    }.bind(this), null, "");
  },
  updateData: function (t) {
    this.idLabel.string = "ID:" + cc.vv.UserInfo.userId;
    if (!t) {
      cc.vv.UserInfo.url_str.split("?");
      cc.loader.load(cc.vv.UserInfo.img, function (t, i) {
        this.headSp.spriteFrame = t ? null : new cc.SpriteFrame(i);
      }.bind(this));
    }
    this.shuziyue.getComponent("ShuziBoxLogic").setNum(cc.vv.UserInfo.balance - cc.vv.UserInfo.allPut_int + "");
  },
  updateYue: function () {
    this.shuziyue.getComponent("ShuziBoxLogic").setNum(cc.vv.UserInfo.balance - cc.vv.UserInfo.allPut_int + "");
  },
  clickRule: function () {
    cc.vv.PrefabFactory.loadPrefab("ruleLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickCharge: function () {
    cc.vv.PrefabFactory.loadPrefab("chargeLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickCenter: function () {
    cc.vv.PrefabFactory.loadPrefab("centerLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickGetMoney: function () {
    cc.vv.PrefabFactory.loadPrefab("getMoneyLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickGameRecord: function () {
    cc.vv.PrefabFactory.loadPrefab("gameRecordLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickPush: function () {
    cc.vv.PrefabFactory.loadPrefab("pushLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickSet: function () {
    cc.vv.PrefabFactory.loadPrefab("setLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },

  clickMore() {
    this.moreNode.active = !this.moreNode.active;
    this.touchMask.active = this.moreNode.active;

    if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
      this.titleIcon_ch.active = false;
      this.titleIcon_en.active = true;
    } else {
      this.titleIcon_ch.active = true;
      this.titleIcon_en.active = false;
    }
  },

  clickefu: function () {
    //cc.vv.PrefabFactory.loadPrefab("kefuLayer", function (t) {
    //  var i = cc.instantiate(t);
    //  cc.vv.PrefabFactory.addLayer(i);
    //});
    //window.open("https://www.baidu.com/");
    window.location.href = "https://www.baidu.com/"
  },
  initButtonListener: function () {
    for (var t = 0; t < this.putButtons.length; t++) {
      this.putButtons[t].index_int = t + 1;
      this.initTouchListener(this.putButtons[t]);
    }
  },
  clickCancelAuto: function () {
    this.startBt.node.active = true;
    this.unStartBt.node.active = false;
    this.isAutoPut_bool = false;
  },
  updateTime: function () {
    this.detTime_int++;
    if (1 == this.detTime_int) {
      if (10 == this._local_index_int) {
        this.startBt.node.active = false;
        this.unStartBt.node.active = true;
        this.isAutoPut_bool = true;
        this.clickKaishi();
      } else if (11 == this._local_index_int) {
        this.schedule(this.clickZuo, .05);
      } else if (12 == this._local_index_int) {
        this.schedule(this.clickYou, .05);
      } else {
        cc.log("开始自动");
        if (!this.putButtons[this._local_index_int - 1].getComponent(cc.Button).interactable) {
          return;
        }
        this.schedule(this.kaishi, .05);
      }
    }
  },
  initTouchListener: function (t) {
    var i = t.index_int;
    this.detTime_int = 0;
    var n = this;
    t.on(cc.Node.EventType.TOUCH_START, function () {
      if (n.putButtons[i - 1].getComponent(cc.Button).interactable) {
        n._local_index_int = i;
        n.detTime_int = 0;
        n.schedule(n.updateTime, .5);
      }
    });
    t.on(cc.Node.EventType.TOUCH_END, function () {
      n.unschedule(n.updateTime);
      if (-1 != n.detTime_int) {
        if (n.detTime_int >= 1) {
          cc.log("关闭自动");
          n.unschedule(n.kaishi);
          if (11 == n._local_index_int) {
            n.unschedule(n.clickZuo);
          } else {
            12 == n._local_index_int && n.unschedule(n.clickYou);
          }
        } else if (10 == n._local_index_int) {
          1 == n.startBt.interactable && n.clickKaishi();
        } else if (11 == n._local_index_int) {
          n.clickZuo();
        } else if (12 == n._local_index_int) {
          n.clickYou();
        } else {
          cc.log("按一下");
          n._stopAuto = false;
          n.kaishi();
        }
        n.detTime_int = -1;
      }
    });
    t.on(cc.Node.EventType.TOUCH_CANCEL, function () {
      n.unschedule(n.updateTime);
      if (-1 != n.detTime_int) {
        if (n.detTime_int >= 1) {
          n.unschedule(n.kaishi);
          if (11 == n._local_index_int) {
            n.unschedule(n.clickZuo);
          } else {
            12 == n._local_index_int && n.unschedule(n.clickYou);
          }
        }
        n.detTime_int = -1;
      }
    });
  },
  kaishi: function () {
    if (1 == this._stopAuto) {
      cc.log("kaishi" + this._stopAuto);
      this.unschedule(this.kaishi);
      return void (this._stopAuto = false);
    }
    if (this.putButtons[this._local_index_int - 1].getComponent(cc.Button).interactable) {
      if (9 == this._local_index_int) {
        for (var t = 1; t <= 8; t++) {
          if (1 == this.setIndexAdd(t)) {
            break;
          }
        }
        this.getAllPut();
        cc.vv.AudioMgr.playSFX("sounds/anniu/Y210", false, null, false);
      } else {
        this.setIndexAdd(this._local_index_int);
        this.getAllPut();
        cc.vv.AudioMgr.playSFX("sounds/anniu/Y20" + (9 - this._local_index_int), false, null, false);
      }
    }
  },
  clickKaishi: function (t) {
    this.updateYueInfo();
    if (1 == this._kaishiBiDdaxiao_bool) {
      this.initButton();
      this.initNum();
      this.node.getComponent("PlayLogic").restart();
      cc.vv.UserInfo.balance += parseInt(this.shuzibenlun.getComponent("ShuziBoxLogic").getNum());
      cc.vv.AudioMgr.playSFX("sounds/anniu/push_coin", false, null, false);
      return void this.shuzibenlun.getComponent("ShuziBoxLogic").jianDao0(5, function () {
        this.shuziyue.getComponent("ShuziBoxLogic").setNum(cc.vv.UserInfo.balance + "");
      }.bind(this));
    }
    var i = [4, 16, 20, 8, 2, 19, 13, 5];
    var n = new Array();
    var e = this.numNode.children;
    var s = 0;
    for (var c = 1; c <= 8; c++) {
      var o = e[c - 1].getComponent("ShuziBoxLogic").getNum();
      if ("0" != o) {
        s += parseInt(o);
        var a = i[c - 1];
        n.push([a, o]);
      }
    }
    if (0 == s) {
      var r = cc.sys.localStorage.getItem("fruits_arr");
      var u = cc.sys.localStorage.getItem("money");
      if ("" == r || null == r) {
        if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
          cc.vv.Logic.addPopBox("请先下注");
        } else {
          cc.vv.Logic.addPopBox("Please place your bet first");
        }
        return void this.clickCancelAuto();
      }
      n = JSON.parse(r);
      s = parseInt(u);
      if (cc.vv.UserInfo.balance < s) {
        if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
          cc.vv.Logic.addPopBox("余额不足");
        } else {
          cc.vv.Logic.addPopBox("Not enough money");
        }
        this._stopAuto = false;
        this.initButton();
        return void this.clickCancelAuto();
      }
      this.setNumArray(n);
      this.getAllPut();
    }
    if (cc.vv.UserInfo.balance < s) {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
        cc.vv.Logic.addPopBox("余额不足");
      } else {
        cc.vv.Logic.addPopBox("Not enough money");
      }
      this._stopAuto = false;
      this.initButton();
      return void this.clickCancelAuto();
    }
    cc.sys.localStorage.setItem("fruits_arr", JSON.stringify(n));
    cc.sys.localStorage.setItem("money", JSON.stringify(s));
    var l = {
      fruits: n,
      money: s
    };
    console.log("setAllNo");
    this.setAllNo();
    var h = setTimeout(function () {
      this.initButton();
      cc.vv.PrefabFactory._mask && (cc.vv.PrefabFactory._mask.active = false);
    }.bind(this), 500);
    cc.vv.Http.postRequest("/index/game/get_gift", null, function (t) {
      if (1 == t.code) {
        clearTimeout(h);
        cc.vv.UserInfo.allPut_int = 0;
        cc.vv.UserInfo.balance -= s;
        var i = t.data.data;
        var n = parseInt(i.type);
        var e = new Array();
        if (0 != n) {
          e.push(parseInt(i.pos.pos));
          if (3 == n) {
            e = 10 == e[0] ? [10, 23, 11, 5, 17] : [22, 11, 23, 17, 5];
          } else {
            for (var c = 0; c < i.pos.luck.length; c++) {
              var o = parseInt(i.pos.luck[c]);
              e.push(o);
            }
          }
          3333 == (n = [5555, 6666, 4444, 7777, 8888, 1e3, 3333, 9999, -1][n - 1]) && (n = 1111 * parseInt(3 * Math.random() + 1));
        } else {
          n = 1;
          e.push(parseInt(i.pos));
        }
        cc.log(n);
        cc.log(e);
        var a;
        var r = t.data.money;
        var u = 0;
        for (var l = 0; l < r.length; l++) {
          u += parseInt(r[l]);
        }
        a = u > 0;
        this.node.getComponent("PlayLogic").play(n, e, a,
          // 动画结束回调
          function () {
            console.log(a);
            if (1 == a) {
              this.shuzibenlun.getComponent("ShuziBoxLogic").setNum(u + "");
              var t = [0, 0, 0, 0, 0, 0, 0, 0];
              for (var i = 0; i < e.length; i++) {
                var n = this.getShuiGuoType(parseInt(e[i]));
                cc.log("index_aa_int" + n);
                if (0 != n) {
                  this.getPosNum(n) > 0 && (t[n - 1] = 1);
                  cc.log("index_aa_int" + this.getPosNum(n));
                }
              }
              this.initNum(t);
              if (0 == this.isAutoPut_bool) {
                console.log(12312312);
                return void this.setBidaxiao();
              }
            } else {
              console.log('initNum');
              this.initNum();
            }
            console.log('initNum');
            this.node.getComponent("PlayLogic").restart();
            cc.log("all_win_money_int" + u);
            if (1 == this.isAutoPut_bool) {
              this.setAllNo();
              cc.log("isAutoPut_bool" + this.isAutoPut_bool);
              if (1 == a) {
                cc.log("isAutoPut_bool" + a);
                this.node.getComponent("PlayLogic").setAutoShan(function () {
                  cc.log("删完了");
                  cc.vv.AudioMgr.playSFX("sounds/anniu/push_coin", false, null, false);
                  this.shuzibenlun.getComponent("ShuziBoxLogic").jianDao0(1, function () {
                    this.shuziyue.getComponent("ShuziBoxLogic").setNum(cc.vv.UserInfo.balance + "");
                    this.scheduleOnce(function () {
                      this.initNum();
                      this.clickKaishi();
                    }.bind(this), .5);
                  }.bind(this));
                }.bind(this));
              } else {
                this.scheduleOnce(function () {
                  this.clickKaishi();
                }.bind(this), .5);
              }
            } else {
              this.initButton();
            }
          }.bind(this));
      } else if ("未登录" == t.msg) {
        if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
          cc.vv.Logic.addPopBox("退到后台，游戏超时，正在返回登录界面");
        } else {
          cc.vv.Logic.addPopBox("Back to the background, game timed out, returning to the login interface");
        }
        this.scheduleOnce(function () {
          cc.vv.AudioMgr.pauseAll();
          cc.sys.localStorage.setItem("sg_pwd", "");
          cc.director.loadScene("login");
        }, 2);
      } else {
        t.msg && cc.vv.Logic.addPopBox(t.msg);
      }
    }.bind(this), null, JSON.stringify(l));
  },
  clickAllClear: function () {
    var t = this.numNode.children;
    for (var i = 1; i <= 8; i++) {
      t[i - 1].getComponent("ShuziBoxLogic").setNum("0");
    }
    for (var n = 0; n < 8; n++) {
      this.putButtons[n].getComponent(cc.Button).interactable = true;
    }
    cc.vv.AudioMgr.playSFX("sounds/anniu/Y210", false, null, false);
    this.getUserInfo(true);
    cc.vv.UserInfo.allPut_int = 0;
  },
  getAllPut: function () {
    var t = 0;
    var i = this.numNode.children;
    for (var n = 1; n <= 8; n++) {
      var e = i[n - 1].getComponent("ShuziBoxLogic").getNum();
      "0" != e && (t += parseInt(e));
    }
    cc.vv.UserInfo.allPut_int = t;
    this.updateYue();
  },
  getShuiGuoType: function (t) {
    if (5 == t || 6 == t || 11 == t || 17 == t || 23 == t) {
      return 8;
    } else if (1 == t || 12 == t || 13 == t) {
      return 7;
    } else if (7 == t || 18 == t || 19 == t) {
      return 6;
    } else if (14 == t || 2 == t || 24 == t) {
      return 5;
    } else if (8 == t || 9 == t) {
      return 4;
    } else if (20 == t || 21 == t) {
      return 3;
    } else if (15 == t || 16 == t) {
      return 2;
    } else if (3 == t || 4 == t) {
      return 1;
    } else {
      return 0;
    }
  },
  getPosPutNum: function (t) {
    if (0 == (t = this.getShuiGuoType(t))) {
      return 0;
    } else {
      return this.numNode.children[t - 1].getComponent("ShuziBoxLogic").getNum();
    }
  },
  getPosBeishu: function (t) {
    if (5 == t || 11 == t || 17 == t || 23 == t) {
      return 5;
    } else if (1 == t || 2 == t || 7 == t || 13 == t || 14 == t || 19 == t) {
      return 10;
    } else if (8 == t || 16 == t || 20 == t) {
      return 20;
    } else if (10 == t || 22 == t) {
      return 0;
    } else if (3 == t) {
      return 50;
    } else if (4 == t) {
      return 100;
    } else {
      return 2;
    }
  },
  addWinNum: function (t) {
    cc.log("赢的" + this.getPosPutNum(t) * this.getPosBeishu(t));
    var i = this.getPosPutNum(t) * this.getPosBeishu(t);
    this.yueAdd(i);
  },
  clickZuo: function () {
    cc.log("自耦的那个花");
    cc.vv.AudioMgr.playSFX("sounds/anniu/Y210", false, null, false);
    var t = parseInt(this.shuzibenlun.getComponent("ShuziBoxLogic").getNum());
    var i = parseInt(this.shuziyue.getComponent("ShuziBoxLogic").getNum());
    if (t > i) {
      t += i;
      i = 0;
      this.shuzibenlun.getComponent("ShuziBoxLogic").setNum(t + "");
      this.shuziyue.getComponent("ShuziBoxLogic").setNum(i + "");
      this.unschedule(this.clickZuo);
    } else {
      i -= t;
      t *= 2;
    }
    cc.vv.UserInfo.balance = i;
    this.shuzibenlun.getComponent("ShuziBoxLogic").setNum(t + "");
    this.shuziyue.getComponent("ShuziBoxLogic").setNum(i + "");
  },
  clickYou: function () {
    cc.vv.AudioMgr.playSFX("sounds/anniu/Y210", false, null, false);
    var t = parseInt(this.shuzibenlun.getComponent("ShuziBoxLogic").getNum());
    var i = parseInt(this.shuziyue.getComponent("ShuziBoxLogic").getNum());
    i++;
    if (--t <= 0) {
      this.shuzibenlun.getComponent("ShuziBoxLogic").setNum("0");
      this.unschedule(this.clickYou);
      return void this.clickKaishi();
    }
    cc.vv.UserInfo.balance = i;
    this.shuzibenlun.getComponent("ShuziBoxLogic").setNum(t + "");
    this.shuziyue.getComponent("ShuziBoxLogic").setNum(i + "");
  },
  clickDaOrXiao: function (t, i) {
    console.log('clickDaOrXiao');
    this.setAllNo();
    cc.vv.AudioMgr.pauseEffect(this.node.getComponent("PlayLogic")._win_music);
    cc.vv.AudioMgr.playSFX("sounds/anniu/Y210", false, null, false);
    var n = this.shuzibenlun.getComponent("ShuziBoxLogic").getNum();
    0 == n && this.clickKaishi();
    var e = {
      balance: n,
      size: i
    };
    var s = setTimeout(function () {
      this.setBidaxiao();
      cc.vv.PrefabFactory._mask && (cc.vv.PrefabFactory._mask.active = false);
    }.bind(this), 5e3);
    cc.vv.Http.postRequest("/index/game/size", null, function (t) {
      if (1 == t.code) {
        clearTimeout(s);
        var n = t.data;
        this.node.getComponent("PlayLogic").shuziBox.getComponent("ShuziBoxLogic").jiaDaoNumMan(parseInt(n), function () {
          if (1 == i && parseInt(n) < 8 || 2 == i && parseInt(n) >= 8) {
            var t = this.shuzibenlun.getComponent("ShuziBoxLogic").getNum();
            t *= 2;
            this.shuzibenlun.getComponent("ShuziBoxLogic").setNum(t + "");
            parseInt(4 * Math.random());
            cc.vv.AudioMgr.playSFX("sounds/daxiao/Y111", false, function () {
              this.scheduleOnce(function () {
                this.node.getComponent("PlayLogic").shuziBox.getComponent("ShuziBoxLogic").gundong2();
                this.setBidaxiao();
              }.bind(this), .5);
            }.bind(this), true);
          } else {
            this.shuzibenlun.getComponent("ShuziBoxLogic").setNum("0");
            cc.vv.AudioMgr.playSFX("sounds/tnsh/Y013", false, function () {
              cc.vv.AudioMgr.playSFX("sounds/daxiao/Y113", false, function () {
                this.scheduleOnce(function () {
                  this.clickKaishi();
                }.bind(this), .5);
              }.bind(this), true);
            }.bind(this), true);
          }
        }.bind(this), true);
      } else {
        if ("未登录" == t.msg) {
          if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
            cc.vv.Logic.addPopBox("退到后台，游戏超时，正在返回登录界面");
          } else {
            cc.vv.Logic.addPopBox("Back to the background, game timed out, returning to the login interface");
          }
          this.scheduleOnce(function () {
            cc.vv.AudioMgr.pauseAll();
            cc.sys.localStorage.setItem("sg_pwd", "");
            cc.director.loadScene("login");
          }, 2);
        } else {
          t.msg && cc.vv.Logic.addPopBox(t.msg);
        }
        this.initButton();
      }
    }.bind(this), null, JSON.stringify(e));
  },
  clickEvent:function(e, key){    
    switch(key){
      case "statistics":{
        cc.vv.PrefabFactory.loadPrefab("statisticsLayer", function (t) {
          var i = cc.instantiate(t);
          cc.vv.PrefabFactory.addLayer(i);
        });
      }break;
      case "agentshow":{
        cc.vv.PrefabFactory.loadPrefab("ApplyMemberSelectPanel", function (t) {
          var i = cc.instantiate(t);
          cc.vv.PrefabFactory.addLayer(i);
        });
      }break;
    }
  }
});