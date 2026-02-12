// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import LanguageManager, { LanguageType } from "./LanguageManager";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LocalizedSprite extends cc.Component {
    @property({
        type: [cc.SpriteFrame],
        tooltip: "简体中文图片帧"
    })
    public chineseSpriteFrames: cc.SpriteFrame[] = [];

    @property({
        type: [cc.SpriteFrame],
        tooltip: "英文图片帧"
    })
    public englishSpriteFrames: cc.SpriteFrame[] = [];

    @property({
        type: [cc.SpriteFrame],
        tooltip: "翻译中文图片帧"
    })
    public tranChineseSpriteFrames: cc.SpriteFrame[] = [];

    @property({
        type: [cc.SpriteFrame],
        tooltip: "日语图片帧"
    })
    public japanSpriteFrames: cc.SpriteFrame[] = [];

    @property({
        type: [cc.SpriteFrame],
        tooltip: "韩语图片帧"
    })
    public koreaSpriteFrames: cc.SpriteFrame[] = [];

    private sprite: cc.Sprite;

    protected onLoad(): void {
        this.sprite = this.getComponent(cc.Sprite);
        this.updateSpriteFrame(this);
    }

    protected start(): void {
        // 监听语言切换事件
        LanguageManager.getInstance().onLanguageChanged({ call: this.updateSpriteFrame, target: this });
    }

    protected onDestroy(): void {
        // 移除语言切换事件监听
        LanguageManager.getInstance().offLanguageChanged({ call: this.updateSpriteFrame, target: this });
    }

    private updateSpriteFrame(tar): void {
        const currentLanguage = LanguageManager.getInstance().getCurrentLanguage();
        let frames: cc.SpriteFrame[] = [];
        if (currentLanguage === LanguageType.CHINESE) {
            frames = tar.chineseSpriteFrames;
        } else if (currentLanguage === LanguageType.ENGLISH) {
            frames = tar.englishSpriteFrames;
        } else if (currentLanguage === LanguageType.TRADITIONALCHINESE) {
            frames = tar.tranChineseSpriteFrames;
        } else if (currentLanguage === LanguageType.JAPANESE) {
            frames = tar.japanSpriteFrames;
        } else if (currentLanguage === LanguageType.KOREAN) {
            frames = tar.koreaSpriteFrames;
        }

        if (frames.length > 0) {
            tar.sprite.spriteFrame = frames[0];

            if (tar.getComponent(cc.Button) && tar.getComponent(cc.Button).transition == cc.Button.Transition.SPRITE) {
                tar.getComponent(cc.Button).normalSprite = frames[0];
                tar.getComponent(cc.Button).pressedSprite = frames[1];
                tar.getComponent(cc.Button).hoverSprite = frames[1];
                tar.getComponent(cc.Button).disabledSprite = frames[1];
            }
        }
    }
}
