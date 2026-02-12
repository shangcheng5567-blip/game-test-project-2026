const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    musicToggle: cc.Toggle,
    soundToggle: cc.Toggle
  },
  start: function () {
    this.init();
  },
  init: function () {
    var t = cc.sys.localStorage.getItem("music");
    this.musicToggle.isChecked = null == t || "1" == t;
    var i = cc.sys.localStorage.getItem("sound");
    this.soundToggle.isChecked = null == i || "1" == i;
  },
  clickMusic: function () {
    if (this.musicToggle.isChecked) {
      cc.sys.localStorage.setItem("music", 1);
    } else {
      cc.sys.localStorage.setItem("music", 0);
    }
  },
  clickSound: function () {
    if (this.soundToggle.isChecked) {
      cc.sys.localStorage.setItem("sound", 1);
      cc.vv.AudioMgr.setSFXstatus(true);
    } else {
      cc.sys.localStorage.setItem("sound", 0);
      cc.vv.AudioMgr.setSFXstatus(false);
    }
  },
  clickLogout: function () {
    if (1 != cc.find("Canvas").getComponent("PlayLogic")._playing) {
      cc.vv.AudioMgr.pauseEffect();
      cc.sys.localStorage.setItem("sg_pwd", "");
      cc.director.loadScene("login");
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
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  },
  onClickLanguage(even, custom) {
    if (custom == "Chinese") {
      LanguageManager.getInstance().setLanguage(LanguageType.CHINESE);
    } else if (custom == "English") {
      LanguageManager.getInstance().setLanguage(LanguageType.ENGLISH);
    } else if (custom == "TraditionalChinese") {
      LanguageManager.getInstance().setLanguage(LanguageType.TRADITIONALCHINESE);
    } else if (custom == "Japanese") {
      LanguageManager.getInstance().setLanguage(LanguageType.JAPANESE);
    } else if (custom == "Korean") {
      LanguageManager.getInstance().setLanguage(LanguageType.KOREAN);
    }
    
  }
});