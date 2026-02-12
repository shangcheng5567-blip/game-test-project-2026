const { default: LanguageManager, LanguageType } = require("./LanguageManager");
cc.Class({
  extends: cc.Component,
  properties: {
    progress_node: cc.ProgressBar,
    promptLabel: cc.Label,
    tipNode: cc.Node,
    dian: cc.Node
  },
  start: function () {
    this.initMgr();
    cc.vv.PrefabFactory.setContent();
    this.loadRes();
  },
  loadRes: function () {
    var t = this;
    cc.loader.loadResDir("sounds/", function (i, n, e) {
      if (i && n) {
        var s = (i / n).toFixed(2);
        var c = parseInt(i / 2 % 6);
        var o = this.dian.children;
        for (var a = 0; a < o.length; a++) {
          o[a].active = a < c;
        }
        if (s) {
          t.promptLabel.string = parseInt(100 * s) + "%";
          t.progress_node.progress = s;
        } else {
          t.promptLabel.string = "";
          t.progress_node.progress = s = .01;
        }
      } else {
        t.promptLabel.string = "";
        t.progress_node.progress = progress = .01;
      }
    }.bind(this), function (i, n, e) {
      t.tipNode.active = false;
      t.dian.active = false;
      t.progress_node.node.active = false;
      var s = cc.sys.localStorage.getItem("sg_accountId");
      var c = cc.sys.localStorage.getItem("sg_pwd");
      if (s && c) {
        this.clickLogin(s, c);
      } else {
        cc.director.loadScene("login");
      }
    }.bind(this));
  },
  clickLogin: function (t, i) {

    if ("" != t) {
      if ("" != i) {
        var n = {
          username: t,
          password: i
        };
        try {
          cc.vv.Http.postRequest("/index/login/login", null, function (n) {
            if (1 == n.code) {
              cc.vv.UserInfo.userId = n.data.user_id;
              cc.vv.UserInfo.url_str = n.data.href;
              cc.vv.UserInfo.rule1 = n.data.rule1 ? n.data.rule1 : "";
              cc.vv.UserInfo.rule2 = n.data.rule2 ? n.data.rule2 : "";
              cc.vv.UserInfo.wx = n.data.wxNum ? n.data.wxNum : "";
              cc.vv.UserInfo.interval = n.data.interval ? n.data.interval : 1;
              cc.vv.UserInfo.token = n.data.token;
              cc.vv.UserInfo.is_test =  n.data.is_test;
              cc.sys.localStorage.setItem("sg_accountId", t);
              cc.sys.localStorage.setItem("sg_pwd", i);
              cc.director.loadScene("game");
            } else {
              cc.vv.Logic.addPopBox(n.msg);
              cc.director.loadScene("login");
            }
          }.bind(this), null, JSON.stringify(n));
        } catch (t) {
          cc.director.loadScene("login");
        }
      } else {
        switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox(" Password cannot be empty");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("密碼不能為空");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("パスワードは空欄にできません！");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox("비밀번호는 비워둘 수 없습니다！");
            }break;
        }
      }
    } else {
      switch(LanguageManager.getInstance().getCurrentLanguage()){
          case  LanguageType.ENGLISH:{
              cc.vv.Logic.addPopBox(" Account cannot be empty!");
          }break;
          case  LanguageType.TRADITIONALCHINESE:{
            cc.vv.Logic.addPopBox("帳號不能為空");
          }break;
          case  LanguageType.JAPANESE:{
            cc.vv.Logic.addPopBox("アカウントは空欄にできません");
          }break;
          case  LanguageType.KOREAN:{
            cc.vv.Logic.addPopBox("계정은 비워둘 수 없습니다");
          }break;
      }
    }
  },
  initMgr: function () {
    cc.vv = {};
    cc.vv.Http = require("HTTP");
    cc.vv.Logic = require("Logic");
    cc.vv.AudioMgr = require("AudioMgr");
    cc.vv.PrefabFactory = require("PrefabFactory");
    cc.vv.AudioMgr.init();
    cc.vv.UserInfo = require("UserInfo");
    cc.vv.Utils = require("Utils");
    LanguageManager.getInstance().init(LanguageType.CHINESE);
  }
});