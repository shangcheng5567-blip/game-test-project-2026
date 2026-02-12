const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    editAccount: cc.EditBox,
    answerInput: cc.EditBox,
    editPwd1: cc.EditBox,
    editPwd2: cc.EditBox
  },
  start: function () {},
  submitForget: function (t) {
    var i = this.editAccount.string;
    if ("" != i) {
      if (i.length < 6) {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("Account must be at least 6 digits!");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("帳號至少6位！");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("アカウントは少なくとも6桁以上でなければなりません！");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox("계정은 최소 6자 이상이어야 합니다！");
            }break;
        }
      } else {
        var n = this.editPwd1.string;
        if ("" != n) {
          if (n.length < 6) {
            switch(LanguageManager.getInstance().getCurrentLanguage()){
                case  LanguageType.ENGLISH:{
                    cc.vv.Logic.addPopBox("Account must be at least 6 digits!");
                }break;
                case  LanguageType.TRADITIONALCHINESE:{
                  cc.vv.Logic.addPopBox("帳號至少6位！");
                }break;
                case  LanguageType.JAPANESE:{
                  cc.vv.Logic.addPopBox("アカウントは6文字以上で入力してください");
                }break;
                case  LanguageType.KOREAN:{
                  cc.vv.Logic.addPopBox("계정은 6자 이상이어야 합니다");
                }break;
            }
          } else if (n == this.editPwd2.string) {
            var e = this.answerInput.string;
            if ("" != e) {
              var s = {
                username: i,
                password: n,
                secret_security: "1",
                answer: e
              };
              cc.vv.Http.postRequest("/index/login/modify", null, function (t) {
                if (1 == t.code) {
                  switch(LanguageManager.getInstance().getCurrentLanguage()){
                      case  LanguageType.ENGLISH:{
                          cc.vv.Logic.addPopBox("Modified successfully");
                      }break;
                      case  LanguageType.TRADITIONALCHINESE:{
                        cc.vv.Logic.addPopBox("修改成功");
                      }break;
                      case  LanguageType.JAPANESE:{
                        cc.vv.Logic.addPopBox("変更成功");
                      }break;
                      case  LanguageType.KOREAN:{
                        cc.vv.Logic.addPopBox("수정 완료");
                      }break;
                  }
                  this.onClickClose();
                } else {
                  t.msg && cc.vv.Logic.addPopBox(t.msg);
                }
              }.bind(this), null, JSON.stringify(s));
            } else {
              switch(LanguageManager.getInstance().getCurrentLanguage()){
                  case  LanguageType.ENGLISH:{
                      cc.vv.Logic.addPopBox("Answer cannot be empty");
                  }break;
                  case  LanguageType.TRADITIONALCHINESE:{
                    cc.vv.Logic.addPopBox("答案不能為空");
                  }break;
                  case  LanguageType.JAPANESE:{
                    cc.vv.Logic.addPopBox("Answer cannot be empty");
                  }break;
                  case  LanguageType.KOREAN:{
                    cc.vv.Logic.addPopBox("답변은 비워둘 수 없습니다");
                  }break;
              }
            }
          } else {
            switch(LanguageManager.getInstance().getCurrentLanguage()){
                case  LanguageType.ENGLISH:{
                    cc.vv.Logic.addPopBox("Passwords do not match");
                }break;
                case  LanguageType.TRADITIONALCHINESE:{
                  cc.vv.Logic.addPopBox("密碼不一致");
                }break;
                case  LanguageType.JAPANESE:{
                  cc.vv.Logic.addPopBox("パスワードが一致しません");
                }break;
                case  LanguageType.KOREAN:{
                  cc.vv.Logic.addPopBox("비밀번호가 일치하지 않습니다");
                }break;
            }
          }
        } else {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
              case  LanguageType.ENGLISH:{
                  cc.vv.Logic.addPopBox("Password cannot be empty!");
              }break;
              case  LanguageType.TRADITIONALCHINESE:{
                cc.vv.Logic.addPopBox("密碼不能為空！");
              }break;
              case  LanguageType.JAPANESE:{
                cc.vv.Logic.addPopBox("パスワードは空欄にできません！");
              }break;
              case  LanguageType.KOREAN:{
                cc.vv.Logic.addPopBox("비밀번호는 비워둘 수 없습니다！");
              }break;
          }
        }
      }
    } else {
      switch(LanguageManager.getInstance().getCurrentLanguage()){
          case  LanguageType.ENGLISH:{
              cc.vv.Logic.addPopBox("Account cannot be empty!");
          }break;
          case  LanguageType.TRADITIONALCHINESE:{
            cc.vv.Logic.addPopBox("帳號不能為空！");
          }break;
          case  LanguageType.JAPANESE:{
            cc.vv.Logic.addPopBox("アカウントは空欄にできません！");
          }break;
          case  LanguageType.KOREAN:{
            cc.vv.Logic.addPopBox("계정은 비워둘 수 없습니다！");
          }break;
      }
    }
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});