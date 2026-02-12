// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

const {ccclass, property} = cc._decorator;

@ccclass
export default class ApplyMemberSelectPanel extends cc.Component {


    start () {
        (cc as any).vv.Http.postRequest("/index/dealer/getApply", null, function (t) {
            if (1 == t.code && t.data) {
                (cc as any).vv.PrefabFactory.loadPrefab("CancelMembership", function (t) {
                    var i = cc.instantiate(t);
                    (cc as any).vv.PrefabFactory.addLayer(i);
                    this.scheduleOnce(()=>{ (cc as any).vv.PrefabFactory.releasePrefab(this.node);}, 0);
                  }.bind(this));
            } else {
                (cc as any).vv.PrefabFactory.loadPrefab("ApplyMembership", function (t) {
                    var i = cc.instantiate(t);
                    (cc as any).vv.PrefabFactory.addLayer(i);
                    this.scheduleOnce(()=>{ (cc as any).vv.PrefabFactory.releasePrefab(this.node);}, 0);
                }.bind(this));
            }
            }.bind(this), null, null);
    }

    // update (dt) {}
}
