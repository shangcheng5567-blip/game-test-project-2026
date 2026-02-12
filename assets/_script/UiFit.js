cc.Class({
  extends: cc.Component,
  properties: {
    mainSp: cc.Sprite
  },
  onLoad: function () {
    var t = cc.find("Canvas/UIRoot");
    var i = cc.view.getFrameSize().width;
    var n = cc.view.getFrameSize().height;
    var e = this.node.getComponent(cc.Canvas).designResolution.width;
    var s = this.node.getComponent(cc.Canvas).designResolution.height;
    var c = 0;
    var o = 0;
    if (cc.sys.isMobile) {
      if (s / e >= n / i) {
        o = s;
        c = s * i / n;
      } else {
        c = e;
        var a = 0;
        if (cc.sys.isNative && cc.sys.platform == cc.sys.IPHONE) {
          var r = cc.view.getFrameSize();
          if (750 == r.width && 1624 == r.height) {
            a = 120;
          } else {
            1125 == r.width && 2436 == r.height && (a = 180);
          }
        }
        o = e * (n - a) / i;
      }
      t.width = c;
      t.height = o;
      cc.view.setDesignResolutionSize(c, o, cc.ResolutionPolicy.SHOW_ALL);
      this.mainSp && this.initMainSp();
    } else {
      o = s;
      c = e;
      t.width = c;
      t.height = o;
      cc.view.setDesignResolutionSize(c, o, cc.ResolutionPolicy.FIXED_HEIGHT);
    }
  },
  initMainSp: function () {
    var t = cc.find("Canvas/UIRoot");
    this.mainSp.width;
    t.width;
    var i = t.width / this.mainSp.width;
    var n = t.height / this.mainSp.height;
    if (i >= n && i >= 1) {
      this.mainSp.scaleX = i;
      this.mainSp.scaleY = i;
    } else if (i <= n && n <= 1) {
      this.mainSp.scaleX = i;
      this.mainSp.scaleY = i;
    } else {
      this.mainSp.scaleX = n;
      this.mainSp.scaleY = n;
    }
  }
});