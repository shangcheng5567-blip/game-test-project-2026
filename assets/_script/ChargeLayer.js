cc.Class({
  extends: cc.Component,
  properties: {
    kamiInput: cc.EditBox,
    lineapp: cc.Label,
    whatsapp: cc.Label,
  },
  start: function () {
   // this.weixinhao.string = "微信号" + cc.vv.UserInfo.wx;
   cc.vv.Http.postRequest("/index/index/getContactConfig", null, function (t) {
    if (1 == t.code) {
      this.lineapp.string = t.data.contact_line;
      this.whatsapp.string = t.data.whats_app;
      cc.find("Canvas").getComponent("MenuLogic").getUserInfo();
    } else {
      t.msg && cc.vv.Logic.addPopBox(t.msg);
    }
  }.bind(this), null, null);

  },
  clickSure: function () {
    var t = this.kamiInput.string;
    if ("" != t) {
      var i = {
        kalman_pwd: t
      };
      cc.vv.Http.postRequest("/index/kalman/receive", null, function (t) {
        if (1 == t.code) {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("Recharge successful");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("充值成功");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("チャージ成功");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox("충전 성공");
            }break;
        }

          this.kamiInput.string = "";
          cc.find("Canvas").getComponent("MenuLogic").getUserInfo();
        } else {
          t.msg && cc.vv.Logic.addPopBox(t.msg);
        }
      }.bind(this), null, JSON.stringify(i));
    } else {
        switch(LanguageManager.getInstance().getCurrentLanguage()){
          case  LanguageType.ENGLISH:{
              cc.vv.Logic.addPopBox("Card PIN cannot be empty");
          }break;
          case  LanguageType.TRADITIONALCHINESE:{
            cc.vv.Logic.addPopBox("卡密不能為空");
          }break;
          case  LanguageType.JAPANESE:{
            cc.vv.Logic.addPopBox("カードPINは空欄にできません");
          }break;
          case  LanguageType.KOREAN:{
            cc.vv.Logic.addPopBox("카드 PIN은 비워둘 수 없습니다");
          }break;
      }
    }
  },
  onClickCopy: function () {
    cc.vv.Utils.webCopyString(cc.vv.UserInfo.wx);
    switch(LanguageManager.getInstance().getCurrentLanguage()){
      case  LanguageType.ENGLISH:{
          cc.vv.Logic.addPopBox("Copy successful");
      }break;
      case  LanguageType.TRADITIONALCHINESE:{
        cc.vv.Logic.addPopBox("複製成功");
      }break;
      case  LanguageType.JAPANESE:{
        cc.vv.Logic.addPopBox("コピー成功");
      }break;
      case  LanguageType.KOREAN:{
        cc.vv.Logic.addPopBox("복사 성공");
      }break;
  }
  },
  onClickJump: function () {
    cc.vv.Logic.jumpToWx();
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  },
  clickEvent(e, key){
    switch(key){
      case "cusser":{
        cc.vv.PrefabFactory.loadPrefab("cusServerLayer", function (t) {
          var i = cc.instantiate(t);
          cc.vv.PrefabFactory.addLayer(i);
        });
      }break;
   
    }
  }
});