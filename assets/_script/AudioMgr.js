const { default: LanguageManager, LanguageType } = require("./LanguageManager");

function e(t) {
  return t;
}
var s = {
  iBgmVolume: 1,
  iSfxVolume: 1,
  iBgmAudioID: -1,
  iSFXAudioID: -1,
  bBgmPlaying: true,
  bSFXPlaying: true,
  init: function () {
    var t = cc.sys.localStorage.getItem("sound");
    if (null == t || "1" == t) {
      s.setSFXstatus(true);
    } else {
      s.setSFXstatus(false);
    }
  },
  playBGM: function (t) {
    var i = e(t);

    if (i == "sounds/1") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        i = "en_sound/1"
      }
    } else if (i == "sounds/2") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        i = "en_sound/2"
      }
    } else if (i == "sounds/3") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        i = "en_sound/3"
      }
    }

    cc.loader.loadRes(i, cc.AudioClip, function (t, i) {
      if (!t) {
        s.iBgmAudioID = cc.audioEngine.playMusic(i, false);
        cc.audioEngine.setLoop(s.iBgmAudioID, true);
      }
    });
  },
  playSFX: function (t, i, n, c) {
    var o = e(t);

  //  console.log("播放音效 " + o);

    if (o == "sounds/daxiao/Y111") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y111"
      }
    } else if (o == "sounds/daxiao/Y113") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y113"
      }
    } else if (o == "sounds/sy/Y114") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y114"
      }
    } else if (o == "sounds/sy/Y115") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y115"
      }
    } else if (o == "sounds/sixi/Y117") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y117"
      }
    } else if (o == "sounds/manguan/Y120") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y120"
      }
    } else if (o == "sounds/lucky/Y122") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y122"
      }
    } else if (o == "sounds/tlbb/Y123") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y123"
      }
    } else if (o == "sounds/khc/Y124") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y124"
      }
    } else if (o == "sounds/sixi/Y125") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y125"
      }
    } else if (o == "sounds/shuiguo/Y101") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y101"
      }
    } else if (o == "sounds/shuiguo/Y102") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y102"
      }
    } else if (o == "sounds/shuiguo/Y103") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y103"
      }
    } else if (o == "sounds/shuiguo/Y104") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y104"
      }
    } else if (o == "sounds/shuiguo/Y105") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y105"
      }
    } else if (o == "sounds/shuiguo/Y106") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y106"
      }
    } else if (o == "sounds/shuiguo/Y107") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y107"
      }
    } else if (o == "sounds/shuiguo/Y108") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/Y108"
      }
    } else if (o == "sounds/1") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/1"
      }
    } else if (o == "sounds/2") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/2"
      }
    } else if (o == "sounds/3") {
      if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
        o = "en_sound/3"
      }
    }

    cc.loader.loadRes(o, cc.AudioClip, function (t, e) {
      if (t) {
        cc.log(t);
      } else {
        1 == c && -1 != s.iSFXAudioID && s.pauseEffect(s.iSFXAudioID);
        s.iSFXAudioID = cc.audioEngine.playEffect(e, i);
        cc.audioEngine.setEffectsVolume(s.iSfxVolume);
        if (n) {
          if (i) {
            n(s.iSFXAudioID);
          } else {
            cc.audioEngine.setFinishCallback(s.iSFXAudioID, n);
          }
        }
      }
    }.bind(s));
  },
  pauseEffect: function (t) {
    t || (t = s.iSFXAudioID);
    cc.audioEngine.pauseEffect(t);
  },
  openBgm: function () {
    var t = 1 + parseInt(3 * Math.random());
    cc.vv.AudioMgr.playBGM("sounds/" + t);
    s.iBgmVolume = 1;
    cc.audioEngine.setMusicVolume(s.iBgmVolume);
  },
  closeBgm: function () {
    s.iBgmVolume = 1e-4;
    cc.audioEngine.setMusicVolume(s.iBgmVolume);
  },
  setSFXstatus: function (t) {
    s.iSfxVolume = t ? 1 : 1e-4;
    s.bSFXPlaying = t;
    cc.audioEngine.setEffectsVolume(s.iSfxVolume);
  },
  pauseAll: function () {
    cc.audioEngine.pauseAll();
  }
};
module.exports = s;