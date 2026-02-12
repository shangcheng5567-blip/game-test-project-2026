const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    tipNode: cc.Node
  },
  onLoad(){
    var lan = cc.sys.localStorage.getItem("LanguageType");
    if(!lan){
      lan = LanguageType.ENGLISH
    }
    LanguageManager.getInstance().setLanguage(lan);
  },
  start: function () {
    cc.vv.PrefabFactory.setContent();
    cc.vv.PrefabFactory.loadPrefab("loginLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i, null, false);
    });
    var t = cc.sys.localStorage.getItem("music");
    cc.log("cc.vv.AudioMgr.iBgmAudioID" + cc.vv.AudioMgr.iBgmAudioID);
    cc.log("sMusicStatus" + t);
    if (-1 != cc.vv.AudioMgr.iBgmAudioID || null != t && "1" != t) {
      if (!("1" != t && null != t)) {
        cc.log("sMusicStatus");
        cc.vv.AudioMgr.openBgm();
      }
    } else {
      cc.log("sMusicStatus" + t);
      cc.vv.AudioMgr.openBgm();
    }
  },
  loadRes: function () {
    cc.vv.PrefabFactory.loadPrefab("loginLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i, null, false);
    });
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
  }
});