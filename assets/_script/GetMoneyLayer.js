const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    moneyInput: cc.EditBox,
    wexinInput: cc.EditBox,
    nameInput: cc.EditBox
  },
  start: function () {},
  clickRecord: function () {
    cc.vv.PrefabFactory.loadPrefab("getMoneyRecordLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  clickSure: function () {
    var t = this.moneyInput.string;
    var i = this.wexinInput.string;
    var n = this.nameInput.string;
    if ("" != t) {
      var e = parseInt(t);
      if (e % 100 == 0) {
        if (e > cc.vv.UserInfo.balance) {
            switch(LanguageManager.getInstance().getCurrentLanguage()){
              case  LanguageType.ENGLISH:{
                  cc.vv.Logic.addPopBox("InsufficientBalance!");
              }break;
              case  LanguageType.TRADITIONALCHINESE:{
                cc.vv.Logic.addPopBox("餘額不足");
              }break;
              case  LanguageType.JAPANESE:{
                cc.vv.Logic.addPopBox("ざんだか ぶそく");
              }break;
              case  LanguageType.KOREAN:{
                cc.vv.Logic.addPopBox("잔액이 부족합니다");
              }break;
          }
        } else if ("" != i) {
          if ("" != n) {
            var s = {
              money: e,
              wx_id: i,
              name: n
            };
            cc.vv.Http.postRequest("/index/game/money", null, function (i) {
              if (1 == i.code) {
                switch(LanguageManager.getInstance().getCurrentLanguage()){
                  case  LanguageType.ENGLISH:{
                      cc.vv.Logic.addPopBox("SubmitSuccessful");
                  }break;
                  case  LanguageType.TRADITIONALCHINESE:{
                    cc.vv.Logic.addPopBox("提交成功");
                  }break;
                  case  LanguageType.JAPANESE:{
                    cc.vv.Logic.addPopBox("送信成功");
                  }break;
                  case  LanguageType.KOREAN:{
                    cc.vv.Logic.addPopBox("제출 성공");
                  }break;
              }
                cc.vv.UserInfo.balance -= parseInt(t);
                this.moneyInput.string = "";
                cc.find("Canvas").getComponent("MenuLogic").updateYue();
                this.clickRecord();
              } else {
                i.msg && cc.vv.Logic.addPopBox(i.msg);
              }
            }.bind(this), null, JSON.stringify(s));
          } else {
            switch(LanguageManager.getInstance().getCurrentLanguage()){
                case  LanguageType.ENGLISH:{
                    cc.vv.Logic.addPopBox("AccountCannotBeEmpty");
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
        } else {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
              case  LanguageType.ENGLISH:{
                  cc.vv.Logic.addPopBox("AccountCannotBeEmpty");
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
      } else {
        switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("WithdrawalAmountMustBeMultipleOf100");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("提現金額必須為100的倍數");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("出金額は100の倍数でなければなりません");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox(" 출금 금액은 100의 배수여야 합니다");
            }break;
        }
      }
    } else {
      switch(LanguageManager.getInstance().getCurrentLanguage()){
        case  LanguageType.ENGLISH:{
            cc.vv.Logic.addPopBox("WithdrawalAmountCannotBeEmpty");
        }break;
        case  LanguageType.TRADITIONALCHINESE:{
          cc.vv.Logic.addPopBox("提現金額不能為空");
        }break;
        case  LanguageType.JAPANESE:{
          cc.vv.Logic.addPopBox("出金額は空欄にできません");
        }break;
        case  LanguageType.KOREAN:{
          cc.vv.Logic.addPopBox("출금 금액은 비워둘 수 없습니다");
        }break;
    }
    }
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});