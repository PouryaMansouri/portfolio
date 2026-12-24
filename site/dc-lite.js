/*
 * dc-lite: a small renderer for the site's page templates.
 * Each page ships a template tree (window.__TPL) and a logic class
 * (class Component extends DCLogic) whose renderVals() feeds the template.
 * Rendering is done by React, so state, refs and lifecycle work as usual.
 */
(function () {
  'use strict';
  var R = window.React;
  var HOLE = /\{\{([^}]+)\}\}/g;
  var WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;
  var RENAME = {
    'class': 'className', 'for': 'htmlFor',
    'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
    'fill-rule': 'fillRule', 'clip-rule': 'clipRule', 'stroke-dasharray': 'strokeDasharray'
  };
  var styleCache = new Map();

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var v = scope[parts[0]];
    for (var i = 1; i < parts.length; i++) v = v == null ? undefined : v[parts[i]];
    return v;
  }

  function fill(text, scope) {
    return text.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }

  function value(raw, scope) {
    var m = raw.match(WHOLE);
    return m ? lookup(m[1], scope) : (raw.indexOf('{{') < 0 ? raw : fill(raw, scope));
  }

  function parseStyle(str) {
    var hit = styleCache.get(str);
    if (hit) return hit;
    var out = {}, depth = 0, start = 0, parts = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ';' && depth === 0) { parts.push(str.slice(start, i)); start = i + 1; }
    }
    parts.push(str.slice(start));
    parts.forEach(function (decl) {
      var c = decl.indexOf(':');
      if (c < 0) return;
      var name = decl.slice(0, c).trim(), val = decl.slice(c + 1).trim();
      if (!name || !val) return;
      name = name.replace(/^-webkit-/, 'Webkit-').replace(/-([a-z])/g, function (_, l) { return l.toUpperCase(); });
      out[name] = val;
    });
    if (styleCache.size > 4000) styleCache.clear();
    styleCache.set(str, out);
    return out;
  }

  function kids(list, scope) {
    var out = [];
    for (var i = 0; i < list.length; i++) out.push(render(list[i], scope, i));
    return out;
  }

  function render(node, scope, key) {
    if (typeof node === 'string') return node.indexOf('{{') < 0 ? node : fill(node, scope);
    var tag = node[0], attrs = node[1], children = node[2];
    if (tag === 'sc-for') {
      var list = value(attrs.list, scope) || [];
      return R.createElement(R.Fragment, { key: key }, list.map(function (item, i) {
        var s = Object.create(scope);
        s[attrs.as] = item; s.$index = i;
        return R.createElement.apply(R, [R.Fragment, { key: i }].concat(kids(children, s)));
      }));
    }
    if (tag === 'sc-if') {
      return value(attrs.value, scope) ? R.createElement.apply(R, [R.Fragment, { key: key }].concat(kids(children, scope))) : null;
    }
    var props = { key: key };
    for (var name in attrs) {
      if (name.indexOf('hint-') === 0) continue;
      var v = value(attrs[name], scope);
      if (name === 'style') v = parseStyle(String(v));
      props[RENAME[name] || name] = v;
    }
    return R.createElement.apply(R, [tag, props].concat(kids(children, scope)));
  }

  window.DCLogic = class DCLogic extends R.Component {
    render() {
      var vals = this.renderVals ? this.renderVals() : {};
      return R.createElement.apply(R, [R.Fragment, null].concat(kids(window.__TPL, vals)));
    }
  };

  window.__dcMount = function (Component) {
    var root = window.ReactDOM.createRoot(document.getElementById('root'));
    // Render synchronously so scripts that follow (the WebGL hero) find the page in place.
    window.ReactDOM.flushSync(function () { root.render(R.createElement(Component)); });
  };
})();
