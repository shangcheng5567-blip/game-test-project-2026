// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

const { ccclass, property } = cc._decorator;

// 语言类型枚举
export enum LanguageType {
    CHINESE = "chinese",
    TRADITIONALCHINESE = "traditionalChinese",
    ENGLISH = "english",
    JAPANESE = "japanese",
    KOREAN = "Korean"
}

@ccclass
export default class LanguageManager extends cc.Component {
    private static instance: LanguageManager;
    private currentLanguage: LanguageType;

    // 语言改变事件回调数组
    private onLanguageChangedCallbacks: Array<{ call: (tar: cc.Component) => void, target: cc.Component }> = [];

    public static getInstance(): LanguageManager {
        if (!LanguageManager.instance) {
            LanguageManager.instance = new LanguageManager();
        }
        return LanguageManager.instance;
    }

    public init(defaultLanguage: LanguageType): void {
        this.currentLanguage = defaultLanguage;
    }

    public setLanguage(language: LanguageType): void {
        this.currentLanguage = language;
        // 发布语言切换事件
        this.notifyLanguageChanged();
    }

    public getCurrentLanguage(): LanguageType {
        return this.currentLanguage;
    }

    // 注册语言改变事件
    public onLanguageChanged(an: { call: (tar: cc.Component) => void, target: cc.Component }): void {
        let islike = false;
        for (let i = 0; i < this.onLanguageChangedCallbacks.length; i++) {
            const element = this.onLanguageChangedCallbacks[i];
            if (element.target.node.name == an.target.node.name) {
                islike = true;
                break;
            }
        }

        if (!islike) {
            this.onLanguageChangedCallbacks.push(an);
        }
    }

    // 移除语言改变事件
    public offLanguageChanged(an: { call: (tar: cc.Component) => void, target: cc.Component }): void {
        for (let i = 0; i < this.onLanguageChangedCallbacks.length; i++) {
            const element = this.onLanguageChangedCallbacks[i];
            if (element.target.node.name == an.target.node.name) {
                this.onLanguageChangedCallbacks.splice(i, 1);
                break;
            }
        }
    }

    // 通知所有注册者语言已改变
    private notifyLanguageChanged(): void {
        this.onLanguageChangedCallbacks.forEach(callback => {
            callback.call(callback.target);
        });
    }
}
