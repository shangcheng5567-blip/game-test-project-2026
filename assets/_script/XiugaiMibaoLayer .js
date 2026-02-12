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
      var n = this.editPwd2.string;
      if ("" != n) {
        if (n == this.editPwd3.string) {
          var e = {
            j_answer: i,
            x_answer: n
          };
          cc.vv.Http.postRequest("/index/login/answer", null, function (t) {
            if (1 == t.code) {
              switch(LanguageManager.getInstance().getCurrentLanguage()){
                  case  LanguageType.ENGLISH:{
                      cc.vv.Logic.addPopBox("Modification successful");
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
          }.bind(this), null, JSON.stringify(e));
        } else {
          switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("The two input answers do not match. Please re-enter!");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("兩次輸入答案不一致，請重新輸入！");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("2回入力した答えが一致しません。再入力してください！");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox(" 번 입력한 답변이 일치하지 않습니다. 다시 입력해 주세요！");
            }break;
        }
        }
      } else {
        switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("The answer cannot be empty!");
            }break;
            case  LanguageType.TRADITIONALCHINESE:{
              cc.vv.Logic.addPopBox("答案不能為空！");
            }break;
            case  LanguageType.JAPANESE:{
              cc.vv.Logic.addPopBox("回答は空欄にできません！");
            }break;
            case  LanguageType.KOREAN:{
              cc.vv.Logic.addPopBox("답변은 비워둘 수 없습니다");
            }break;
        }
      }
    } else {
      switch(LanguageManager.getInstance().getCurrentLanguage()){
          case  LanguageType.ENGLISH:{
              cc.vv.Logic.addPopBox("The answer cannot be empty!");
          }break;
          case  LanguageType.TRADITIONALCHINESE:{
            cc.vv.Logic.addPopBox("答案不能為空！");
          }break;
          case  LanguageType.JAPANESE:{
            cc.vv.Logic.addPopBox("回答は空欄にできません！");
          }break;
          case  LanguageType.KOREAN:{
            cc.vv.Logic.addPopBox("답변은 비워둘 수 없습니다");
          }break;
      }
    }
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  }
});