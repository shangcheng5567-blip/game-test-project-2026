const { default: LanguageManager, LanguageType } = require("./LanguageManager");
var e = "https://www.yu2020.online/";
var s = cc.Class({
  extends: cc.Component,
  statics: {
    sessionId: 0,
    userId: 0,
    master_url: e,
    url: e,
    sendRequest: function (t, i, n, e) {
      var c = cc.loader.getXMLHttpRequest();
      c.timeout = 5e3;
      var o = "";
      if (null !== i) {
        o = "?";
        for (var a in i) {
          "?" != o && (o += "&");
          o += a + "=" + i[a];
        }
      }
      null == e && (e = s.url);
      var r = e + t + encodeURI(o);
      c.open("GET", r, true);
      cc.sys.isNative && c.setRequestHeader("Accept-Encoding", "gzip,deflate", "text/html;charset=UTF-8");
      c.onreadystatechange = function () {
        if (4 === c.readyState && c.status >= 200 && c.status < 300) {
          cc.log("http [" + r + "]response(" + c.responseText.length + "):" + c.responseText);
          try {
            var t = JSON.parse(c.responseText);
            null !== n && n(t);
          } catch (t) {
            cc.log("err:" + t + "11" + c.status);
          } finally {
            cc.vv && cc.vv.wc;
          }
        }
      };
      cc.vv && cc.vv.wc;
      c.send();
      return c;
    },
    postRequest: function (t, i, n, e, c) {
      cc.vv.PrefabFactory._mask && (cc.vv.PrefabFactory._mask.active = true);
      var o = cc.loader.getXMLHttpRequest();
      o.timeout = 5e3;
      var a = "";
      if (null !== i) {
          a = "?";
          for (var r in i) {
              "?" != a && (a += "&");
              a += r + "=" + i[r];
          }
      }
      (0 == cc.sys.isNative || cc.sys.isBrowser) && (o.withCredentials = true);
      null == e && (e = s.url);
      encodeURI(a);
      var u = e + t + encodeURI(a);
      o.open("POST", u, true);
      cc.sys.isNative && o.setRequestHeader("Accept-Encoding", "gzip,deflate", "text/html;charset=UTF-8");
      c && o.setRequestHeader("Content-type", "application/json");
      o.setRequestHeader("token", cc.vv.UserInfo.token);
      o.setRequestHeader("languageclient", LanguageManager.getInstance().getCurrentLanguage());
      // 错误处理回调函数
      var handleError = function(errorType, errorMsg) {
          cc.vv.PrefabFactory._mask && (cc.vv.PrefabFactory._mask.active = false);
          console.error("POST请求失败: " + errorType, errorMsg);
          // 如果有错误回调函数 e，则调用它
          if (typeof e === 'function') {
              e({ 
                  errorType: errorType, 
                  message: errorMsg,
                  status: o.status || 0
              });
          }
      };
      
      // 监听网络错误（无网络、CORS错误等）
      o.onerror = function() {
          cc.vv.Logic.addPopBox("NETWORK_ERROR");
      };
      
      // 监听请求超时
      o.ontimeout = function() {
          cc.vv.Logic.addPopBox("NETWORK_TIMEOUT");
      };
      
      // 监听请求被取消
      o.onabort = function() {
          cc.vv.Logic.addPopBox("NETWORK_ABORTED");
      };
      
      o.onreadystatechange = function () {
          if (4 === o.readyState) {
              // 状态码为0通常是网络层错误（跨域、无网络）
              if (o.status === 0) {
                  // 如果onerror事件没有触发，这里补充处理
                  if (!o._errorHandled) {
                      cc.vv.Logic.addPopBox("NETWORK_ERROR");
                      o._errorHandled = true;
                  }
                  return;
              }
              
              // 状态码200-299表示成功
              if (o.status >= 200 && o.status < 300) {
                  try {
                      cc.vv.PrefabFactory._mask && (cc.vv.PrefabFactory._mask.active = false);
                      var t = JSON.parse(o.responseText);
                      null !== n && n(t);
                  } catch (t) {
                  } finally {
                      cc.vv && cc.vv.wc;
                  }
              } 
              // 其他状态码表示服务器错误
              else {
                  var errorMsg = '服务器错误，状态码: ' + o.status;
                  if (o.responseText) {
                      errorMsg += ', 响应: ' + o.responseText.substring(0, 100);
                  }
                  console.log('SERVER_ERROR', errorMsg);
              }
          }
      };
      
      if (c) {
          o.send(c);
      } else {
          o.send();
      }
      return o;
  }
  }
});