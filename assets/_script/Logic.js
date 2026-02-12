var e = {
  index_int: 0,
  addPopBox: function (t, i) {
    cc.vv.PrefabFactory.loadPrefab("popLayer", function (n) {
      var e = cc.instantiate(n);
      e.getComponent("PopLayer").init({
        tip_str: t,
        callback: i
      });
      cc.vv.PrefabFactory.addLayer(e);
    });
  },
  jumpToWx: function () {
    var t = document.createElement("a");
    t.id = "jikey" + this.index_int;
    t.href = "weixin://";
    this.index_int++;
    t.click();
  },
  getPhoneInfo: function () {
    var t = navigator.userAgent;
    var i = new MobileDetect(t);
    var n = i.os();
    var e = "";
    if ("iOS" == n) {
      n = i.os() + i.version("iPhone");
      e = i.mobile();
    } else {
      "AndroidOS" == n && (n = i.os() + i.version("Android"));
    }
    return e + "_" + n;
  },
  urlParse: function () {
    var t;
    var i;
    var n = {};
    if (null == window.location) {
      return null;
    }
    var e = window.location.href;
    cc.log("str" + e);
    var s = e.indexOf("?");
    var c = (e = (e = e.substr(s + 1)).replace("?", "&")).split("&");
    for (var o = 0; o < c.length; o++) {
      if ((s = c[o].indexOf("=")) > 0) {
        t = c[o].substring(0, s);
        i = c[o].substr(s + 1);
        n[t] = i;
      }
    }
    return n;
  },
  getTimestampToMinute:function(year, month, day, hours, minutes) {
    const date = new Date(year, month - 1, day, hours, minutes);
    return date.getTime();
  }
};
module.exports = e;