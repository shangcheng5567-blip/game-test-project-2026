// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import LanguageManager, { LanguageType } from "./LanguageManager";

const { ccclass, property } = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    @property({
        type: [cc.String],
        tooltip: "中文文本"
    })
    public chineseText: string = "";

    @property({
        type: [cc.String],
        tooltip: "英文文本"
    })
    public englishText: string = "";

    @property({
        type: [cc.String],
        tooltip: "繁体中文文本"
    })
    public traditionalChineseText: string = "";

    @property({
        type: [cc.String],
        tooltip: "日文文本"
    })
    public japanText: string = "";

    @property({
        type: [cc.String],
        tooltip: "韩文文本"
    })
    public koreanText: string = "";

    private label: cc.EditBox;

    // LIFE-CYCLE CALLBACKS:

    protected onLoad(): void {
        this.label = this.getComponent(cc.EditBox);
        this.updateLabelFrame(this);
    }

    protected start(): void {
        // 监听语言切换事件
        LanguageManager.getInstance().onLanguageChanged({ call: this.updateLabelFrame, target: this });
    }

    protected onDestroy(): void {
        // 移除语言切换事件监听
        LanguageManager.getInstance().offLanguageChanged({ call: this.updateLabelFrame, target: this });
    }

    private updateLabelFrame(tar): void {
        const currentLanguage = LanguageManager.getInstance().getCurrentLanguage();
        let _text: string = "";
        if (currentLanguage === LanguageType.CHINESE) {
            _text = tar.chineseText;
        } else if (currentLanguage === LanguageType.ENGLISH) {
            _text = tar.englishText;
        } else if (currentLanguage === LanguageType.TRADITIONALCHINESE) {
            _text = tar.traditionalChineseText;
        } else if (currentLanguage === LanguageType.JAPANESE) {
            _text = tar.japanText;
        } else if (currentLanguage === LanguageType.KOREAN) {
            _text = tar.koreanText;
        }
        tar.label.placeholder = _text;
    }
}
