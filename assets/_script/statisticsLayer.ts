// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

const {ccclass, property} = cc._decorator;

@ccclass
export default class statisticsLayer extends cc.Component {


    @property(cc.ScrollView)
    private scrollView:cc.ScrollView = null;
    @property(cc.ScrollView)
    private pageView:cc.PageView = null;
    @property([cc.Toggle])
    private toggles:cc.Toggle[] = [];
    @property([cc.Node])
    private pages:cc.Node[] = [];


    start () {
        this.pageView.node.on('page-turning', (event) => {
            // 获取当前页索引
            let currentPageIndex = this.pageView.getCurrentPageIndex();
            this.toggles[currentPageIndex].isChecked = true;
        }, this);

        (cc as any).vv.Http.postRequest("/index/stat/game", null, function (t) {
            if (1 == t.code) {
                let d:any = t.data;
                this.showData(0, d.today_num, d.today_money, d.today_in_money, d.today_profit);
                this.showData(1, d.yesterday_num, d.yesterday_money, d.yesterday_in_money, d.yesterday_profit);
                this.showData(2, d.month_num, d.month_money, d.month_in_money, d.month_profit);
                this.showData(3, d.last_month_num, d.last_month_money, d.last_month_in_money, d.last_month_profit);
                this.showData(4, d.all_num, d.all_money, d.all_in_money, d.all_profit);
            } else {
                t.msg &&  (cc as any).vv.Logic.addPopBox(t.msg);
            }
            }.bind(this), null, null);
    }

    private clickEvent(e:TouchEvent, key:string){
        switch(key){
            case "close":{
                (cc as any).vv.PrefabFactory.releasePrefab(this.node);
            }break;
            case "today":{
                this.pageView.setCurrentPageIndex(0);
            }break;
            case "yesterday":{
                this.pageView.setCurrentPageIndex(1);
            }break;
            case "curMonth":{
                this.pageView.setCurrentPageIndex(2);
            }break;
            case "lastMonth":{
                this.pageView.setCurrentPageIndex(3);
            }break;
            case "historyMonth":{
                this.pageView.setCurrentPageIndex(4);
            }break;
        }
    }

    // update (dt) {}

    private showData(idx:number, num:number, money:number, inMoney:number, profit:number){
        if(this.pages.length <= idx){
            return;
        }
        let nd:cc.Node = this.pages[idx]!;
        nd.getChildByName("NumLabel").getComponentInChildren(cc.Label).string = `${num}`;
        nd.getChildByName("MoneyLabel").getComponentInChildren(cc.Label).string = `${money}`;
        nd.getChildByName("in_MoneyLabel").getComponentInChildren(cc.Label).string = `${inMoney}`;
        nd.getChildByName("ProfitLabel").getComponentInChildren(cc.Label).string = `${profit}`;

    }
}
