// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import LanguageManager, { LanguageType } from "./LanguageManager";

const {ccclass, property} = cc._decorator;
@ccclass
export default class cusServerItem extends cc.Component {

    @property(cc.Label)
    private contactLabel:cc.Label;
    @property(cc.Label)
    private nameLabel:cc.Label;
    @property(cc.Sprite)
    private icon:cc.Sprite;

    start () {

    }

    public setData(it){
        this.contactLabel.string = it.conact;
        this.nameLabel.string = it.name;
        let self = this;
        cc.loader.load({url:it.image,type:'jpg'},function(err,tex){
            if(tex)
            {
                let image = new cc.SpriteFrame(tex);
                if(image)
                {
                    self.icon.spriteFrame = image;
                  
                }
            }
        });
    }

    clickEvent(e, key){
        switch(key){
              case "copy":{
                cc.vv.Utils.webCopyString(this.contactLabel.string);
                switch(LanguageManager.getInstance().getCurrentLanguage()){
                    case  LanguageType.ENGLISH:{
                        cc.vv.Logic.addPopBox("CopySuccessful");
                    }break;
                    case  LanguageType.TRADITIONALCHINESE:{
                      cc.vv.Logic.addPopBox("複製成功");
                    }break;
                    case  LanguageType.JAPANESE:{
                      cc.vv.Logic.addPopBox("コピー成功");
                    }break;
                    case  LanguageType.KOREAN:{
                      cc.vv.Logic.addPopBox("복사 완료");
                    }break;
                }
              }break;
        }
      }

    // update (dt) {}
}
