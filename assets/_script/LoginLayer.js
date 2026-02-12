const { default: LanguageManager, LanguageType } = require("./LanguageManager");

cc.Class({
  extends: cc.Component,
  properties: {
    editAccount: cc.EditBox,
    editPwd: cc.EditBox,
    accountList:cc.Node,
    accContent:cc.Node,
    accItem:cc.Node,
    remeberPwdToggle:cc.Toggle
  },
  start: function () {
    var t = cc.sys.localStorage.getItem("sg_accountId");
    t && (this.editAccount.string = t);
    this.accountList.active = false;
    if ("" == t || null == t) {
      var i = cc.vv.Logic.urlParse();
      if (i) {
        if (i.pid) {
          return void this.onClickReg();
        }
      }
    }
    
    let pwd = cc.sys.localStorage.getItem("sg_pwd_copy");
    if(pwd){
       this.editPwd.string = pwd;
    }
  },

  //账户选择

  clickAccount:function(e, key){
     this.editAccount.string = e.target.getComponent(cc.Label).string;
     this.accountList.active = false;
  },

  clickEvent:function(e, key){
    switch(key){
      case "pullacc":{
          this.accountList.active = !this.accountList.active;
          if(this.accountList.active){
            this.accContent.removeAllChildren();
            let accList = cc.sys.localStorage.getItem("sg_accounts");
            let element = accList.split(",");
            for(let ele of element){
              let item = cc.instantiate(this.accItem);
              item.active = true;
              this.accContent.addChild(item);
              item.getComponent(cc.Label).string = ele;
            }
          }
      }break;
      case "selectlan":{
        cc.vv.PrefabFactory.loadPrefab("setLayer", function (t) {
          var i = cc.instantiate(t);
          cc.vv.PrefabFactory.addLayer(i);
        });
      }break;
      case "FreeTrial":{
          this.guestPlayer();
      }break;
    }
  },
  saveAccount:function(account){
    let accList = cc.sys.localStorage.getItem("sg_accounts");
    let set = new Set();
    if(accList){
      let element = accList.split(",");
      for(let ele of element){
         set.add(ele);
      }
    }
    set.add(account);
    cc.sys.localStorage.setItem("sg_accounts", Array.from(set).join(","));
  },

  login:function(account, pwd){
    var t = account;
    var i = pwd;
    if ("" != t) {
      if ("" != i) {
        var n = {
          username: t,
          password: i
        };
        cc.vv.UserInfo.username = t;
        cc.vv.Http.postRequest("/index/login/login", null, function (n) {
          if (1 == n.code) {
            cc.vv.UserInfo.userId = n.data.user_id;
            cc.vv.UserInfo.url_str = n.data.href;
            cc.vv.UserInfo.rule1 = n.data.rule1 ? n.data.rule1 : "";
            cc.vv.UserInfo.rule2 = n.data.rule2 ? n.data.rule2 : "";
            cc.vv.UserInfo.interval = n.data.interval ? n.data.interval : 1;
            cc.vv.UserInfo.wx = n.data.wxNum ? n.data.wxNum : "";
            cc.vv.UserInfo.token = n.data.token;
            cc.vv.UserInfo.is_test =  n.data.is_test;
            cc.sys.localStorage.setItem("sg_accountId", t);
            if(this.remeberPwdToggle.isChecked){
              cc.sys.localStorage.setItem("sg_pwd_copy", i);
            }else{
              cc.sys.localStorage.removeItem("sg_pwd_copy");
            }
            cc.sys.localStorage.setItem("sg_pwd", i);
            this.saveAccount(t);
            cc.director.loadScene("game");
          } else {
            cc.sys.localStorage.setItem("sg_pwd", "");
            cc.vv.Logic.addPopBox(n.msg);
          }
        }.bind(this), null, JSON.stringify(n));
      } else {
        switch(LanguageManager.getInstance().getCurrentLanguage()){
            case  LanguageType.ENGLISH:{
                cc.vv.Logic.addPopBox("AccountCannotBeEmpty！");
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
    } else {
      switch(LanguageManager.getInstance().getCurrentLanguage()){
          case  LanguageType.ENGLISH:{
              cc.vv.Logic.addPopBox("AccountCannotBeEmpty！");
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

  clickLogin: function () {
    var t = this.editAccount.string;
    var i = this.editPwd.string;
    this.login(t, i);
  },
  onClickForget: function () {
    cc.vv.PrefabFactory.loadPrefab("forgetLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  onClickReg: function () {
    cc.vv.PrefabFactory.loadPrefab("registerLayer", function (t) {
      var i = cc.instantiate(t);
      cc.vv.PrefabFactory.addLayer(i);
    });
  },
  onClickClose: function () {
    cc.vv.PrefabFactory.releasePrefab(this.node);
  },
  guestPlayer:function(){
    var account = this.generateRandomNumbers(6);
    this.reg(account, account);
  },
  // 随机数字生成器
  generateRandomNumbers: function (length) {
    var randomNum = '';
    // 第一位不能是0
    randomNum += Math.floor(Math.random() * 9 + 1);
    // 生成剩余位数
    for (let j = 1; j < length; j++) {
      randomNum += Math.floor(Math.random() * 10);
    }
    return randomNum;
  },
  reg:function(name, pwd){
    var a = {
      username: name,
      password: pwd,
      mobile: "12345900",
      secret_security: "1",
      answer: "sefe",
      pid:  0,
      guest:1
    };
    cc.vv.Http.postRequest("/index/login/register", null, function (t) {
      if (1 == t.code) {
        this.login(name, pwd);
      } else {
        t.msg && cc.vv.Logic.addPopBox(t.msg);
      }
    }.bind(this), null, JSON.stringify(a));
  }
});