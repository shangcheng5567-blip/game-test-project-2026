// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import cusServerItem from "./cusServerItem";

const {ccclass, property} = cc._decorator;

@ccclass
export default class cusServerLayer extends cc.Component {

    @property(cc.Node)
    item: cc.Node = null;
    @property(cc.Node)
    content: cc.Node = null;

    // onLoad () {}

    start () {
        cc.vv.Http.postRequest("/index/index/getConactList", null, function (t) {
            if (1 == t.code) {
                for(let it of t.data){
                    let itemNode:cc.Node = cc.instantiate(this.item);
                    itemNode.active = true;
                    let itemJS = itemNode.getComponent(cusServerItem);
                    itemJS.setData(it);
                    this.content.addChild(itemNode);
                }
            } else {
              t.msg && cc.vv.Logic.addPopBox(t.msg);
            }
          }.bind(this), null, null);
    }
    clickEvent(e, key){
        switch(key){
            case "close":{
                (cc as any).vv.PrefabFactory.releasePrefab(this.node);
              }break;
              case "copy":{

              }break;
        }
      }
    // update (dt) {}
}
