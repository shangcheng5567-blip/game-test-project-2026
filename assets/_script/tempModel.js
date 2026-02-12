var e = function () {};
e.prototype.init = function () {};
var s = null;
module.exports = {
  getSingle: function () {
    s || (s = new e());
    return s;
  }
};