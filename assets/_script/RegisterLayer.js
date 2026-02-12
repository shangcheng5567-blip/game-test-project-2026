const { default: LanguageManager, LanguageType } = require("./LanguageManager");
cc.Class({
  extends: cc.Component,
  properties: {
    editAccount: cc.EditBox,
    editPwd: cc.EditBox,
    answerInput: cc.EditBox
  },
  start: function () {},
  submitReg: function (t) {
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
        var n = this.editPwd.string;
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
                  cc.vv.Logic.addPopBox("アカウントは少なくとも6桁以上でなければなりません！");
                }break;
                case  LanguageType.KOREAN:{
                  cc.vv.Logic.addPopBox("계정은 최소 6자 이상이어야 합니다！");
                }break;
            }
          } else {
            var e = this.answerInput.string;
            if ("" != e) {
              var s = cc.vv.Logic.getPhoneInfo();
              var c = null;
              var o = cc.vv.Logic.urlParse();
              o && (c = o.pid);
              var a = {
                username: i,
                password: n,
                mobile: s,
                secret_security: "1",
                answer: e,
                pid: c || 0
              };
              cc.vv.Http.postRequest("/index/login/register", null, function (t) {
                if (1 == t.code) {
                  switch(LanguageManager.getInstance().getCurrentLanguage()){
                      case  LanguageType.ENGLISH:{
                          cc.vv.Logic.addPopBox("Registration successful");
                      }break;
                      case  LanguageType.TRADITIONALCHINESE:{
                        cc.vv.Logic.addPopBox("註冊成功");
                      }break;
                      case  LanguageType.JAPANESE:{
                        cc.vv.Logic.addPopBox("登録成功");
                      }break;
                      case  LanguageType.KOREAN:{
                        cc.vv.Logic.addPopBox("등록 완료");
                      }break;
                  }

                  this.onClickClose();
                } else {
                  t.msg && cc.vv.Logic.addPopBox(t.msg);
                }
              }.bind(this), null, JSON.stringify(a));
            } else {
              switch(LanguageManager.getInstance().getCurrentLanguage()){
                  case  LanguageType.ENGLISH:{
                      cc.vv.Logic.addPopBox("AnswerCannotBeEmpty");
                  }break;
                  case  LanguageType.TRADITIONALCHINESE:{
                    cc.vv.Logic.addPopBox("答案不能為空");
                  }break;
                  case  LanguageType.JAPANESE:{
                    cc.vv.Logic.addPopBox("回答は空欄にできません");
                  }break;
                  case  LanguageType.KOREAN:{
                    cc.vv.Logic.addPopBox("답변은 비워둘 수 없습니다");
                  }break;
              }
            }
          }
        } else {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
              case  LanguageType.ENGLISH:{
                  cc.vv.Logic.addPopBox("PasswordCannotBeEmpty！");
              }break;
              case  LanguageType.TRADITIONALCHINESE:{
                cc.vv.Logic.addPopBox("密碼不能為空！");
              }break;
              case  LanguageType.JAPANESE:{
                cc.vv.Logic.addPopBox("パスワードは空欄にできません");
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
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});