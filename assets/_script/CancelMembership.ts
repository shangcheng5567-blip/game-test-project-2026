// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import LanguageManager, { LanguageType } from "./LanguageManager";

const {ccclass, property} = cc._decorator;

@ccclass
export default class CancelMembership extends cc.Component {

    @property(cc.Label)
    namelabel: cc.Label = null;
    @property(cc.Label)
    phonelabel:cc.Label = null;
    @property(cc.Label)
    msg:cc.Label = null;
    @property(cc.Label)
    dateLabel:cc.Label = null;
    @property(cc.Label)
    stateLabel:cc.Label = null;

    start () {
        (cc as any).vv.Http.postRequest("/index/dealer/getApply", null, function (t) {
            if (1 == t.code) {
                let data:any = t.data;
                this.namelabel.string = data.name;
                this.phonelabel.string = data.phone;
                this.msg.string = data.check_msg;
                this.dateLabel.string = data.check_time;
                switch(data.status){
                    case 0:{
                        switch(LanguageManager.getInstance().getCurrentLanguage()){
                            case  LanguageType.ENGLISH:{
                                (cc as any).vv.Logic.addPopBox("Pending review");
                            }break;
                            case  LanguageType.TRADITIONALCHINESE:{
                                (cc as any).vv.Logic.addPopBox("待審核");
                            }break;
                            case  LanguageType.JAPANESE:{
                                (cc as any).vv.Logic.addPopBox("審査待ち");
                            }break;
                            case  LanguageType.KOREAN:{
                                (cc as any).vv.Logic.addPopBox("심사 대기 중");
                            }break;
                        }
                    }break;
                    case 1:{
                        switch(LanguageManager.getInstance().getCurrentLanguage()){
                            case  LanguageType.ENGLISH:{
                                (cc as any).vv.Logic.addPopBox("Approved");
                            }break;
                            case  LanguageType.TRADITIONALCHINESE:{
                                (cc as any).vv.Logic.addPopBox("審核通過");
                            }break;
                            case  LanguageType.JAPANESE:{
                                (cc as any).vv.Logic.addPopBox("審査通過");
                            }break;
                            case  LanguageType.KOREAN:{
                                (cc as any).vv.Logic.addPopBox("심사 통과");
                            }break;
                        }
                    }break;
                    case 2:{
                        switch(LanguageManager.getInstance().getCurrentLanguage()){
                            case  LanguageType.ENGLISH:{
                                (cc as any).vv.Logic.addPopBox("Audit failed");
                            }break;
                            case  LanguageType.TRADITIONALCHINESE:{
                                (cc as any).vv.Logic.addPopBox("審核失敗");
                            }break;
                            case  LanguageType.JAPANESE:{
                                (cc as any).vv.Logic.addPopBox("審査不通過");
                            }break;
                            case  LanguageType.KOREAN:{
                                (cc as any).vv.Logic.addPopBox("심사 실패");
                            }break;
                        }
                    }break;
                }
            } else {
                t.msg &&  (cc as any).vv.Logic.addPopBox(t.msg);
            }
            }.bind(this), null, null);
    }

    clickEvent(e:TouchEvent, args:string){
        switch(args){
            case "close":{
                (cc as any).vv.PrefabFactory.releasePrefab(this.node);
            }break;
            case "cancelagent":{
                (cc as any).vv.Http.postRequest("/index/dealer/cancelApply", null, function (t) {
                    if (1 == t.code) {
                        if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.CHINESE) {
                            (cc as any).vv.Logic.addPopBox("已取消");
                        }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.TRADITIONALCHINESE) {
                            (cc as any).vv.Logic.addPopBox("已取消");
                        }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.ENGLISH) {
                            (cc as any).vv.Logic.addPopBox("Canceled");
                        }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.JAPANESE) {
                            (cc as any).vv.Logic.addPopBox("キャンセル済み");
                        }else if (LanguageManager.getInstance().getCurrentLanguage() == LanguageType.KOREAN) {
                            (cc as any).vv.Logic.addPopBox("취소됨");
                        }
                        (cc as any).vv.PrefabFactory.releasePrefab(this.node);
                    } else {
                        t.msg &&  (cc as any).vv.Logic.addPopBox(t.msg);
                    }
                    }.bind(this), null, null);
            }break;
        }
    }

    // update (dt) {}
}
