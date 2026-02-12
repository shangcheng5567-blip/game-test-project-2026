// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import LanguageManager, { LanguageType } from "./LanguageManager";

const {ccclass, property} = cc._decorator;

@ccclass
export default class ApplyMembership extends cc.Component {
    @property(cc.EditBox)
    contact: cc.EditBox = null;
    @property(cc.Label)
    account: cc.EditBox = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        let str:string =  cc.sys.localStorage.getItem("sg_accounts");
        if(str){
            let idx:number = str.lastIndexOf(",");
            if(-1 != idx){
                str = str.substring(idx + 1, str.length);
            }
        }
        this.account.string = str;
    }

    clickEvent(e:TouchEvent, args:string){
        switch(args){
            case "commit":{
                var name:string = this.account.string;
                var phone:string = String(this.contact.string).trim();
                if ("" == name) {
                    switch(LanguageManager.getInstance().getCurrentLanguage()){
                        case  LanguageType.ENGLISH:{
                            (cc as any).vv.Logic.addPopBox("Please enter your username");
                        }break;
                        case  LanguageType.TRADITIONALCHINESE:{
                            (cc as any).vv.Logic.addPopBox("請輸入用戶名");
                        }break;
                        case  LanguageType.JAPANESE:{
                            (cc as any).vv.Logic.addPopBox("ユーザー名を入力してください");
                        }break;
                        case  LanguageType.KOREAN:{
                            (cc as any).vv.Logic.addPopBox("사용자 이름을 입력해 주세요");
                        }break;
                    }
                    return;
                }
                if ('' == phone) {
                      switch(LanguageManager.getInstance().getCurrentLanguage()){
                        case  LanguageType.ENGLISH:{
                            (cc as any).vv.Logic.addPopBox("Please enter contact information");
                        }break;
                        case  LanguageType.TRADITIONALCHINESE:{
                            (cc as any).vv.Logic.addPopBox("請輸入聯絡方式");
                        }break;
                        case  LanguageType.JAPANESE:{
                            (cc as any).vv.Logic.addPopBox("連絡先を入力してください");
                        }break;
                        case  LanguageType.KOREAN:{
                            (cc as any).vv.Logic.addPopBox("연락처를 입력해 주세요");
                        }break;
                    }
                    return;
                }                 
                (cc as any).vv.Http.postRequest("/index/dealer/addApply", null, function (t) {
                if (1 == t.code) {
                    switch(LanguageManager.getInstance().getCurrentLanguage()){
                        case  LanguageType.ENGLISH:{
                            (cc as any).vv.Logic.addPopBox("Submitted successfully");
                        }break;
                        case  LanguageType.TRADITIONALCHINESE:{
                            (cc as any).vv.Logic.addPopBox("請輸入聯絡方式");
                        }break;
                        case  LanguageType.JAPANESE:{
                            (cc as any).vv.Logic.addPopBox("送信成功");
                        }break;
                        case  LanguageType.KOREAN:{
                            (cc as any).vv.Logic.addPopBox("제출 완료");
                        }break;
                    }
                } else {
                    t.msg && (cc as any).vv.Logic.addPopBox(t.msg);
                }
                }.bind(this), null, JSON.stringify({phone, name}));
            }break;
            case "close":{
                (cc as any).vv.PrefabFactory.releasePrefab(this.node);
            }break;
        }
    }

    // update (dt) {}
}
