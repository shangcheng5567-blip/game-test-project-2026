cc.Class({
  extends: cc.Component,
  properties: {
    numLabels: [cc.Label],
    _localNum_int: 0,
    isbalance:cc.Boolean
  },
  start: function () {},
  gundong1: function (t, i, n) {
    var e = 0;
    cc.vv.AudioMgr.playSFX("sounds/normal/hit", false, function () {}.bind(this), false);
    this.schedule(function () {
      cc.vv.AudioMgr.playSFX("sounds/normal/hit", false, function () {}.bind(this), false);
      var s = 1111 * (parseInt(9 * Math.random()) + 1);
      this.setNum(s);
      if (i && ++e > i) {
        this.unscheduleAllCallbacks();
        this.setNum(t);
        this.shuzishan(n);
      }
    }.bind(this), .05, i);
  },
  shuzishan: function (t) {
    var i = 0;
    cc.vv.AudioMgr.playSFX("sounds/normal/Y008", false, function () {}.bind(this), true);
    this.schedule(function () {
      this.numLabels[0].node.parent.active = !this.numLabels[0].node.parent.active;
      if (++i > 10 && t) {
        this.numLabels[0].node.parent.active = true;
        return void t();
      }
    }.bind(this), .2, 10);
  },
  gundong2: function (t, i) {
    var n = 0;
    cc.vv.AudioMgr.playSFX("sounds/normal/hit", false, function () {}.bind(this), false);
    this.schedule(function () {
      cc.vv.AudioMgr.playSFX("sounds/normal/hit", false, function () {}.bind(this), false);
      var e = 1 + parseInt(14 * Math.random());
      this.setNum(e);
      t && ++n > t && i && i();
    }.bind(this), .05, t);
  },
  jianDao0: function (t, i) {
    var n = Math.ceil(this._localNum_int / t);
    var e = function () {
      this._localNum_int -= n;
      this._localNum_int < 0 && (this._localNum_int = 0);
      this.setNum(this._localNum_int);
      if (0 == this._localNum_int) {
        this.unschedule(e);
        i && i();
      }
    }.bind(this);
    this.schedule(e, .05, t);
  },
  jiaDaoNum: function (t) {
    var i = Math.ceil((t - this._localNum_int) / time_int);
    var n = function () {
      this._localNum_int += i;
      this._localNum_int > t && (this._localNum_int = t);
      this.setNum(this._localNum_int);
      if (this._localNum_int = t) {
        this.unschedule(n);
        callback && callback();
      }
    }.bind(this);
    this.schedule(n, .05, time_int);
  },
  setNum: function (t, i) {
    if(this.isbalance){
      console.log("ccccccccccccccccccc", t);
    }
    this._localNum_int = t;
    i && this.unscheduleAllCallbacks();
    var n = (t += "").length;
    var e = 1;
    for (var s = this.numLabels.length - 1; s >= 0; s--) {
      this.numLabels[s].string = e > n ? "" : t[n - e];
      e++;
    }
  },
  getNum: function () {
    return this._localNum_int;
  },
  jiaDaoNumMan: function (t, i) {
    this.unscheduleAllCallbacks();
    cc.vv.AudioMgr.playSFX("sounds/normal/hit", false, function () {}.bind(this), true);
    var n = t - 8;
    n <= 0 && (n += 14);
    this.setNum(n);
    cc.log(n);
    var e = function () {
      (n += 1) > 14 && (n = 1);
      this.setNum(n);
      if (n == t && (this.unschedule(e), i)) {
        i();
      } else {
        cc.vv.AudioMgr.playSFX("sounds/normal/hit", false, function () {}.bind(this), true);
      }
    }.bind(this);
    this.schedule(e, .2, 8);
  }
});