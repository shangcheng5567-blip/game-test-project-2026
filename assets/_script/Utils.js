var e = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (t) {
  return typeof t;
} : function (t) {
  if (t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype) {
    return "symbol";
  } else {
    return typeof t;
  }
};
var s = {
  formatTime: function (t) {
    var i = [0, 0, 0, 0, 0];
    i[4] = t % 1e3;
    i[3] = parseInt(t / 1e3) > 9 ? parseInt(t / 1e3) : "0" + parseInt(t / 1e3);
    if (i[3] >= 60) {
      i[2] = parseInt(i[3] / 60);
      i[3] = i[3] % 60;
      if (i[2] >= 60) {
        i[1] = parseInt(i[2] / 60);
        i[2] = i[2] % 60;
        if (i[1] >= 24) {
          i[0] = parseInt(i[1] / 24);
          i[1] = i[1] % 24;
        }
      }
      i[2] = i[2] > 9 ? i[2] : "0" + i[2];
      i[3] = i[3] > 9 ? i[3] : "0" + i[3];
    }
    return i;
  },
  objDeepCopy: function (t) {
    if (null == t) {
      return null;
    }
    var i = t instanceof Array ? [] : {};
    for (var n in t) {
      i[n] = "object" === e(t[n]) ? this.objDeepCopy(t[n]) : t[n];
    }
    return i;
  },
  randomInt: function (t, i) {
    var n = t + Math.random() * (i - t + 1);
    (n = Math.floor(n)) > i && (n = i);
    return n;
  },
  dataTimeToString: function (t) {
    var i = new Date();
    var n = n ? parseFloat(n) : i.getTimezoneOffset() / 60;
    var e = new Date(t + 60 * (n + 8) * 60 * 1e3);
    e.getFullYear();
    var s = e.getMonth() + 1;
    var c = e.getDate();
    var o = e.getHours();
    var a = e.getMinutes();
    var r = e.getSeconds();
    o = o < 10 ? "0" + o : o;
    a = a < 10 ? "0" + a : a;
    r = r < 10 ? "0" + r : r;
    return s + "/" + c + " " + o + ":" + a;
  },
  webCopyString: function (t) {
    var i = t;
    var n = document.createElement("textarea");
    n.value = i;
    n.setAttribute("readonly", "");
    n.style.contain = "strict";
    n.style.position = "absolute";
    n.style.left = "-9999px";
    n.style.fontSize = "12pt";
    var e = getSelection();
    var s = false;
    e.rangeCount > 0 && (s = e.getRangeAt(0));
    document.body.appendChild(n);
    n.select();
    n.selectionStart = 0;
    n.selectionEnd = i.length;
    var c = false;
    try {
      c = document.execCommand("copy");
    } catch (t) {}
    document.body.removeChild(n);
    if (s) {
      e.removeAllRanges();
      e.addRange(s);
    }
    return c;
  }
};
module.exports = s;