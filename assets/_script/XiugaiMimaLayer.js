cc.Class({
  extends: cc.Component,
  properties: {
    editPwd1: cc.EditBox,
    editPwd2: cc.EditBox,
    editPwd3: cc.EditBox
  },
  start: function () {},
  submitForget: function (t) {
    var i = this.editPwd1.string;
    if ("" != i) {
      if (i.length < 6) {
        switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("Password must be at least 6 characters!");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("密碼至少6位！");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("パスワードは6文字以上で入力してください！");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox("비밀번호는 6자 이상이어야 합니다！");
            }break;
        }
      } else {
        var n = this.editPwd2.string;
        if (n.length < 6) {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
              case  LanguageType.ENGLISH:{
                  cc.vv.Logic.addPopBox("Password must be at least 6 characters!");
              }break;
              case  LanguageType.TRADITIONALCHINESE:{
                cc.vv.Logic.addPopBox("密碼至少6位！");
              }break;
              case  LanguageType.JAPANESE:{
                cc.vv.Logic.addPopBox("パスワードは6文字以上で入力してください！");
              }break;
              case  LanguageType.KOREAN:{
                cc.vv.Logic.addPopBox("비밀번호는 6자 이상이어야 합니다！");
              }break;
          }
        } else if (n == this.editPwd3.string) {
          var e = {
            j_pwd: i,
            x_pwd: n
          };
          cc.vv.Http.postRequest("/index/login/user_pwd", null, function (t) {
            if (1 == t.code) {
              switch(LanguageManager.getInstance().getCurrentLanguage()){
                  case  LanguageType.ENGLISH:{
                      cc.vv.Logic.addPopBox(" Modification successful");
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
              cc.sys.localStorage.setItem("sg_pwd", i);
              this.onClickClose();
            } else {
              t.msg && cc.vv.Logic.addPopBox(t.msg);
            }
          }.bind(this), null, JSON.stringify(e));
        } else {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
              case  LanguageType.ENGLISH:{
                  cc.vv.Logic.addPopBox("The two input passwords do not match. Please re-enter");
              }break;
              case  LanguageType.TRADITIONALCHINESE:{
                cc.vv.Logic.addPopBox("兩次輸入密碼不一致，請重新輸入");
              }break;
              case  LanguageType.JAPANESE:{
                cc.vv.Logic.addPopBox("2回入力したパスワードが一致しません。再入力してください");
              }break;
              case  LanguageType.KOREAN:{
                cc.vv.Logic.addPopBox("두 번 입력한 비밀번호가 일치하지 않습니다. 다시 입력해 주세요");
              }break;
          }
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
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});