/* Element Plus Pencil runtime. Kept as plain JavaScript so it can run inside Pencil's Rhino/JS engine. */
collection.VERSION = "1.0.0";
collection.SOURCE = {
  package: "element-plus",
  version: "2.14.10",
  icons: "@element-plus/icons-vue@2.3.2"
};
collection.FONT_FAMILY = "Inter";
collection.BASE_FONT_SIZE = 14;
collection.TOKENS = /*__TOKENS__*/{};
collection.VECTORS = /*__VECTORS__*/{};
collection.ICON_NAMES = /*__ICON_NAMES__*/{};
collection.RESOURCE_LIST = [{ name: "Official Element Plus icons", type: "svg", prefix: "vectors" }];
collection.DEFAULT_SETTINGS = {
  primaryColor: "#409EFF",
  successColor: "#67C23A",
  warningColor: "#E6A23C",
  dangerColor: "#F56C6C",
  infoColor: "#909399",
  borderRadius: 4,
  defaultFont: "Inter|normal|normal|14px"
};

collection.setting = function (name, fallback) {
  try {
    var p = collection.properties ? collection.properties[name] : null;
    var v = p ? p.value : null;
    if (v && typeof v === "object" && "value" in v) v = v.value;
    return (v === null || v === undefined || v === "") ? fallback : v;
  } catch (e) {
    return fallback;
  }
};

collection.hex2 = function (n) {
  var s = Math.max(0, Math.min(255, Math.round(n))).toString(16);
  return s.length < 2 ? "0" + s : s;
};

collection.rgbHex = function (r, g, b, a) {
  var out = "#" + collection.hex2(r) + collection.hex2(g) + collection.hex2(b);
  if (a !== undefined && a < 1) out += collection.hex2(a * 255);
  return out;
};

collection.parseHex = function (value) {
  var text = String(value || "").trim();
  var rgba = text.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if (rgba) {
    return { r: parseFloat(rgba[1]), g: parseFloat(rgba[2]), b: parseFloat(rgba[3]), a: rgba[4] === undefined ? 1 : parseFloat(rgba[4]) };
  }
  if (text.charAt(0) === "#") {
    if (text.length === 4) text = "#" + text.charAt(1) + text.charAt(1) + text.charAt(2) + text.charAt(2) + text.charAt(3) + text.charAt(3);
    if (text.length === 7) text += "FF";
    if (text.length === 9) {
      return {
        r: parseInt(text.slice(1, 3), 16),
        g: parseInt(text.slice(3, 5), 16),
        b: parseInt(text.slice(5, 7), 16),
        a: parseInt(text.slice(7, 9), 16) / 255
      };
    }
  }
  var c = Color.fromString(text);
  return { r: c.r <= 1 ? c.r * 255 : c.r, g: c.g <= 1 ? c.g * 255 : c.g, b: c.b <= 1 ? c.b * 255 : c.b, a: c.a };
};

collection.mixHex = function (baseHex, mixHex, weight) {
  var b = collection.parseHex(baseHex), m = collection.parseHex(mixHex);
  return collection.rgbHex(
    b.r * (1 - weight) + m.r * weight,
    b.g * (1 - weight) + m.g * weight,
    b.b * (1 - weight) + m.b * weight,
    b.a * (1 - weight) + m.a * weight
  );
};

collection.derivedSemantic = function (semantic, suffix) {
  var key = semantic === "error" ? "danger" : semantic;
  var settingName = key + "Color";
  var raw = collection.setting(settingName, collection.DEFAULT_SETTINGS[settingName]);
  var base = raw && raw.toRGBAString ? raw.toRGBAString() : String(raw);
  var def = collection.TOKENS["color-" + key] || collection.DEFAULT_SETTINGS[settingName];
  var parsed = collection.parseHex(base);
  var baseHex = collection.rgbHex(parsed.r, parsed.g, parsed.b, 1);
  var defaultParsed = collection.parseHex(def);
  var defaultHex = collection.rgbHex(defaultParsed.r, defaultParsed.g, defaultParsed.b, 1);
  if (baseHex.toUpperCase() === defaultHex.toUpperCase()) return null;
  if (!suffix) return baseHex;
  if (suffix.indexOf("light-") === 0) {
    var level = parseFloat(suffix.slice(6));
    return collection.mixHex(baseHex, "#FFFFFF", level / 10);
  }
  if (suffix === "dark-2") return collection.mixHex(baseHex, "#000000", 0.2);
  return baseHex;
};

collection.tc = function (name, alphaPercent) {
  var requested = String(name === null || name === undefined ? "" : name).trim();
  var cssKey = requested.replace(/^--el-/, "");
  var value = null;
  var sem = cssKey.match(/^color-(primary|success|warning|danger|info|error)(?:-(light-[35789]|dark-2))?$/);
  if (sem) {
    var custom = collection.derivedSemantic(sem[1], sem[2] || "");
    value = custom || collection.TOKENS[cssKey] || collection.TOKENS["color-" + (sem[1] === "error" ? "danger" : sem[1])];
  }
  if (!value) value = collection.TOKENS[cssKey];
  if (!value) {
    var aliases = {
      white: "color-white",
      black: "color-black",
      transparent: "#00000000",
      colorPrimary: "color-primary",
      colorSuccess: "color-success",
      colorWarning: "color-warning",
      colorDanger: "color-danger",
      colorError: "color-error",
      colorInfo: "color-info"
    };
    value = aliases[cssKey] ? (collection.TOKENS[aliases[cssKey]] || aliases[cssKey]) : null;
  }
  if (!value) value = "#000000FF";
  var c = Color.fromString(value);
  if (alphaPercent !== undefined && alphaPercent !== null) c.a = c.a * alphaPercent / 100;
  return c;
};

collection.fade = function (color, factor) {
  if (!color) return collection.tc("transparent");
  var c = Color.fromString(color.toRGBAString ? color.toRGBAString() : String(color));
  c.a = c.a * factor;
  return c;
};

collection.rgba = function (color) {
  if (!color) return "none";
  if (color.toRGBAString) return color.toRGBAString();
  return String(color);
};

collection.uiScale = function () {
  try {
    var f = collection.setting("defaultFont", null);
    var font = typeof f === "string" ? Font.fromString(f) : f;
    var px = font && font.getPixelHeight ? font.getPixelHeight() : 14;
    return px > 0 && isFinite(px) ? px / 14 : 1;
  } catch (e) {
    return 1;
  }
};

collection.weightString = function (weight) {
  var n = parseInt(weight, 10);
  if (isNaN(n) || n === 400) return weight === "bold" ? "bold" : "normal";
  if (n === 700 || weight === "bold") return "bold";
  if (n === 100) return "100";
  if (n === 300) return "300";
  if (n === 500) return "500";
  if (n === 600) return "600";
  return "normal";
};

collection.font = function (size, weight, style) {
  var setting = collection.setting("defaultFont", collection.DEFAULT_SETTINGS.defaultFont);
  var base = typeof setting === "string" ? Font.fromString(setting) : setting;
  var family = (base && base.family) ? base.family : collection.FONT_FAMILY;
  var basePx = (base && base.getPixelHeight) ? base.getPixelHeight() : collection.BASE_FONT_SIZE;
  var scale = basePx > 0 && isFinite(basePx) ? basePx / collection.BASE_FONT_SIZE : 1;
  var px = Math.max(9, Math.round((typeof size === "number" ? size : 14) * scale));
  return Font.fromString([
    family,
    collection.weightString(weight || 400),
    style || "normal",
    px + "px"
  ].join("|"));
};

collection.radius = function (subtract) {
  var base = parseFloat(collection.setting("borderRadius", collection.DEFAULT_SETTINGS.borderRadius));
  if (!isFinite(base)) base = 4;
  return Math.max(0, Math.round((base - (subtract || 0)) * 10) / 10);
};

collection.sizePx = function (n) {
  return Math.round(n * collection.uiScale() * 10) / 10;
};

collection.clean = function (value) {
  if (value === null || value === undefined) return "";
  var s = String(value);
  s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "");
  s = s.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"');
  return s.replace(/\r/g, "");
};

collection.num = function (value, fallback) {
  if (value && typeof value === "object" && value.value !== undefined) value = value.value;
  var n = Number(value);
  return isFinite(n) ? n : fallback;
};

collection.stripTags = collection.clean;
collection.lines = function (text) {
  return collection.clean(text).split("\n").map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
};

collection.hasImage = function (img) {
  return !!(img && img.data && img.data.length > 0);
};

collection.getVectorXML = function (name) {
  if (!name) return null;
  var key = String(name).replace(/^collection:\/\/vectors\//, "").replace(/\.svg$/, "");
  key = collection.ICON_NAMES[key] || key;
  key = key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  return collection.VECTORS[key] || null;
};

collection.getIconXML = function (prop) {
  if (!prop) return null;
  if (prop.getDataAsXML) {
    try {
      var xml = prop.getDataAsXML();
      if (xml) return xml;
    } catch (e) {}
  }
  if (prop.data) {
    var match = String(prop.data).match(/vectors\/([^?]+)\.svg/);
    if (match) return collection.getVectorXML(match[1]);
  }
  return null;
};

collection.NS = "http://www.w3.org/2000/svg";
collection.node = function (name, attrs, children, text) {
  var n = { _uri: collection.NS, _name: name };
  if (attrs) {
    for (var k in attrs) {
      if (attrs[k] !== undefined && attrs[k] !== null) n[k] = attrs[k];
    }
  }
  if (children && children.length) n._children = children;
  if (text !== undefined && text !== null) n._text = String(text);
  return n;
};

collection.group = function (children, attrs) {
  return collection.node("g", attrs || {}, children || []);
};

collection.finish = function (spec) {
  var doc = (typeof F !== "undefined" && F && F._target && F._target.ownerDocument) ? F._target.ownerDocument : document;
  return Dom.newDOMFragment([spec], doc);
};

collection.paintStyle = function (fill, stroke, strokeWidth, dash, extra) {
  var parts = ["fill: " + (fill ? collection.rgba(fill) : "none") + ";"];
  if (stroke && strokeWidth > 0) {
    parts.push("stroke: " + collection.rgba(stroke) + ";");
    parts.push("stroke-width: " + strokeWidth + ";");
    parts.push("stroke-linejoin: round;");
    parts.push("stroke-linecap: round;");
    if (dash) parts.push("stroke-dasharray: " + dash + ";");
  }
  if (extra) parts.push(extra);
  return parts.join("");
};

collection.rect = function (x, y, w, h, r, fill, stroke, sw, dash, extra) {
  return collection.node("rect", {
    x: x, y: y, width: Math.max(0, w), height: Math.max(0, h),
    rx: r || 0, ry: r || 0,
    style: collection.paintStyle(fill, stroke, sw || 0, dash, extra)
  });
};

collection.circle = function (cx, cy, r, fill, stroke, sw, extra) {
  return collection.node("circle", {
    cx: cx, cy: cy, r: Math.max(0, r),
    style: collection.paintStyle(fill, stroke, sw || 0, null, extra)
  });
};

collection.path = function (d, fill, stroke, sw, dash, extra) {
  return collection.node("path", {
    d: d,
    style: collection.paintStyle(fill, stroke, sw || 0, dash, extra)
  });
};

collection.line = function (x1, y1, x2, y2, color, sw, dash) {
  return collection.node("line", {
    x1: x1, y1: y1, x2: x2, y2: y2,
    style: collection.paintStyle(null, color, sw || 1, dash)
  });
};

collection.box = function (specs, x, y, w, h, r, fill, stroke, sw, dash) {
  var bw = sw === undefined ? 1 : sw;
  if (fill && collection.rgba(fill) !== "#00000000") {
    specs.push(collection.rect(x, y, w, h, r || 0, fill, null, 0));
  }
  if (stroke && bw > 0 && collection.rgba(stroke) !== "#00000000") {
    specs.push(collection.rect(x + bw / 2, y + bw / 2, Math.max(0, w - bw), Math.max(0, h - bw), Math.max(0, (r || 0) - bw / 2), null, stroke, bw, dash));
  }
  return specs;
};

collection.roundedPath = function (x, y, w, h, r) {
  r = Math.max(0, Math.min(r || 0, w / 2, h / 2));
  if (!r) return "M" + x + "," + y + " H" + (x + w) + " V" + (y + h) + " H" + x + " Z";
  return "M" + (x + r) + "," + y +
    " H" + (x + w - r) + " A" + r + "," + r + " 0 0 1 " + (x + w) + "," + (y + r) +
    " V" + (y + h - r) + " A" + r + "," + r + " 0 0 1 " + (x + w - r) + "," + (y + h) +
    " H" + (x + r) + " A" + r + "," + r + " 0 0 1 " + x + "," + (y + h - r) +
    " V" + (y + r) + " A" + r + "," + r + " 0 0 1 " + (x + r) + "," + y + " Z";
};

collection.textSpec = function (text, x, y, font, color, opts) {
  opts = opts || {};
  var style = "font-family: " + font.family + "; font-size: " + font.getPixelHeight() +
    "px; font-weight: " + (font.weight || "normal") +
    "; font-style: " + (font.style || "normal") +
    "; fill: " + collection.rgba(color) +
    "; dominant-baseline: central; text-anchor: " + (opts.anchor || "start") + ";";
  if (opts.letterSpacing) style += " letter-spacing: " + opts.letterSpacing + ";";
  if (opts.opacity !== undefined) style += " opacity: " + opts.opacity + ";";
  return collection.node("text", { x: x, y: y, style: style }, null, String(text));
};

collection.measureTextWidth = function (text, font) {
  text = collection.clean(text || "");
  if (!text) return 0;
  var size = font && font.getPixelHeight ? font.getPixelHeight() : 14;
  try {
    if (!collection._measureContext) collection._measureContext = document.createElement("canvas").getContext("2d");
    var ctx = collection._measureContext;
    var weight = font && font.weight && font.weight !== "normal" ? font.weight : "400";
    ctx.font = (font && font.style === "italic" ? "italic " : "") + weight + " " + size + "px " + ((font && font.family) || collection.FONT_FAMILY);
    var width = ctx.measureText(text).width;
    if (width > 0 && isFinite(width)) return width;
  } catch (e) {}
  return text.length * size * 0.56;
};

collection.fontHeight = function (font) {
  return font && font.getPixelHeight ? font.getPixelHeight() : 14;
};

collection.wrapLines = function (text, font, maxWidth) {
  var paragraphs = collection.clean(text).split("\n");
  var out = [];
  for (var p = 0; p < paragraphs.length; p++) {
    var para = paragraphs[p];
    if (!para.length) { out.push(""); continue; }
    if (maxWidth <= 0) { out.push(para); continue; }
    var line = "";
    var tokens = para.match(/\s+|[\u2e80-\u9fff]|[^\s\u2e80-\u9fff]+/g) || [para];
    for (var ti = 0; ti < tokens.length; ti++) {
      var token = tokens[ti];
      if (/^\s+$/.test(token)) {
        if (line.length && collection.measureTextWidth(line + " ", font) > maxWidth) {
          out.push(line);
          line = "";
        } else if (line.length) {
          line += " ";
        }
        continue;
      }
      var test = line.length ? line + token : token;
      if (collection.measureTextWidth(test, font) <= maxWidth) {
        line = test;
      } else if (line.length) {
        out.push(line);
        line = token;
        if (collection.measureTextWidth(line, font) > maxWidth) {
          var broken = "";
          for (var ci = 0; ci < line.length; ci++) {
            if (broken.length && collection.measureTextWidth(broken + line.charAt(ci), font) > maxWidth) {
              out.push(broken);
              broken = line.charAt(ci);
            } else broken += line.charAt(ci);
          }
          line = broken;
        }
      } else {
        var brokenOnly = "";
        for (var cj = 0; cj < token.length; cj++) {
          if (brokenOnly.length && collection.measureTextWidth(brokenOnly + token.charAt(cj), font) > maxWidth) {
            out.push(brokenOnly);
            brokenOnly = token.charAt(cj);
          } else brokenOnly += token.charAt(cj);
        }
        line = brokenOnly;
      }
    }
    out.push(line);
  }
  return out;
};

collection.fitText = function (text, font, maxWidth) {
  text = collection.clean(text);
  if (collection.measureTextWidth(text, font) <= maxWidth) return text;
  var ell = "\u2026";
  while (text.length > 1 && collection.measureTextWidth(text + ell, font) > maxWidth) text = text.slice(0, -1);
  return text + ell;
};

collection.drawLines = function (specs, text, x, y, font, color, maxWidth, lineHeight, opts) {
  opts = opts || {};
  var maxLines = opts.maxLines || 1000;
  var lines = opts.wrap === false ? collection.clean(text).split("\n") : collection.wrapLines(text, font, maxWidth);
  lines = lines.slice(0, maxLines);
  for (var i = 0; i < lines.length; i++) {
    var line = opts.wrap === false && opts.ellipsis !== false ? collection.fitText(lines[i], font, maxWidth) : lines[i];
    var xx = opts.anchor === "middle" ? x + maxWidth / 2 : (opts.anchor === "end" ? x + maxWidth : x);
    specs.push(collection.textSpec(line, xx, y + i * lineHeight + lineHeight / 2, font, color, { anchor: opts.anchor || "start" }));
  }
  return lines.length;
};

collection.glyph = function (name, x, y, size, color) {
  var xml = collection.getVectorXML(name) || collection.getVectorXML("ElementPlus");
  if (!xml) return collection.group([]);
  var fill = collection.rgba(color);
  var scale = size / 1024;
  var children = [];
  var re = /<path\b([^>]*)\/>/g, m;
  while ((m = re.exec(xml)) !== null) {
    var attrs = m[1];
    var d = (attrs.match(/\bd="([^"]+)"/) || [])[1];
    if (!d) continue;
    var extra = "fill: " + fill + ";";
    var fr = (attrs.match(/fill-rule="([^"]+)"/) || [])[1];
    var cr = (attrs.match(/clip-rule="([^"]+)"/) || [])[1];
    if (fr) extra += " fill-rule: " + fr + ";";
    if (cr) extra += " clip-rule: " + cr + ";";
    var transform = (attrs.match(/transform="([^"]+)"/) || [])[1];
    children.push(collection.node("path", { d: d, style: extra, transform: transform || null }));
  }
  return collection.group(children, { transform: "translate(" + x + " " + y + ") scale(" + scale + ")" });
};

collection.iconSpec = function (prop, x, y, size, color) {
  var xml = collection.getIconXML(prop);
  if (!xml) return collection.group([]);
  var fill = collection.rgba(color);
  var scale = size / 1024;
  var children = [];
  var re = /<path\b([^>]*)\/>/g, m;
  while ((m = re.exec(xml)) !== null) {
    var attrs = m[1];
    var d = (attrs.match(/\bd="([^"]+)"/) || [])[1];
    if (!d) continue;
    children.push(collection.node("path", { d: d, style: "fill: " + fill + ";" }));
  }
  return collection.group(children, { transform: "translate(" + x + " " + y + ") scale(" + scale + ")" });
};

collection.rotated = function (spec, degrees, cx, cy) {
  return collection.group([spec], { transform: "rotate(" + degrees + " " + cx + " " + cy + ")" });
};

collection.boxShadowSpecs = function (css, x, y, w, h, r) {
  var text = String(css || "").replace(/^\s*box-shadow\s*:\s*/i, "").replace(/;\s*$/, "").trim();
  if (!text || text === "none") return [];
  var layers = text.split(/,(?![^(]*\))/);
  var specs = [];
  for (var i = layers.length - 1; i >= 0; i--) {
    var layer = layers[i].trim();
    var cm = layer.match(/(rgba?\([^)]*\)|#[0-9a-fA-F]{3,8})/);
    var nums = layer.replace(cm ? cm[0] : "", "").trim().split(/\s+/).map(function (v) { return parseFloat(v) || 0; });
    var dx = nums[0] || 0, dy = nums[1] || 0, blur = nums[2] || 0, spread = nums[3] || 0;
    var sw = w + 2 * spread, sh = h + 2 * spread;
    if (sw <= 0 || sh <= 0) continue;
    var color = cm ? cm[0] : "rgba(0,0,0,0.12)";
    // Element Plus emits 8-digit hex. Pencil's SVG renderer understands rgba() more reliably.
    if (color.charAt(0) === "#" && color.length === 9) {
      var p = collection.parseHex(color);
      color = "rgba(" + Math.round(p.r) + "," + Math.round(p.g) + "," + Math.round(p.b) + "," + p.a.toFixed(4) + ")";
    }
    specs.push(collection.node("rect", {
      x: x + dx - spread, y: y + dy - spread, width: sw, height: sh,
      rx: Math.max(0, r + spread), ry: Math.max(0, r + spread),
      style: "fill: " + color + ";" + (blur > 0 ? " filter: blur(" + blur / 2 + "px);" : "")
    }));
  }
  return specs;
};

collection.buttonMetrics = function (size) {
  var s = String(size || "default");
  if (s === "large") return { height: 40, padX: 20, padY: 13, fontSize: 14, gap: 8, icon: 14, radius: collection.radius(0) };
  if (s === "small") return { height: 24, padX: 12, padY: 6, fontSize: 12, gap: 4, icon: 12, radius: collection.radius(1) };
  return { height: 32, padX: 16, padY: 9, fontSize: 14, gap: 6, icon: 14, radius: collection.radius(0) };
};

collection.inputMetrics = function (size) {
  var s = String(size || "default");
  if (s === "large") return { height: 40, padX: 16, fontSize: 14, radius: collection.radius(0) };
  if (s === "small") return { height: 24, padX: 8, fontSize: 12, radius: collection.radius(0) };
  return { height: 32, padX: 12, fontSize: 14, radius: collection.radius(0) };
};

collection.selectMetrics = function (size) {
  var s = String(size || "default");
  if (s === "large") return { height: 40, padX: 16, padY: 8, fontSize: 14, gap: 6, tagHeight: 24, lineHeight: 24, radius: collection.radius(0) };
  if (s === "small") return { height: 24, padX: 8, padY: 2, fontSize: 12, gap: 4, tagHeight: 20, lineHeight: 20, radius: collection.radius(0) };
  return { height: 32, padX: 12, padY: 4, fontSize: 14, gap: 6, tagHeight: 24, lineHeight: 24, radius: collection.radius(0) };
};

collection.buttonPalette = function (type, appearance, disabled) {
  type = String(type || "default");
  appearance = String(appearance || "solid");
  var typed = type !== "default";
  var base = typed ? collection.tc("color-" + type) : null;
  var light3 = typed ? collection.tc("color-" + type + "-light-3") : null;
  var light5 = typed ? collection.tc("color-" + type + "-light-5") : null;
  var light7 = typed ? collection.tc("color-" + type + "-light-7") : null;
  var light8 = typed ? collection.tc("color-" + type + "-light-8") : null;
  var light9 = typed ? collection.tc("color-" + type + "-light-9") : null;
  var white = collection.tc("color-white");
  if (!typed) {
    if (disabled) {
      if (appearance === "text" || appearance === "link") return { fill: collection.tc("transparent"), stroke: collection.tc("transparent"), text: collection.tc("text-color-placeholder") };
      return { fill: collection.tc("fill-color-blank"), stroke: collection.tc("border-color-light"), text: collection.tc("text-color-placeholder") };
    }
    if (appearance === "text" || appearance === "link") return { fill: collection.tc("transparent"), stroke: collection.tc("transparent"), text: collection.tc("text-color-regular") };
    return { fill: collection.tc("fill-color-blank"), stroke: collection.tc("border-color"), text: collection.tc("text-color-regular") };
  }
  if (appearance === "plain") {
    if (disabled) return { fill: light9, stroke: light8, text: light5 };
    return { fill: light9, stroke: light5, text: base };
  }
  if (appearance === "dashed") {
    if (disabled) return { fill: light9, stroke: light8, text: light5, dashed: true };
    return { fill: light9, stroke: light5, text: base, dashed: true };
  }
  if (appearance === "text" || appearance === "link") {
    if (disabled) return { fill: collection.tc("transparent"), stroke: collection.tc("transparent"), text: light5 };
    return { fill: collection.tc("transparent"), stroke: collection.tc("transparent"), text: base };
  }
  if (disabled) return { fill: light5, stroke: light5, text: white };
  return { fill: base, stroke: base, text: white, hover: light3, active: collection.tc("color-" + type + "-dark-2") };
};

collection.buttonSpecs = function (o) {
  var s = collection.buttonMetrics(o.size);
  var box = o.box;
  var appearance = String(o.appearance || "solid");
  var type = String(o.type || "default");
  var palette = collection.buttonPalette(type, appearance, !!o.disabled);
  var radius = appearance === "round" ? 20 : s.radius;
  var height = box.h || s.height;
  if (o.round) radius = 20;
  if (o.circle) radius = Math.min(box.w, height) / 2;
  var fill = palette.fill, stroke = palette.stroke, textColor = palette.text;
  var dash = (palette.dashed || o.dashed) ? "3 2" : null;
  if (appearance === "text" || appearance === "link") {
    fill = collection.tc("transparent"); stroke = collection.tc("transparent");
  }
  var specs = [];
  if (o.focused && !o.disabled) {
    var outColor = type === "default" ? collection.tc("color-primary-light-5") : collection.tc("color-" + type + "-light-5");
    specs.push(collection.rect(-3, -3, box.w + 6, height + 6, radius + 3, null, outColor, 2));
  }
  if (!o.disabled && (appearance === "solid" || !appearance) && palette.hover && o.state === "hover") {
    fill = palette.hover; stroke = palette.hover;
  }
  if (!o.disabled && palette.active && o.state === "active") {
    fill = palette.active; stroke = palette.active;
  }
  collection.box(specs, 0, 0, box.w, height, radius, fill, stroke, stroke && collection.rgba(stroke) !== "#00000000" ? 1 : 0, dash);
  if (o.loading) specs.push(collection.rect(0, 0, box.w, height, radius, collection.tc("mask-color-extra-light", 100), null, 0));
  var text = collection.clean(o.label || "");
  var font = o.textFont || collection.font(s.fontSize, 500);
  var iconSize = o.iconSize ? o.iconSize.value !== undefined ? o.iconSize.value : o.iconSize : s.icon;
  var gap = o.gap && o.gap.value !== undefined ? o.gap.value : s.gap;
  var padX = o.paddingX && o.paddingX.value !== undefined ? o.paddingX.value : s.padX;
  if (appearance === "link") padX = 2;
  if (appearance === "text") padX = 0;
  var textW = text.length ? collection.measureTextWidth(text, font) : 0;
  var leadPresent = !!o.loading || collection.hasImage(o.leadingIcon);
  var trailPresent = collection.hasImage(o.trailingIcon);
  var parts = (textW > 0 ? 1 : 0) + (leadPresent ? 1 : 0) + (trailPresent ? 1 : 0);
  var contentW = textW + (leadPresent ? iconSize : 0) + (trailPresent ? iconSize : 0) + gap * Math.max(0, parts - 1);
  var x = padX + Math.max(0, (box.w - 2 * padX - contentW) / 2);
  var cy = height / 2;
  if (leadPresent) {
    if (o.loading) specs.push(collection.glyph("Loading", x, (height - iconSize) / 2, iconSize, textColor));
    else specs.push(collection.iconSpec(o.leadingIcon, x, (height - iconSize) / 2, iconSize, textColor));
    x += iconSize + gap;
  }
  if (textW > 0) {
    specs.push(collection.textSpec(text, x, cy, font, textColor));
    x += textW + gap;
  }
  if (trailPresent) specs.push(collection.iconSpec(o.trailingIcon, x, (height - iconSize) / 2, iconSize, textColor));
  return specs;
};

collection.renderButton = function (o) {
  return collection.finish(collection.group(collection.buttonSpecs(o)));
};

collection.visibleClear = function (o) {
  return !!o.clearable && !!o.value && (o.state === "hover" || o.state === "focus" || !!o.forceClear);
};

collection.inputSpecs = function (o) {
  var m = collection.inputMetrics(o.size);
  var box = o.box;
  var mode = String(o.mode || "text");
  var state = String(o.state || "normal");
  var disabled = state === "disabled";
  var fill = collection.tc(disabled ? "disabled-bg-color" : "fill-color-blank");
  var stroke = collection.tc(state === "focus" ? "color-primary" : (state === "error" ? "color-danger" : (state === "hover" ? "border-color-hover" : (disabled ? "disabled-border-color" : "border-color"))));
  var textColor = collection.tc(disabled ? "disabled-text-color" : "text-color-regular");
  var placeholderColor = collection.tc(disabled ? "text-color-placeholder" : "text-color-placeholder");
  var iconColor = collection.tc("text-color-placeholder");
  var font = o.textFont || collection.font(m.fontSize, 400);
  var specs = [];
  collection.box(specs, 0, 0, box.w, box.h, m.radius, fill, stroke, 1);
  var value = collection.clean(o.value || "");
  var placeholder = collection.clean(o.placeholder || "");
  var hasValue = value.length > 0;
  if (mode === "textarea") {
    var tx = m.padX;
    var top = 6;
    var lineH = Math.round(m.fontSize * 1.5);
    var maxW = Math.max(20, box.w - 2 * m.padX);
    if (o.showWordLimit) maxW -= 42;
    var lines = collection.wrapLines(hasValue ? value : placeholder, font, maxW);
    var maxLines = Math.max(1, Math.floor((box.h - 12) / lineH));
    for (var li = 0; li < Math.min(lines.length, maxLines); li++) {
      specs.push(collection.textSpec(lines[li], tx, top + lineH * li + lineH / 2, font, hasValue ? textColor : placeholderColor));
    }
    if (o.showWordLimit) {
      var lim = parseInt(o.maxLength && o.maxLength.value !== undefined ? o.maxLength.value : o.maxLength, 10) || 200;
      var countColor = value.length > lim ? collection.tc("color-danger") : collection.tc("color-info");
      specs.push(collection.textSpec(value.length + " / " + lim, box.w - 10, box.h - 11, collection.font(12, 400), countColor, { anchor: "end" }));
    }
    return specs;
  }
  if (mode === "number") {
    var ctrlW = Math.max(24, m.height);
    specs.push(collection.rect(1, 1, ctrlW - 1, box.h - 2, 0, collection.tc("fill-color-light"), null, 0));
    specs.push(collection.rect(box.w - ctrlW, 1, ctrlW - 1, box.h - 2, 0, collection.tc("fill-color-light"), null, 0));
    collection.box(specs, 1, 1, ctrlW - 1, box.h - 2, m.radius, collection.tc("fill-color-light"), stroke, 1);
    collection.box(specs, box.w - ctrlW, 1, ctrlW - 1, box.h - 2, m.radius, collection.tc("fill-color-light"), stroke, 1);
    var arrowColor = disabled ? collection.tc("disabled-text-color") : collection.tc("text-color-regular");
    specs.push(collection.glyph("Minus", 1 + (ctrlW - 12) / 2, (box.h - 12) / 2, 12, arrowColor));
    specs.push(collection.glyph("Plus", box.w - ctrlW + (ctrlW - 12) / 2, (box.h - 12) / 2, 12, arrowColor));
    var numText = collection.fitText(hasValue ? value : placeholder, font, Math.max(10, box.w - 2 * ctrlW - 10));
    specs.push(collection.textSpec(numText, box.w / 2, box.h / 2, font, hasValue ? textColor : placeholderColor, { anchor: "middle" }));
    return specs;
  }
  var x = m.padX;
  var cy = box.h / 2;
  var iconSize = 14;
  if (collection.hasImage(o.prefixIcon)) {
    specs.push(collection.iconSpec(o.prefixIcon, x, (box.h - iconSize) / 2, iconSize, iconColor));
    x += iconSize + 8;
  }
  var suffixCount = 0;
  if (collection.hasImage(o.suffixIcon)) suffixCount++;
  if (o.showPassword) suffixCount++;
  if (collection.visibleClear(o)) suffixCount++;
  if (o.showWordLimit) suffixCount++;
  var rightReserve = suffixCount * (iconSize + 6) + m.padX;
  var shown = hasValue ? value : placeholder;
  var textFit = collection.fitText(shown, font, Math.max(8, box.w - x - rightReserve));
  specs.push(collection.textSpec(textFit, x, cy, font, hasValue ? textColor : placeholderColor));
  var rx = box.w - m.padX - iconSize;
  if (o.showWordLimit) {
    var lim2 = parseInt(o.maxLength && o.maxLength.value !== undefined ? o.maxLength.value : o.maxLength, 10) || 200;
    var cnt = value.length + "/" + lim2;
    var cw = collection.measureTextWidth(cnt, collection.font(12, 400));
    specs.push(collection.textSpec(cnt, box.w - m.padX, cy, collection.font(12, 400), value.length > lim2 ? collection.tc("color-danger") : collection.tc("color-info"), { anchor: "end" }));
    rx -= cw + 6;
  }
  if (collection.visibleClear(o)) {
    specs.push(collection.glyph("CircleCloseFilled", rx, (box.h - iconSize) / 2, iconSize, iconColor));
    rx -= iconSize + 6;
  }
  if (o.showPassword) {
    specs.push(collection.glyph(o.passwordVisible ? "View" : "Hide", rx, (box.h - iconSize) / 2, iconSize, iconColor));
    rx -= iconSize + 6;
  }
  if (collection.hasImage(o.suffixIcon)) {
    specs.push(collection.iconSpec(o.suffixIcon, rx, (box.h - iconSize) / 2, iconSize, iconColor));
  }
  return specs;
};

collection.renderInput = function (o) {
  return collection.finish(collection.group(collection.inputSpecs(o)));
};

collection.renderTag = function (o) {
  var size = String(o.size || "default");
  var h = size === "large" ? 32 : (size === "small" ? 20 : 24);
  var pad = size === "large" ? 12 : (size === "small" ? 8 : 10);
  var iconSize = size === "large" ? 16 : (size === "small" ? 12 : 14);
  var gap = size === "large" ? 8 : (size === "small" ? 4 : 6);
  var r = o.round ? 9999 : collection.radius(0);
  var type = String(o.type || "primary");
  var effect = String(o.effect || "light");
  var bg, border, text;
  if (effect === "dark") {
    bg = collection.tc("color-" + type); border = bg; text = collection.tc("color-white");
  } else if (effect === "plain") {
    bg = collection.tc("fill-color-blank"); border = collection.tc("color-" + type + "-light-5"); text = collection.tc("color-" + type);
  } else {
    bg = collection.tc("color-" + type + "-light-9"); border = collection.tc("color-" + type + "-light-8"); text = collection.tc("color-" + type);
  }
  var font = collection.font(12, 500);
  var label = collection.clean(o.label || "");
  var textW = collection.measureTextWidth(label, font);
  var hasLead = collection.hasImage(o.leadingIcon);
  var specs = [];
  if (o.box) {
    collection.box(specs, 0, 0, o.box.w, o.box.h || h, r, bg, border, 1);
  }
  var bw = o.box ? o.box.w : Math.max(h, pad + (hasLead ? iconSize + 5 : 0) + textW + (o.closable ? gap + 12 : 0) + pad - 1);
  var contentW = (hasLead ? iconSize + 5 : 0) + textW + (o.closable ? gap + 12 : 0);
  var x = Math.max(0, (bw - contentW) / 2);
  if (hasLead) {
    specs.push(collection.iconSpec(o.leadingIcon, x, (h - iconSize) / 2, iconSize, text));
    x += iconSize + 5;
  }
  if (label.length) specs.push(collection.textSpec(label, x, h / 2, font, text));
  if (o.closable) {
    x += textW + gap;
    specs.push(collection.glyph("Close", x + 1, (h - 10) / 2, 10, text));
  }
  return collection.finish(collection.group(specs));
};

collection.selectSpecs = function (o) {
  var m = collection.selectMetrics(o.size);
  var box = o.box;
  var state = String(o.state || "normal");
  var disabled = state === "disabled";
  var open = !!o.open;
  var stroke = collection.tc(state === "disabled" ? "disabled-border-color" : ((state === "focus" || open) ? "color-primary" : (state === "error" ? "color-danger" : (state === "hover" ? "border-color-hover" : "border-color"))));
  var bg = collection.tc(disabled ? "fill-color-light" : "fill-color-blank");
  var textColor = collection.tc(disabled ? "text-color-placeholder" : "text-color-regular");
  var placeholderColor = collection.tc("text-color-placeholder");
  var iconColor = collection.tc("text-color-placeholder");
  var font = collection.font(m.fontSize, 400);
  var specs = [];
  collection.box(specs, 0, 0, box.w, box.h, m.radius, bg, stroke, 1);
  var caretX = box.w - m.padX - 14;
  var value = collection.clean(o.value || "");
  var multiple = !!o.multiple || String(o.mode || "") === "multiple";
  if (multiple) {
    var values = value.split(/[;,，]/).map(function (v) { return v.trim(); }).filter(Boolean);
    var tx = Math.max(4, m.padX - 8);
    var tagY = (box.h - m.tagHeight) / 2;
    var tagRight = caretX - (o.clearable ? 20 : 4);
    var shownCount = 0;
    for (var i = 0; i < values.length; i++) {
      var label = values[i];
      var tw = collection.measureTextWidth(label, collection.font(12, 400)) + 12 + 14;
      if (tx + tw > tagRight - 26) break;
      var tagBg = collection.tc("fill-color-light");
      var tagStroke = o.plainTags ? collection.tc("border-color-light") : collection.tc("transparent");
      collection.box(specs, tx, tagY, tw, m.tagHeight, 4, tagBg, tagStroke, 1);
      specs.push(collection.textSpec(collection.fitText(label, collection.font(12, 400), Math.max(4, tw - 26)), tx + 6, box.h / 2, collection.font(12, 400), collection.tc("text-color-regular")));
      specs.push(collection.glyph("Close", tx + tw - 17, box.h / 2 - 5, 10, collection.tc("text-color-regular")));
      tx += tw + m.gap;
      shownCount++;
    }
    if (shownCount < values.length) {
      var more = "+" + (values.length - shownCount);
      specs.push(collection.textSpec(more, tx + 2, box.h / 2, font, collection.tc("text-color-regular")));
    }
    if (!values.length) specs.push(collection.textSpec(collection.clean(o.placeholder || ""), m.padX, box.h / 2, font, placeholderColor));
  } else {
    var display = value || collection.clean(o.placeholder || "");
    var rightW = 30 + (o.clearable && value ? 20 : 0);
    specs.push(collection.textSpec(collection.fitText(display, font, box.w - m.padX - rightW), m.padX, box.h / 2, font, value ? textColor : placeholderColor));
  }
  var rx = caretX;
  if (o.clearable && value && (state === "hover" || state === "focus" || open || o.forceClear)) {
    specs.push(collection.glyph("CircleCloseFilled", rx, (box.h - 14) / 2, 14, iconColor));
    rx -= 20;
  }
  var caret = collection.glyph("ArrowDown", caretX, (box.h - 14) / 2, 14, iconColor);
  specs.push(open ? collection.rotated(caret, 180, caretX + 7, box.h / 2) : caret);
  if (open) {
    var options = collection.clean(o.options || "Option 1\nOption 2\nOption 3").split("\n");
    var dropY = box.h + 6;
    var rowH = 34, padY = 6;
    var dropH = padY * 2 + options.length * rowH;
    var shadow = collection.tc("box-shadow-light");
    var shadows = collection.boxShadowSpecs("0 0 12px rgba(0,0,0,0.12)", 0, dropY, box.w, dropH, 4);
    for (var si = 0; si < shadows.length; si++) specs.push(shadows[si]);
    collection.box(specs, 0, dropY, box.w, dropH, 4, collection.tc("bg-color-overlay"), collection.tc("border-color-light"), 1);
    var selectedSeen = false;
    for (var oi = 0; oi < options.length; oi++) {
      var raw = options[oi];
      if (!raw.trim()) continue;
      var isHover = /^\s*>/.test(raw);
      var isDisabled = /^\s*~/.test(raw);
      var isSelected = /^\s*\*/.test(raw);
      var clean = raw.replace(/^\s*[*~>]\s?/, "").trim();
      if (!isSelected && !selectedSeen && value && clean === value) { isSelected = true; }
      if (!selectedSeen && isSelected) selectedSeen = true;
      var ry = dropY + padY + oi * rowH;
      if (isHover || isSelected) specs.push(collection.rect(1, ry + 1, box.w - 2, rowH, 0, collection.tc(isSelected ? "fill-color-light" : "fill-color-light"), null, 0));
      var oc = isDisabled ? collection.tc("text-color-placeholder") : (isSelected ? collection.tc("color-primary") : collection.tc("text-color-regular"));
      specs.push(collection.textSpec(collection.fitText(clean, font, box.w - 54), 20, ry + rowH / 2, isSelected ? collection.font(m.fontSize, 600) : font, oc));
      if (isSelected) specs.push(collection.glyph("Check", box.w - 32, ry + rowH / 2 - 6, 12, collection.tc("color-primary")));
    }
  }
  return specs;
};

collection.renderSelect = function (o) {
  return collection.finish(collection.group(collection.selectSpecs(o)));
};

collection.renderIcon = function (o) {
  var box = o.box;
  var xml = collection.getIconXML(o.icon);
  var spec = xml ? collection.iconSpec(o.icon, 0, 0, Math.min(box.w, box.h), o.iconColor) : collection.glyph("ElementPlus", 0, 0, Math.min(box.w, box.h), o.iconColor);
  return collection.finish(collection.group([spec]));
};

collection.renderText = function (o) {
  var box = o.box;
  var font = o.textFont || collection.font(14, 400);
  var color = o.textColor || collection.tc("text-color-regular");
  var specs = [];
  if (o.fillColor && collection.rgba(o.fillColor) !== "#00000000") specs.push(collection.rect(0, 0, box.w, box.h, collection.radius(0), o.fillColor, null, 0));
  if (o.strokeColor && collection.rgba(o.strokeColor) !== "#00000000") specs.push(collection.rect(0.5, 0.5, Math.max(0, box.w - 1), Math.max(0, box.h - 1), collection.radius(0), null, o.strokeColor, 1));
  var align = String(o.align || "left");
  var layout = collection.wrapLines(o.text || "", font, box.w);
  var lineH = Math.round(font.getPixelHeight() * 1.6);
  var totalH = layout.length * lineH;
  var y0 = Math.max(0, (box.h - totalH) / 2);
  for (var i = 0; i < layout.length; i++) {
    var anchor = align === "center" ? "middle" : (align === "right" ? "end" : "start");
    var x = align === "center" ? box.w / 2 : (align === "right" ? box.w : 0);
    specs.push(collection.textSpec(layout[i], x, y0 + i * lineH + lineH / 2, font, color, { anchor: anchor }));
  }
  return collection.finish(collection.group(specs));
};

collection.renderDivider = function (o) {
  var box = o.box;
  var color = o.lineColor || collection.tc("border-color");
  var dash = o.lineStyle === "dashed" ? "4 3" : (o.lineStyle === "dotted" ? "1 3" : null);
  var specs = [];
  if (o.orientation === "vertical") {
    specs.push(collection.line(box.w / 2, 0, box.w / 2, box.h, color, 1, dash));
    return collection.finish(collection.group(specs));
  }
  var text = collection.clean(o.title || "").trim();
  var font = o.textFont || collection.font(14, 500);
  if (!text) {
    specs.push(collection.line(0, box.h / 2, box.w, box.h / 2, color, 1, dash));
  } else {
    var tw = collection.measureTextWidth(text, font);
    var span = tw + 40;
    var pos = String(o.contentPosition || "center");
    var start = pos === "left" ? 20 : (pos === "right" ? box.w - 20 - span : (box.w - span) / 2);
    start = Math.max(0, Math.min(box.w - span, start));
    specs.push(collection.rect(start, 0, span, box.h, 0, collection.tc("bg-color"), null, 0));
    specs.push(collection.line(0, box.h / 2, Math.max(0, start), box.h / 2, color, 1, dash));
    specs.push(collection.line(Math.min(box.w, start + span), box.h / 2, box.w, box.h / 2, color, 1, dash));
    specs.push(collection.textSpec(text, start + 20, box.h / 2, font, o.textColor || collection.tc("text-color-primary")));
  }
  return collection.finish(collection.group(specs));
};

collection.renderSurface = function (o) {
  var box = o.box;
  var r = o.radius && o.radius.value !== undefined ? o.radius.value : (o.radius || collection.radius(0));
  var specs = collection.boxShadowSpecs(o.shadow, 0, 0, box.w, box.h, r);
  collection.box(specs, 0, 0, box.w, box.h, r, o.fillColor, o.strokeColor, o.strokeWidth === undefined ? 1 : o.strokeWidth);
  return collection.finish(collection.group(specs));
};

collection.alertIconName = function (type) {
  if (type === "success") return "SuccessFilled";
  if (type === "warning") return "WarningFilled";
  if (type === "error" || type === "danger") return "CircleCloseFilled";
  return "InfoFilled";
};

collection.renderAlert = function (o) {
  var box = o.box;
  var type = String(o.type || "info") === "danger" ? "error" : String(o.type || "info");
  var effect = String(o.effect || "light");
  var dark = effect === "dark";
  var base = collection.tc("color-" + type);
  var bg = dark ? base : collection.tc("color-" + type + "-light-9");
  var fg = dark ? collection.tc("color-white") : base;
  var desc = collection.clean(o.description || "").trim();
  var hasDesc = desc.length > 0;
  var title = collection.clean(o.title || "");
  var titleFont = collection.font(hasDesc ? 16 : 14, 400);
  var descFont = collection.font(14, 400);
  var pad = 8;
  var contentX = 16;
  var iconSize = hasDesc ? 28 : 16;
  var iconGap = hasDesc ? 12 : 8;
  var showIcon = o.showIcon !== false;
  if (showIcon) contentX += iconSize + iconGap;
  var rightReserve = o.closable ? 32 : 16;
  var maxW = Math.max(20, box.w - contentX - rightReserve);
  var titleLines = title.length ? collection.wrapLines(title, titleFont, maxW) : [];
  var descLines = hasDesc ? collection.wrapLines(desc, descFont, maxW) : [];
  var titleH = titleLines.length * 24;
  var descH = hasDesc ? 4 + descLines.length * 22 : 0;
  var contentH = titleH + descH;
  var top = Math.max(pad, (box.h - contentH) / 2);
  var specs = [];
  collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), bg, null, 0);
  if (showIcon) {
    var iy = top + Math.max(0, (contentH - iconSize) / 2);
    specs.push(collection.glyph(collection.alertIconName(type), 16, iy, iconSize, fg));
  }
  for (var i = 0; i < titleLines.length; i++) {
    specs.push(collection.textSpec(titleLines[i], contentX, top + 12 + i * 24, titleFont, fg, { anchor: o.center ? "middle" : "start" }));
  }
  if (hasDesc) {
    for (var j = 0; j < descLines.length; j++) {
      specs.push(collection.textSpec(descLines[j], contentX, top + titleH + 4 + 11 + j * 22, descFont, fg, { anchor: o.center ? "middle" : "start" }));
    }
  }
  if (o.closable) {
    specs.push(collection.glyph("Close", box.w - 32, 12, 16, dark ? collection.tc("color-white") : collection.tc("text-color-placeholder")));
  }
  return collection.finish(collection.group(specs));
};

collection.renderCard = function (o) {
  var box = o.box;
  var showHeader = o.showHeader !== false;
  var showFooter = !!o.showFooter;
  var headH = showHeader ? 58 : 0;
  var footH = showFooter ? 58 : 0;
  var shadowKind = String(o.shadow || "never");
  var specs = [];
  if (shadowKind === "always" || shadowKind === "hover") {
    var sh = collection.boxShadowSpecs("0 0 12px rgba(0,0,0,0.12)", 0, 0, box.w, box.h, collection.radius(0));
    for (var si = 0; si < sh.length; si++) specs.push(sh[si]);
  }
  collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), o.fillColor || collection.tc("fill-color-blank"), collection.tc("border-color-light"), 1);
  if (showHeader) {
    var hf = o.headerFont || collection.font(14, 600);
    var title = collection.clean(o.header || "");
    specs.push(collection.textSpec(collection.fitText(title, hf, box.w - (o.extra ? 110 : 40)), 20, headH / 2, hf, collection.tc("text-color-primary")));
    if (collection.clean(o.extra || "").trim().length) {
      specs.push(collection.textSpec(collection.clean(o.extra), box.w - 20, headH / 2, collection.font(14, 400), collection.tc("text-color-regular"), { anchor: "end" }));
    }
    specs.push(collection.line(1, headH - 0.5, box.w - 1, headH - 0.5, collection.tc("border-color-light"), 1));
  }
  if (showFooter) {
    var fy = box.h - footH;
    specs.push(collection.line(1, fy + 0.5, box.w - 1, fy + 0.5, collection.tc("border-color-light"), 1));
    var footer = collection.clean(o.footer || "");
    if (footer.length) specs.push(collection.textSpec(collection.fitText(footer, collection.font(14, 400), box.w - 40), 20, fy + footH / 2, collection.font(14, 400), collection.tc("text-color-regular")));
  }
  var bodyFont = o.bodyFont || collection.font(14, 400);
  var padX = 20;
  var padY = 20;
  var bodyTop = headH + padY;
  var bodyBottom = box.h - footH - padY;
  var maxLines = Math.max(0, Math.floor((bodyBottom - bodyTop) / 22));
  var bodyLines = collection.wrapLines(o.body || "", bodyFont, Math.max(20, box.w - 2 * padX)).slice(0, maxLines);
  for (var bi = 0; bi < bodyLines.length; bi++) {
    specs.push(collection.textSpec(bodyLines[bi], padX, bodyTop + bi * 22 + 11, bodyFont, collection.tc("text-color-regular")));
  }
  return collection.finish(collection.group(specs));
};

collection.parseTabs = function (text) {
  var raw = collection.clean(text || "").replace(/\n/g, "|").split("|");
  return raw.map(function (v) { return v.trim(); }).filter(function (v) { return v.length > 0; });
};

collection.tabWidths = function (tabs, font, type, boxW, stretch, closable) {
  var widths = [], i;
  if (stretch || type === "card" || type === "border-card") {
    var raw = tabs.map(function (t) { return collection.measureTextWidth(t, font) + 40 + (closable ? 19 : 0); });
    if (stretch || type === "border-card") {
      var total = raw.reduce(function (a, b) { return a + b; }, 0);
      if (stretch) {
        widths = tabs.map(function () { return boxW / tabs.length; });
      } else {
        widths = raw;
      }
    } else {
      widths = raw;
    }
    return widths;
  }
  for (i = 0; i < tabs.length; i++) {
    var tw = collection.measureTextWidth(tabs[i], font);
    var padL = i === 0 ? 0 : 20;
    var padR = i === tabs.length - 1 ? 0 : 20;
    widths.push(tw + padL + padR + (closable ? 19 : 0));
  }
  return widths;
};

collection.renderTabs = function (o) {
  var box = o.box;
  var tabs = collection.parseTabs(o.tabs || "Overview|Activity|Settings");
  if (!tabs.length) tabs = ["Tab"];
  var type = String(o.type || "line");
  var active = Math.max(1, Math.min(tabs.length, parseInt(o.active && o.active.value !== undefined ? o.active.value : o.active, 10) || 1));
  var disabledSet = {};
  String(o.disabledTabs || "").split(/[;,]/).forEach(function (v) { var n = parseInt(v, 10); if (n) disabledSet[n] = true; });
  var font = collection.font(14, 500);
  var close = !!o.closable;
  var widths = collection.tabWidths(tabs, font, type, box.w, !!o.stretch, close);
  var specs = [], i;
  var headerFill = type === "border-card" ? collection.tc("fill-color-light") : collection.tc("bg-color-overlay");
  if (type === "border-card") {
    collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), collection.tc("bg-color-overlay"), collection.tc("border-color"), 1);
    specs.push(collection.rect(1, 1, box.w - 2, 39, 0, headerFill, null, 0));
    specs.push(collection.line(1, 39.5, box.w - 1, 39.5, collection.tc("border-color-light"), 1));
  } else if (type === "card") {
    specs.push(collection.line(0, 39.5, box.w, 39.5, collection.tc("border-color-light"), 1));
  } else {
    specs.push(collection.rect(0, 38, box.w, 2, 0, collection.tc("border-color-light"), null, 0));
  }
  var x = 0;
  for (i = 0; i < tabs.length; i++) {
    var tw = widths[i];
    var isActive = i + 1 === active;
    var disabled = !!disabledSet[i + 1];
    var color = disabled ? collection.tc("disabled-text-color") : (isActive ? collection.tc("color-primary") : (type === "border-card" ? collection.tc("text-color-secondary") : collection.tc("text-color-primary")));
    if (type === "card" && i > 0) specs.push(collection.line(x + 0.5, 1, x + 0.5, 39, collection.tc("border-color-light"), 1));
    if (type === "border-card" && i > 0) specs.push(collection.line(x + 0.5, 1, x + 0.5, 39, collection.tc("border-color-light"), 1));
    if (isActive && type === "card") {
      specs.push(collection.rect(x + 1, 1, Math.max(0, tw - 2), 39, 0, collection.tc("bg-color-overlay"), null, 0));
    }
    if (isActive && type === "border-card") {
      specs.push(collection.rect(x + (i === 0 ? 1 : 0), 1, Math.max(0, tw - (i === 0 ? 1 : 0)), 38.5, 0, collection.tc("bg-color-overlay"), null, 0));
      if (i > 0) specs.push(collection.line(x + 0.5, 1, x + 0.5, 39, collection.tc("border-color"), 1));
      specs.push(collection.line(x + tw - 0.5, 1, x + tw - 0.5, 39, collection.tc("border-color"), 1));
    }
    var textW = collection.measureTextWidth(tabs[i], font);
    var textX;
    if (o.stretch || type === "card" || type === "border-card") textX = x + tw / 2;
    else {
      var padL = i === 0 ? 0 : 20;
      textX = x + padL;
    }
    specs.push(collection.textSpec(tabs[i], textX, 20, font, color, { anchor: (o.stretch || type === "card" || type === "border-card") ? "middle" : "start" }));
    if (close) {
      var cx = (o.stretch || type === "card" || type === "border-card") ? textX + textW / 2 + 10 : textX + textW + 6;
      specs.push(collection.glyph("Close", cx, 14, 12, color));
    }
    if (isActive && type === "line") {
      var barX = x;
      var barW = tw;
      specs.push(collection.rect(barX, 38, barW, 2, 0, collection.tc("color-primary"), null, 0));
    }
    x += tw;
  }
  if (type === "card") {
    // border around the tab nav only: top, left and right, with the active tab covering the bottom edge
    specs.push(collection.line(0.5, 0, 0.5, 39, collection.tc("border-color-light"), 1));
    specs.push(collection.line(x - 0.5, 0, x - 0.5, 39, collection.tc("border-color-light"), 1));
    specs.push(collection.line(0, 0.5, x, 0.5, collection.tc("border-color-light"), 1));
  }
  var content = collection.clean(o.content || "");
  if (o.showContent !== false && content.length) {
    var pad = type === "border-card" ? 15 : 0;
    var y = type === "border-card" ? 40 + pad : (type === "card" ? 40 + 15 : 40 + 15);
    var cf = collection.font(14, 400);
    var lines = collection.wrapLines(content, cf, Math.max(20, box.w - 2 * pad));
    for (i = 0; i < lines.length; i++) {
      if (y + i * 22 + 22 > box.h - (type === "border-card" ? 1 : 0)) break;
      specs.push(collection.textSpec(lines[i], pad, y + i * 22 + 11, cf, collection.tc("text-color-regular")));
    }
  }
  return collection.finish(collection.group(specs));
};

collection.parseSteps = function (text) {
  var lines = collection.lines(text || "");
  if (lines.length === 1 && lines[0].indexOf("|") >= 0) {
    return lines[0].split("|").map(function (title) { return { title: title.trim(), desc: "" }; }).filter(function (it) { return it.title.length; });
  }
  return lines.map(function (line) {
    var parts = line.split("|");
    return { title: (parts[0] || "").trim(), desc: (parts[1] || "").trim() };
  }).filter(function (it) { return it.title.length; });
};

collection.renderSteps = function (o) {
  var box = o.box;
  var items = collection.parseSteps(o.items || "Account|Create profile\nVerify|Confirm identity\nFinish|All set");
  if (!items.length) items = [{ title: "Step", desc: "" }];
  var active = Math.max(1, Math.min(items.length, parseInt(o.active && o.active.value !== undefined ? o.active.value : o.active, 10) || 1));
  var finishStatus = String(o.finishStatus || "finish");
  var currentStatus = String(o.currentStatus || "process");
  var vertical = String(o.direction || "horizontal") === "vertical";
  var center = !!o.center && !vertical;
  var specs = [], i;
  function statusOf(index) {
    if (index + 1 < active) return finishStatus;
    if (index + 1 === active) return currentStatus;
    return "wait";
  }
  function colorOf(status) {
    if (status === "finish") return collection.tc("color-primary");
    if (status === "success") return collection.tc("color-success");
    if (status === "error") return collection.tc("color-danger");
    if (status === "process") return collection.tc("text-color-primary");
    return collection.tc("text-color-placeholder");
  }
  if (vertical) {
    var rowH = 68;
    for (i = 0; i < items.length; i++) {
      var st = statusOf(i), c = colorOf(st), y = i * rowH;
      if (i < items.length - 1) specs.push(collection.rect(10, y + 24, 2, rowH, 0, collection.tc("text-color-placeholder"), null, 0));
      specs.push(collection.circle(12, y + 12, 12, collection.tc("bg-color"), c, 2));
      if (st === "finish" || st === "success") specs.push(collection.glyph("Check", 6, y + 6, 12, c));
      else if (st === "error") specs.push(collection.glyph("Close", 6, y + 6, 12, c));
      else specs.push(collection.textSpec(String(i + 1), 12, y + 12, collection.font(14, st === "process" ? 700 : 500), c, { anchor: "middle" }));
      specs.push(collection.textSpec(items[i].title, 34, y + 12, collection.font(16, st === "process" ? 700 : 400), c));
      if (items[i].desc) specs.push(collection.textSpec(collection.fitText(items[i].desc, collection.font(12, 400), box.w - 34), 34, y + 36, collection.font(12, 400), c));
    }
  } else {
    var colW = box.w / items.length;
    var centers = [];
    for (i = 0; i < items.length; i++) centers.push(center ? i * colW + colW / 2 : i * colW + 12);
    for (i = 0; i < items.length - 1; i++) {
      specs.push(collection.rect(centers[i] + 12, 11, Math.max(0, centers[i + 1] - centers[i] - 24), 2, 0, collection.tc("text-color-placeholder"), null, 0));
    }
    for (i = 0; i < items.length; i++) {
      var st2 = statusOf(i), c2 = colorOf(st2), cx = centers[i];
      specs.push(collection.circle(cx, 12, 12, collection.tc("bg-color"), c2, 2));
      if (st2 === "finish" || st2 === "success") specs.push(collection.glyph("Check", cx - 6, 6, 12, c2));
      else if (st2 === "error") specs.push(collection.glyph("Close", cx - 6, 6, 12, c2));
      else specs.push(collection.textSpec(String(i + 1), cx, 12, collection.font(14, st2 === "process" ? 700 : 500), c2, { anchor: "middle" }));
      var titleX = center ? cx : i * colW;
      var titleAnchor = center ? "middle" : "start";
      specs.push(collection.textSpec(items[i].title, titleX, 43, collection.font(16, st2 === "process" ? 700 : 400), c2, { anchor: titleAnchor }));
      if (items[i].desc) {
        var maxDescW = center ? colW - 12 : Math.max(24, colW - 20);
        var descText = collection.fitText(items[i].desc, collection.font(12, 400), maxDescW);
        specs.push(collection.textSpec(descText, titleX, 67, collection.font(12, 400), c2, { anchor: titleAnchor }));
      }
    }
  }
  return collection.finish(collection.group(specs));
};

collection.pagerItems = function (current, total, pagerCount) {
  pagerCount = Math.max(5, Math.min(21, parseInt(pagerCount, 10) || 7));
  if (pagerCount % 2 === 0) pagerCount++;
  total = Math.max(1, Math.round(total));
  current = Math.max(1, Math.min(total, Math.round(current)));
  // Mirrors element-plus/packages/components/pagination/src/components/pager.vue
  var halfPagerCount = (pagerCount - 1) / 2;
  var showPrevMore = false;
  var showNextMore = false;
  if (total > pagerCount) {
    if (current > pagerCount - halfPagerCount) showPrevMore = true;
    if (current < total - halfPagerCount) showNextMore = true;
  }
  var pages = [], i, offset;
  if (showPrevMore && !showNextMore) {
    var startPage = total - (pagerCount - 2);
    for (i = startPage; i < total; i++) pages.push(i);
  } else if (!showPrevMore && showNextMore) {
    for (i = 2; i < pagerCount; i++) pages.push(i);
  } else if (showPrevMore && showNextMore) {
    offset = Math.floor(pagerCount / 2) - 1;
    for (i = current - offset; i <= current + offset; i++) pages.push(i);
  } else {
    for (i = 2; i < total; i++) pages.push(i);
  }
  var out = [1];
  if (showPrevMore) out.push("more-left");
  for (i = 0; i < pages.length; i++) out.push(pages[i]);
  if (showNextMore) out.push("more-right");
  if (total > 1) out.push(total);
  return out;
};

collection.paginationMetrics = function (size, background) {
  var s = String(size || "default");
  var h = s === "large" ? 40 : (s === "small" ? 24 : 32);
  var fs = s === "small" ? 12 : 14;
  return {
    height: h, button: h, font: fs,
    radius: 2,
    bg: background ? collection.tc("fill-color") : collection.tc("transparent"),
    bgDisabled: background ? collection.tc("disabled-bg-color") : collection.tc("transparent")
  };
};

collection.renderPagination = function (o) {
  var total = Math.max(0, parseInt(o.total && o.total.value !== undefined ? o.total.value : o.total, 10) || 0);
  var pageSize = Math.max(1, parseInt(o.pageSize && o.pageSize.value !== undefined ? o.pageSize.value : o.pageSize, 10) || 10);
  var pages = Math.max(1, Math.ceil(total / pageSize));
  if (o.hideOnSinglePage && pages <= 1) return collection.finish(collection.group([]));
  var current = Math.max(1, Math.min(pages, parseInt(o.currentPage && o.currentPage.value !== undefined ? o.currentPage.value : o.currentPage, 10) || 1));
  var size = String(o.size || "default");
  var m = collection.paginationMetrics(size, !!o.background);
  var font = collection.font(m.font, 400);
  var boldFont = collection.font(m.font, 700);
  var normal = collection.tc("text-color-primary");
  var disabledColor = collection.tc("text-color-placeholder");
  var primary = collection.tc("color-primary");
  var white = collection.tc("color-white");
  var specs = [];
  var x = 0;
  var gap = 16;
  function gapX(g) { return x === 0 ? 0 : x + g; }
  if (o.showTotal) {
    var totalLabel = collection.clean(o.totalText || "");
    if (!totalLabel.length) totalLabel = "Total " + total;
    specs.push(collection.textSpec(totalLabel, x, m.height / 2, font, collection.tc("text-color-regular")));
    x += collection.measureTextWidth(totalLabel, font) + gap;
  }
  if (o.showSizes) {
    var sizesW = size === "small" ? 100 : (size === "large" ? 160 : 128);
    var sizesText = pageSize + "/page";
    collection.box(specs, x, 0, sizesW, m.height, collection.radius(0), collection.tc("fill-color-blank"), collection.tc("border-color"), 1);
    specs.push(collection.textSpec(collection.fitText(sizesText, font, sizesW - 38), x + 12, m.height / 2, font, collection.tc("text-color-regular")));
    specs.push(collection.glyph("ArrowDown", x + sizesW - 24, (m.height - 14) / 2, 14, collection.tc("text-color-placeholder")));
    x += sizesW + gap;
  }
  function drawButton(bx, w, content, disabled, active, iconName, bold) {
    var bg = m.bg;
    var tc = disabled ? disabledColor : (active && o.background ? white : normal);
    if (o.background) {
      if (active) bg = primary;
      else if (disabled) bg = m.bgDisabled;
      specs.push(collection.rect(bx, 0, w, m.height, m.radius, bg, null, 0));
    }
    if (active) tc = o.background ? white : primary;
    if (iconName) specs.push(collection.glyph(iconName, bx + (w - 12) / 2, (m.height - 12) / 2, 12, tc));
    else specs.push(collection.textSpec(String(content), bx + w / 2, m.height / 2, (active ? boldFont : (bold ? boldFont : font)), tc, { anchor: "middle" }));
  }
  x = gapX(gap);
  var prevW = m.button;
  drawButton(x, prevW, "", current <= 1, false, "ArrowLeft");
  x += prevW;
  var bgGap = o.background ? 8 : 0;
  x += bgGap;
  var simpleW = 58;
  if (o.simple) {
    if (o.background) specs.push(collection.rect(x, 0, simpleW * 2, m.height, m.radius, m.bg, null, 0));
    specs.push(collection.textSpec(current + " / " + pages, x + simpleW, m.height / 2, font, normal, { anchor: "middle" }));
    x += simpleW * 2 + bgGap;
  } else {
    var items = collection.pagerItems(current, pages, collection.num(o.pagerCount, 7));
    for (var pi = 0; pi < items.length; pi++) {
      var it = items[pi];
      var isMore = typeof it === "string";
      var label = isMore ? "" : String(it);
      var w = isMore ? m.button : Math.max(m.button, Math.ceil(collection.measureTextWidth(label, font) + 8));
      if (isMore) {
        drawButton(x, w, "", false, false, "MoreFilled");
      } else {
        drawButton(x, w, label, false, it === current, null, false);
      }
      x += w + bgGap;
    }
  }
  // the previous gap was added after the last item; next starts directly after it
  drawButton(x, m.button, "", current >= pages, false, "ArrowRight");
  x += m.button;
  if (o.showJumper) {
    x += gap;
    var goto = collection.clean(o.jumperText || "Go to");
    specs.push(collection.textSpec(goto, x, m.height / 2, font, collection.tc("text-color-regular")));
    x += collection.measureTextWidth(goto, font) + 8;
    collection.box(specs, x, 0, 56, m.height, collection.radius(0), collection.tc("fill-color-blank"), collection.tc("border-color"), 1);
    specs.push(collection.textSpec(String(o.currentPage && o.currentPage.value !== undefined ? o.currentPage.value : o.currentPage || current), x + 28, m.height / 2, font, collection.tc("text-color-regular"), { anchor: "middle" }));
    x += 56;
  }
  return collection.finish(collection.group(specs));
};

collection.dialogHeight = function (o) {
  var f = collection.font(14, 400);
  var lines = collection.wrapLines(o.body || "", f, Math.max(40, o.box.w - 32));
  var bodyH = Math.max(1, lines.length) * 22;
  return 16 + 24 + 16 + bodyH + (o.showFooter === false ? 0 : 16 + 32) + 16;
};

collection.renderDialog = function (o) {
  var box = o.box;
  var specs = collection.boxShadowSpecs(o.shadow || "0 12px 32px 4px rgba(0,0,0,0.04), 0 8px 20px rgba(0,0,0,0.08)", 0, 0, box.w, box.h, collection.radius(0));
  collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), collection.tc("bg-color"), null, 0);
  var title = collection.clean(o.title || "");
  var titleFont = collection.font(18, 500);
  var titleW = box.w - (o.showClose === false ? 32 : 80);
  specs.push(collection.textSpec(collection.fitText(title, titleFont, Math.max(20, titleW)), 16, 16 + 12, titleFont, collection.tc("text-color-primary")));
  if (o.showClose !== false) {
    specs.push(collection.glyph("Close", box.w - 48 + 16, 16, 16, collection.tc("color-info")));
  }
  var bodyFont = collection.font(14, 400);
  var bodyLines = collection.wrapLines(o.body || "", bodyFont, Math.max(20, box.w - 32));
  var bodyY = 56;
  var footerH = o.showFooter === false ? 0 : 48;
  var maxLines = Math.max(0, Math.floor((box.h - bodyY - footerH - 8) / 22));
  for (var i = 0; i < Math.min(bodyLines.length, maxLines); i++) {
    specs.push(collection.textSpec(bodyLines[i], 16, bodyY + i * 22 + 11, bodyFont, collection.tc("text-color-regular")));
  }
  if (o.showFooter !== false) {
    var by = box.h - 16 - 32;
    var cf = collection.font(14, 500);
    var confirmText = collection.clean(o.confirmText || "Confirm");
    var cancelText = collection.clean(o.cancelText || "Cancel");
    var confirmW = Math.max(32, Math.ceil(collection.measureTextWidth(confirmText, cf) + 32));
    var cancelW = Math.max(32, Math.ceil(collection.measureTextWidth(cancelText, cf) + 32));
    var totalW = cancelW + 12 + confirmW;
    var align = String(o.footerAlign || "right");
    var startX = align === "center" ? (box.w - totalW) / 2 : (align === "left" ? 16 : box.w - 16 - totalW);
    var cancelSpecs = collection.translateSpecs(collection.buttonSpecs({ box: { w: cancelW, h: 32 }, size: "default", type: "default", appearance: "solid", label: cancelText, textFont: cf }), startX, by);
    var confirmSpecs = collection.translateSpecs(collection.buttonSpecs({ box: { w: confirmW, h: 32 }, size: "default", type: String(o.confirmType || "primary"), appearance: "solid", label: confirmText, textFont: cf }), startX + cancelW + 12, by);
    for (var csi = 0; csi < cancelSpecs.length; csi++) specs.push(cancelSpecs[csi]);
    for (var fsi = 0; fsi < confirmSpecs.length; fsi++) specs.push(confirmSpecs[fsi]);
  }
  return collection.finish(collection.group(specs));
};

collection.parseMenuItems = function (text) {
  var lines = collection.clean(text || "").split("\n").filter(function (line) { return line.trim().length > 0; });
  return lines.map(function (line) {
    var leading = (line.match(/^\s*/) || [""])[0].replace(/\t/g, "  ").length;
    var l = Math.floor(leading / 2);
    var raw = line.trim();
    var active = false, disabled = false, submenu = false, expanded = false;
    if (/^\*\s*/.test(raw)) { active = true; raw = raw.replace(/^\*\s*/, ""); }
    if (/^-\s*/.test(raw)) { disabled = true; raw = raw.replace(/^-\s*/, ""); }
    if (/^>\s*/.test(raw)) { submenu = true; raw = raw.replace(/^>\s*/, ""); }
    if (/^\+\s*/.test(raw)) { submenu = true; expanded = true; raw = raw.replace(/^\+\s*/, ""); }
    var parts = raw.split("|");
    return { label: (parts[0] || "").trim(), icon: (parts[1] || "").trim(), level: l, active: active, disabled: disabled, submenu: submenu, expanded: expanded };
  });
};

collection.renderMenu = function (o) {
  var box = o.box;
  var items = collection.parseMenuItems(o.items || "* Overview|House\n+ Projects|Folder\n    Dashboard|Odometer\n    Reports|DataAnalysis\n  Team|User\n  Settings|Setting");
  if (!items.length) items = [{ label: "Menu item", icon: "", level: 0, active: true }];
  var mode = String(o.mode || "vertical");
  var collapse = !!o.collapse;
  var horizontal = mode === "horizontal";
  var bg = o.background || collection.tc("fill-color-blank");
  var text = collection.tc("text-color-primary");
  var active = collection.tc("color-primary");
  var hoverBg = collection.tc("color-primary-light-9");
  var border = collection.tc("border-color");
  var font = collection.font(14, 400);
  var specs = [], i;
  if (horizontal) {
    collection.box(specs, 0, 0, box.w, box.h, 0, bg, null, 0);
    specs.push(collection.line(0, box.h - 0.5, box.w, box.h - 0.5, border, 1));
  } else {
    collection.box(specs, 0, 0, box.w, box.h, 0, bg, null, 0);
    if (o.showBorder !== false) specs.push(collection.line(box.w - 0.5, 0, box.w - 0.5, box.h, border, 1));
  }
  if (horizontal) {
    var x = 0;
    for (i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.level > 0) continue;
      var labelW = collection.measureTextWidth(it.label, font);
      var iw = 40 + (it.icon ? 18 + 5 : 0) + labelW;
      var tc = it.active ? active : text;
      if (it.disabled) tc = collection.fade(text, 0.25);
      if (it.icon) specs.push(collection.glyph(it.icon, x + 20, (box.h - 18) / 2, 18, tc));
      var tx = x + 20 + (it.icon ? 18 + 5 : 0);
      specs.push(collection.textSpec(it.label, tx, box.h / 2, font, tc));
      if (it.active) specs.push(collection.rect(x, box.h - 2, iw, 2, 0, active, null, 0));
      x += iw;
      if (x > box.w) break;
    }
    return collection.finish(collection.group(specs));
  }
  var y = 0;
  for (i = 0; i < items.length; i++) {
    var item = items[i];
    var h = item.level > 0 ? 50 : 56;
    if (y + h > box.h + 0.5) break;
    var c = item.active ? active : text;
    if (item.disabled) c = collection.fade(text, 0.25);
    if (collapse) {
      if (item.icon) specs.push(collection.glyph(item.icon, (box.w - 18) / 2, y + (h - 18) / 2, 18, c));
      if (item.active) specs.push(collection.rect(0, y, 3, h, 0, active, null, 0));
      y += h;
      continue;
    }
    var indent = 20 + item.level * 20;
    var tx2 = indent + (item.icon ? 24 + 5 : 0);
    var right = item.submenu ? 46 : 20;
    if (item.icon) specs.push(collection.glyph(item.icon, indent, y + (h - 18) / 2, 18, c));
    specs.push(collection.textSpec(collection.fitText(item.label, font, Math.max(10, box.w - tx2 - right)), tx2, y + h / 2, font, c));
    if (item.submenu) {
      var arrow = collection.glyph(item.expanded ? "ArrowDown" : "ArrowRight", box.w - 20 - 12, y + h / 2 - 6, 12, c);
      specs.push(arrow);
    }
    y += h;
  }
  return collection.finish(collection.group(specs));
};

collection.progressPercent = function (value) {
  var n = collection.num(value, 0);
  return Math.max(0, Math.min(100, n));
};

collection.progressColor = function (status) {
  if (status === "success") return collection.tc("color-success");
  if (status === "warning") return collection.tc("color-warning");
  if (status === "exception" || status === "error") return collection.tc("color-danger");
  return collection.tc("color-primary");
};

collection.renderProgress = function (o) {
  var box = o.box;
  var percent = collection.progressPercent(o.percent);
  var status = String(o.status || "normal");
  var color = collection.progressColor(status);
  var trail = collection.tc("border-color-lighter");
  var type = String(o.type || "line");
  var showText = o.showText !== false;
  var sw = Math.max(1, parseFloat(o.strokeWidth && o.strokeWidth.value !== undefined ? o.strokeWidth.value : (o.strokeWidth || 6)));
  var specs = [];
  if (type === "circle" || type === "dashboard") {
    var size = Math.min(box.w, box.h);
    var cx = box.w / 2, cy = box.h / 2;
    var r = Math.max(1, (size - sw) / 2 - 1);
    specs.push(collection.circle(cx, cy, r, null, trail, sw));
    if (percent > 0) {
      if (percent >= 100) {
        specs.push(collection.circle(cx, cy, r, null, color, sw));
      } else {
        var start = type === "dashboard" ? (-225 + 360 * 0) * Math.PI / 180 : -Math.PI / 2;
        var ratio = type === "dashboard" ? percent / 100 * 0.75 : percent / 100;
        var a = start + ratio * 2 * Math.PI;
        var ex = cx + r * Math.cos(a), ey = cy + r * Math.sin(a);
        var sx = cx + r * Math.cos(start), sy = cy + r * Math.sin(start);
        specs.push(collection.path("M " + sx + " " + sy + " A " + r + " " + r + " 0 " + (ratio > 0.5 ? 1 : 0) + " 1 " + ex + " " + ey, null, color, sw, null, "stroke-linecap: round;"));
      }
    }
    if (showText) {
      var pctText = Math.round(percent) + "%";
      var pfont = collection.font(Math.max(14, size * 0.15 + 6), 500);
      specs.push(collection.textSpec(pctText, cx, cy, pfont, status === "normal" ? collection.tc("text-color-regular") : color, { anchor: "middle" }));
    }
    return collection.finish(collection.group(specs));
  }
  var textInside = !!o.textInside;
  var pct = Math.round(percent) + "%";
  var font = collection.font(14, 400);
  var textW = collection.measureTextWidth(pct, font);
  var trackW = box.w;
  var infoW = 0;
  if (showText && !textInside) {
    infoW = Math.max(50, textW);
    trackW = Math.max(0, box.w - infoW - 5);
  }
  var barH = textInside ? Math.max(sw, 22) : sw;
  var y = (box.h - barH) / 2;
  specs.push(collection.rect(0, y, trackW, barH, barH / 2, trail, null, 0));
  var bw = trackW * percent / 100;
  if (bw > 0) {
    specs.push(collection.rect(0, y, bw, barH, Math.min(barH, bw) / 2, color, null, 0));
    if (o.striped) {
      var stripeStart = 0;
      while (stripeStart < bw) {
        var sx1 = Math.min(bw, stripeStart + 8);
        if (sx1 > 1 && stripeStart < barH + 4) specs.push(collection.line(stripeStart, y + barH - 1, sx1, y + 1, collection.tc("color-black", 10), 2));
        stripeStart += 10;
      }
    }
  }
  if (showText) {
    if (textInside) {
      if (bw > textW + 12) specs.push(collection.textSpec(pct, bw - 5, box.h / 2, collection.font(12, 400), collection.tc("color-white"), { anchor: "end" }));
      else specs.push(collection.textSpec(pct, Math.min(box.w - 2, bw + 5), box.h / 2, collection.font(12, 400), color));
    } else {
      specs.push(collection.textSpec(pct, trackW + 5, box.h / 2, font, status === "normal" ? collection.tc("text-color-regular") : color));
    }
  }
  return collection.finish(collection.group(specs));
};

collection.renderCheckbox = function (o) {
  var box = o.box;
  var size = String(o.size || "default");
  var fs = size === "small" ? 12 : 14;
  var control = size === "small" ? 12 : 14;
  var font = collection.font(fs, 500);
  var bordered = !!o.bordered;
  var mode = String(o.mode || "checkbox");
  var checked = !!o.checked, indet = !!o.indeterminate, disabled = !!o.disabled;
  var label = collection.clean(o.label || "");
  var specs = [];
  if (mode === "button") {
    var bg = checked ? collection.tc(disabled ? "border-color-extra-light" : "color-primary") : collection.tc(disabled ? "fill-color-light" : "fill-color-blank");
    var bc = checked ? collection.tc(disabled ? "border-color" : "color-primary") : collection.tc("border-color");
    var tc = checked ? collection.tc(disabled ? "text-color-placeholder" : "color-white") : collection.tc(disabled ? "text-color-placeholder" : "text-color-regular");
    collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), bg, bc, 1);
    specs.push(collection.textSpec(label, box.w / 2, box.h / 2, font, tc, { anchor: "middle" }));
    return collection.finish(collection.group(specs));
  }
  var x = 0;
  if (bordered) {
    var stroke = checked || indet ? collection.tc(disabled ? "border-color-lighter" : "color-primary") : collection.tc(disabled ? "border-color-lighter" : "border-color");
    collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), collection.tc(disabled ? "fill-color-light" : "fill-color-blank"), stroke, 1);
    x = size === "large" ? 12 : (size === "small" ? 8 : 10);
  }
  var cy = box.h / 2;
  var innerBg = checked || indet ? collection.tc(disabled ? "border-color-extra-light" : "color-primary") : collection.tc(disabled ? "fill-color-light" : "fill-color-blank");
  var innerStroke = checked || indet ? collection.tc(disabled ? "border-color" : "color-primary") : collection.tc(disabled ? "border-color" : "border-color");
  collection.box(specs, x, cy - control / 2, control, control, 2, innerBg, innerStroke, 1);
  var mark = collection.tc(disabled ? "text-color-placeholder" : "color-white");
  if (checked) specs.push(collection.glyph("Check", x + 1, cy - control / 2 + 1, control - 2, mark));
  else if (indet) specs.push(collection.rect(x + 3, cy - 1, control - 6, 2, 1, mark, null, 0));
  var lx = x + control + 8;
  var tcolor = disabled ? collection.tc("text-color-placeholder") : (checked || indet ? collection.tc("color-primary") : collection.tc("text-color-regular"));
  if (label.length) specs.push(collection.textSpec(collection.fitText(label, font, Math.max(8, box.w - lx)), lx, cy, font, tcolor));
  return collection.finish(collection.group(specs));
};

collection.renderRadio = function (o) {
  var box = o.box;
  var size = String(o.size || "default");
  var fs = size === "small" ? 12 : 14;
  var control = size === "small" ? 12 : 14;
  var font = collection.font(fs, 500);
  var mode = String(o.mode || "radio");
  var checked = !!o.checked, disabled = !!o.disabled;
  var label = collection.clean(o.label || "");
  var specs = [];
  if (mode === "button") {
    var bg = checked ? collection.tc(disabled ? "border-color-extra-light" : "color-primary") : collection.tc("fill-color-blank");
    var bc = checked ? collection.tc(disabled ? "border-color" : "color-primary") : collection.tc("border-color");
    var tc = checked ? collection.tc(disabled ? "text-color-placeholder" : "color-white") : collection.tc(disabled ? "text-color-placeholder" : "text-color-regular");
    collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), bg, bc, 1);
    specs.push(collection.textSpec(label, box.w / 2, box.h / 2, collection.font(fs, 500), tc, { anchor: "middle" }));
    return collection.finish(collection.group(specs));
  }
  var x = 0;
  if (o.bordered) {
    collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), collection.tc(disabled ? "fill-color-light" : "fill-color-blank"), checked ? collection.tc(disabled ? "border-color-lighter" : "color-primary") : collection.tc(disabled ? "border-color-lighter" : "border-color"), 1);
    x = size === "large" ? 12 : (size === "small" ? 8 : 10);
  }
  var cy = box.h / 2;
  if (checked) {
    specs.push(collection.circle(x + control / 2, cy, control / 2 - 0.5, collection.tc(disabled ? "border-color-extra-light" : "color-primary"), collection.tc(disabled ? "border-color" : "color-primary"), 1));
    specs.push(collection.circle(x + control / 2, cy, 2, collection.tc(disabled ? "text-color-placeholder" : "color-white"), null, 0));
  } else {
    specs.push(collection.circle(x + control / 2, cy, control / 2 - 0.5, collection.tc(disabled ? "fill-color-light" : "fill-color-blank"), collection.tc(disabled ? "border-color" : "border-color"), 1));
  }
  var lx = x + control + 8;
  var tcolor = disabled ? collection.tc("text-color-placeholder") : (checked ? collection.tc("color-primary") : collection.tc("text-color-regular"));
  if (label.length) specs.push(collection.textSpec(collection.fitText(label, font, Math.max(8, box.w - lx)), lx, cy, font, tcolor));
  return collection.finish(collection.group(specs));
};

collection.switchSpecs = function (o) {
  var box = o.box;
  var size = String(o.size || "default");
  var th = size === "large" ? 24 : (size === "small" ? 16 : 20);
  var tw = box.w || (size === "large" ? 50 : (size === "small" ? 30 : 40));
  var w = box.w || tw, h = box.h || th;
  var thumb = size === "large" ? 20 : (size === "small" ? 12 : 16);
  var checked = !!o.checked, disabled = !!o.disabled;
  var on = collection.tc("color-primary"), off = collection.tc("border-color");
  if (disabled) { on = collection.fade(on, 0.6); off = collection.fade(off, 0.6); }
  var bg = checked ? on : off;
  var specs = [];
  specs.push(collection.rect(0, 0, w, h, Math.min(h / 2, size === "large" ? 12 : (size === "small" ? 8 : 10)), bg, bg, 1));
  var activeText = collection.clean(o.activeText || ""), inactiveText = collection.clean(o.inactiveText || "");
  var text = checked ? inactiveText : activeText;
  if (text) {
    var f = collection.font(size === "small" ? 10 : 12, 500);
    var tx = checked ? (thumb + 5) / 2 + 1 : w - (thumb + 5) / 2 - 1;
    specs.push(collection.textSpec(collection.fitText(text, f, w - thumb - 8), tx, h / 2, f, collection.tc("color-white"), { anchor: "middle" }));
  }
  var txpos = checked ? w - 1 - thumb - 1 : 2;
  specs.push(collection.circle(txpos + thumb / 2, h / 2, thumb / 2, collection.tc("color-white"), null, 0));
  return specs;
};

collection.renderSwitch = function (o) {
  return collection.finish(collection.group(collection.switchSpecs(o)));
};

collection.renderLink = function (o) {
  var box = o.box;
  var type = String(o.type || "default");
  var disabled = !!o.disabled;
  var color;
  if (type === "default") color = collection.tc(disabled ? "text-color-placeholder" : "text-color-regular");
  else color = collection.tc("color-" + type + (disabled ? "-light-5" : ""));
  var font = collection.font(14, 500);
  var label = collection.clean(o.label || "");
  var hasLead = collection.hasImage(o.leadingIcon);
  var textW = collection.measureTextWidth(label, font);
  var gap = hasLead ? 5 : 0;
  var totalW = (hasLead ? 14 + gap : 0) + textW;
  var x = Math.max(0, (box.w - totalW) / 2);
  var cy = box.h / 2;
  var specs = [];
  if (hasLead) { specs.push(collection.iconSpec(o.leadingIcon, x, cy - 7, 14, color)); x += 14 + gap; }
  if (label.length) specs.push(collection.textSpec(label, x, cy, font, color));
  if (o.underline) specs.push(collection.line(x, cy + 9.5, x + textW, cy + 9.5, color, 1));
  return collection.finish(collection.group(specs));
};

collection.badgeText = function (o) {
  var raw = collection.clean(o.value === undefined || o.value === null ? "0" : o.value).trim();
  if (o.isDot) return "";
  if (!raw.length) return "";
  var n = parseFloat(raw);
  if (isFinite(n)) {
    if (n === 0 && !o.showZero) return "";
    var max = Math.round(collection.num(o.max, 99));
    return n > max ? max + "+" : String(Math.round(n) === n ? n : raw);
  }
  return raw;
};

collection.renderBadge = function (o) {
  var text = collection.badgeText(o);
  var type = String(o.type || "danger");
  var fill = collection.tc("color-" + type);
  var font = collection.font(12, 400);
  var specs = [];
  if (o.hidden || (!o.isDot && !text.length)) return collection.finish(collection.group(specs));
  if (o.isDot) {
    specs.push(collection.circle(4, 4, 4, fill, collection.tc("bg-color"), 1));
    return collection.finish(collection.group(specs));
  }
  var tw = collection.measureTextWidth(text, font);
  var w = Math.max(18, tw + 12);
  collection.box(specs, 0, 0, w, 18, 9, fill, collection.tc("bg-color"), 1);
  specs.push(collection.textSpec(text, w / 2, 9, font, collection.tc("color-white"), { anchor: "middle" }));
  return collection.finish(collection.group(specs));
};

collection.renderAvatar = function (o) {
  var box = o.box;
  var circle = String(o.shape || "circle") === "circle";
  var r = circle ? Math.min(box.w, box.h) / 2 : collection.radius(0);
  var bg = o.backgroundColor || collection.tc("text-color-disabled");
  var fg = o.textColor || collection.tc("color-white");
  var specs = [];
  collection.box(specs, 0, 0, box.w, box.h, r, bg, null, 0);
  if (o.useIcon) {
    var iconSize = Math.min(box.w, box.h) * (box.w >= 56 ? 30 / 56 : 18 / 40);
    specs.push(collection.glyph("UserFilled", (box.w - iconSize) / 2, (box.h - iconSize) / 2, iconSize, fg));
  } else {
    var label = collection.clean(o.label || "EP").slice(0, 3);
    var font = collection.font(Math.max(12, Math.round(box.w * 0.35)), 500);
    specs.push(collection.textSpec(label, box.w / 2, box.h / 2, font, fg, { anchor: "middle" }));
  }
  return collection.finish(collection.group(specs));
};

collection.renderBreadcrumb = function (o) {
  var box = o.box;
  var items = collection.parseTabs(o.items || "Home|Components|Breadcrumb");
  var font = collection.font(14, 400), bold = collection.font(14, 600);
  var sep = collection.clean(o.separator || "/");
  var sepFont = collection.font(14, 700);
  var x = 0, cy = box.h / 2;
  var specs = [];
  for (var i = 0; i < items.length; i++) {
    var last = i === items.length - 1;
    var f = last ? font : bold;
    var color = collection.tc(last ? "text-color-regular" : "text-color-primary");
    var label = collection.fitText(items[i], f, Math.max(10, box.w - x));
    specs.push(collection.textSpec(label, x, cy, f, color));
    x += collection.measureTextWidth(label, f);
    if (!last) {
      if (sep === ">" || sep === "›" || sep === "→") {
        specs.push(collection.glyph("ArrowRight", x + 6, cy - 6, 12, collection.tc("text-color-placeholder")));
        x += 24;
      } else {
        var sw = collection.measureTextWidth(sep, sepFont);
        specs.push(collection.textSpec(sep, x + 9, cy, sepFont, collection.tc("text-color-placeholder")));
        x += 18 + sw;
      }
    }
  }
  return collection.finish(collection.group(specs));
};

collection.renderEmpty = function (o) {
  var box = o.box;
  var specs = [];
  var imgW = 160, imgH = 160;
  var ix = (box.w - imgW) / 2, iy = 40;
  var c1 = Color.fromString("#FCFCFD"), c2 = Color.fromString("#F8F9FB"), c3 = Color.fromString("#F7F8FC"), c4 = Color.fromString("#EEEFF3"), c5 = Color.fromString("#E9EBEF"), c6 = Color.fromString("#E0E3E9"), c7 = Color.fromString("#D5D7DE");
  // Original stylised empty illustration composed from Element Plus' official empty-fill palette.
  specs.push(collection.node("ellipse", { cx: ix + 80, cy: iy + 133, rx: 58, ry: 12, style: "fill: " + collection.rgba(c2) + ";" }));
  specs.push(collection.node("path", { d: "M " + (ix + 29) + " " + (iy + 93) + " L " + (ix + 48) + " " + (iy + 50) + " Q " + (ix + 51) + " " + (iy + 43) + " " + (ix + 59) + " " + (iy + 43) + " L " + (ix + 106) + " " + (iy + 43) + " Q " + (ix + 114) + " " + (iy + 43) + " " + (ix + 117) + " " + (iy + 50) + " L " + (ix + 136) + " " + (iy + 93) + " Q " + (ix + 140) + " " + (iy + 105) + " " + (ix + 128) + " " + (iy + 105) + " L " + (ix + 37) + " " + (iy + 105) + " Q " + (ix + 24) + " " + (iy + 105) + " " + (ix + 29) + " " + (iy + 93) + " Z", style: "fill: " + collection.rgba(c4) + "; stroke: " + collection.rgba(c7) + "; stroke-width: 2; stroke-linejoin: round;" }));
  specs.push(collection.node("path", { d: "M " + (ix + 43) + " " + (iy + 76) + " L " + (ix + 56) + " " + (iy + 55) + " Q " + (ix + 59) + " " + (iy + 51) + " " + (ix + 65) + " " + (iy + 51) + " L " + (ix + 101) + " " + (iy + 51) + " Q " + (ix + 107) + " " + (iy + 51) + " " + (ix + 110) + " " + (iy + 55) + " L " + (ix + 123) + " " + (iy + 76) + " Z", style: "fill: " + collection.rgba(c2) + ";" }));
  specs.push(collection.node("rect", { x: ix + 45, y: iy + 84, width: 78, height: 7, rx: 3.5, style: "fill: " + collection.rgba(c5) + ";" }));
  specs.push(collection.node("rect", { x: ix + 68, y: iy + 24, width: 36, height: 33, rx: 6, style: "fill: " + collection.rgba(c3) + "; stroke: " + collection.rgba(c6) + "; stroke-width: 2;" }));
  specs.push(collection.node("path", { d: "M " + (ix + 80) + " " + (iy + 34) + " H " + (ix + 92) + " M " + (ix + 80) + " " + (iy + 42) + " H " + (ix + 88), style: "stroke: " + collection.rgba(c6) + "; stroke-width: 2; stroke-linecap: round;" }));
  var desc = collection.clean(o.description || "No Data");
  specs.push(collection.textSpec(collection.fitText(desc, collection.font(14, 400), box.w - 32), box.w / 2, 40 + imgH + 20 + 9, collection.font(14, 400), collection.tc("text-color-secondary"), { anchor: "middle" }));
  return collection.finish(collection.group(specs));
};

collection.resultIcon = function (iconType) {
  if (iconType === "success") return "CircleCheckFilled";
  if (iconType === "warning") return "WarningFilled";
  if (iconType === "error" || iconType === "danger") return "CircleCloseFilled";
  return "InfoFilled";
};

collection.renderResult = function (o) {
  var box = o.box;
  var iconType = String(o.iconType || "info") === "danger" ? "error" : String(o.iconType || "info");
  var color = collection.tc("color-" + (iconType === "error" ? "error" : iconType));
  var specs = [];
  var iconSize = 64;
  specs.push(collection.glyph(collection.resultIcon(iconType), (box.w - iconSize) / 2, 40, iconSize, color));
  var title = collection.clean(o.title || "Success");
  specs.push(collection.textSpec(collection.fitText(title, collection.font(20, 500), box.w - 60), box.w / 2, 40 + 64 + 20 + 13, collection.font(20, 500), collection.tc("text-color-primary"), { anchor: "middle" }));
  var subtitle = collection.clean(o.subtitle || "");
  var subY = 40 + 64 + 20 + 26 + 10;
  if (subtitle.length) {
    var lines = collection.wrapLines(subtitle, collection.font(14, 400), box.w - 60);
    for (var i = 0; i < Math.min(lines.length, 3); i++) {
      specs.push(collection.textSpec(lines[i], box.w / 2, subY + i * 18 + 9, collection.font(14, 400), collection.tc("text-color-regular"), { anchor: "middle" }));
    }
  }
  if (o.showExtra) {
    var by = box.h - 40 - 32;
    var f = collection.font(14, 500);
    var b1 = collection.clean(o.backText || "Back");
    var b2 = collection.clean(o.extraText || "Try Again");
    var w1 = Math.max(64, Math.ceil(collection.measureTextWidth(b1, f)) + 32);
    var w2 = Math.max(76, Math.ceil(collection.measureTextWidth(b2, f)) + 32);
    var startX = (box.w - w1 - 12 - w2) / 2;
    var specs1 = collection.buttonSpecs({ box: { w: w1, h: 32 }, size: "default", type: "default", appearance: "solid", label: b1, textFont: f });
    var specs2 = collection.buttonSpecs({ box: { w: w2, h: 32 }, size: "default", type: String(o.extraType || "primary"), appearance: "solid", label: b2, textFont: f });
    for (var a = 0; a < specs1.length; a++) specs.push(collection.node("g", { transform: "translate(" + startX + " " + by + ")" }, [specs1[a]]));
    for (var b = 0; b < specs2.length; b++) specs.push(collection.node("g", { transform: "translate(" + (startX + w1 + 12) + " " + by + ")" }, [specs2[b]]));
  }
  return collection.finish(collection.group(specs));
};

collection.messageIcon = function (type) { return collection.alertIconName(type === "primary" ? "info" : type); };

collection.renderMessage = function (o) {
  var box = o.box;
  var type = String(o.type || "info");
  var plain = !!o.plain;
  var fill = plain ? collection.tc("bg-color-overlay") : collection.tc("color-" + type + "-light-9");
  var stroke = plain ? collection.tc("bg-color-overlay") : collection.tc("color-" + type + "-light-8");
  var fg = collection.tc("color-" + type);
  var font = collection.font(14, 400);
  var specs = [];
  if (plain) {
    var sh = collection.boxShadowSpecs("0 0 12px rgba(0,0,0,0.12)", 0, 0, box.w, box.h, collection.radius(0));
    for (var si = 0; si < sh.length; si++) specs.push(sh[si]);
  }
  collection.box(specs, 0, 0, box.w, box.h, collection.radius(0), fill, stroke, 1);
  var x = 15, cy = box.h / 2;
  if (o.showIcon !== false) {
    specs.push(collection.glyph(collection.messageIcon(type), x, cy - 8, 16, fg));
    x += 16 + 8;
  }
  var closeW = o.showClose ? 16 + 8 : 0;
  var label = collection.clean(o.message || "");
  specs.push(collection.textSpec(collection.fitText(label, font, Math.max(10, box.w - x - 15 - closeW)), x, cy, font, fg));
  if (o.showClose) specs.push(collection.glyph("Close", box.w - 15 - 16, cy - 8, 16, collection.tc("text-color-placeholder")));
  return collection.finish(collection.group(specs));
};

collection.renderNotification = function (o) {
  var box = o.box;
  var type = String(o.type || "info");
  var fg = collection.tc("color-" + type);
  var specs = [];
  var sh = collection.boxShadowSpecs("0 0 12px rgba(0,0,0,0.12)", 0, 0, box.w, box.h, 8);
  for (var si = 0; si < sh.length; si++) specs.push(sh[si]);
  collection.box(specs, 0, 0, box.w, box.h, 8, collection.tc("bg-color-overlay"), collection.tc("border-color-lighter"), 1);
  var iconSize = 24;
  specs.push(collection.glyph(collection.messageIcon(type), 13, 14, iconSize, fg));
  var x = 13 + iconSize + 13;
  var right = o.showClose === false ? 12 : 30;
  var title = collection.clean(o.title || "");
  var tf = collection.font(16, 700);
  specs.push(collection.textSpec(collection.fitText(title, tf, Math.max(20, box.w - x - right)), x, 14 + 12, tf, collection.tc("text-color-primary")));
  var body = collection.clean(o.message || "");
  var bf = collection.font(14, 400);
  var lines = collection.wrapLines(body, bf, Math.max(20, box.w - x - right));
  var maxLines = Math.max(0, Math.floor((box.h - 44 - 14) / 24));
  for (var i = 0; i < Math.min(lines.length, maxLines); i++) {
    specs.push(collection.textSpec(lines[i], x, 44 + i * 24 + 12, bf, collection.tc("text-color-regular")));
  }
  if (o.showClose !== false) specs.push(collection.glyph("Close", box.w - 15 - 16, 18, 16, collection.tc("text-color-secondary")));
  return collection.finish(collection.group(specs));
};

collection.translateSpecs = function (specs, dx, dy) {
  var out = [];
  for (var i = 0; i < specs.length; i++) out.push(collection.node("g", { transform: "translate(" + dx + " " + dy + ")" }, [specs[i]]));
  return out;
};

collection.formFields = function (text) {
  var lines = collection.clean(text || "").split("\n").filter(function (l) { return l.trim().length; });
  return lines.map(function (line) {
    var p = line.split("|").map(function (s) { return s.trim(); });
    var flags = {};
    String(p[4] || "").split(/[,\s]+/).forEach(function (f) { if (f) flags[f] = true; });
    return { label: p[0] || "", kind: String(p[1] || "text").toLowerCase(), value: p[2] || "", placeholder: p[3] || "", flags: flags, error: p[5] || "" };
  });
};

collection.renderForm = function (o) {
  var box = o.box;
  var fields = collection.formFields(o.fields || "Full name|text|Alex Morgan|Please enter your name|required\nEmail|text|alex@example.com|name@example.com|required\nRole|select|Administrator||");
  var size = String(o.size || "default");
  var im = collection.inputMetrics(size);
  var labelPos = String(o.labelPosition || "right");
  var labelWidth = parseFloat(o.labelWidth && o.labelWidth.value !== undefined ? o.labelWidth.value : (o.labelWidth || 88));
  var labelFont = collection.font(im.fontSize, 400);
  var specs = [];
  var y = 0;
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    var kind = f.kind === "password" ? "text" : f.kind;
    var ctrlH = kind === "textarea" ? 76 : im.height;
    var controlX = labelPos === "top" ? 0 : labelWidth;
    var controlW = Math.max(40, box.w - controlX);
    var labelY = y;
    var ctrlY = y;
    var labelH = im.height;
    if (labelPos === "top") {
      labelH = 22;
      ctrlY = y + 30;
    }
    var required = !!f.flags.required;
    var disabled = !!f.flags.disabled;
    var error = !!f.flags.error || !!f.error;
    var starW = required ? collection.measureTextWidth("*", labelFont) : 0;
    var labelW = collection.measureTextWidth(f.label, labelFont);
    var combined = (required ? starW + 4 : 0) + labelW;
    var lx;
    if (labelPos === "right") lx = labelWidth - 12 - combined;
    else lx = 0;
    lx = Math.max(0, lx);
    if (required) {
      specs.push(collection.textSpec("*", lx, labelY + labelH / 2, labelFont, collection.tc("color-danger")));
      lx += starW + 4;
    }
    specs.push(collection.textSpec(f.label, lx, labelY + labelH / 2, labelFont, collection.tc("text-color-regular")));
    var state = disabled ? "disabled" : (error ? "error" : "normal");
    var ctrlSpecs = [];
    if (kind === "select") {
      ctrlSpecs = collection.selectSpecs({
        box: { w: controlW, h: ctrlH }, size: size, value: f.value, placeholder: f.placeholder, state: state,
        options: o.selectOptions || "Administrator\nEditor\nViewer"
      });
    } else if (kind === "number") {
      ctrlSpecs = collection.inputSpecs({ box: { w: controlW, h: ctrlH }, size: size, mode: "number", value: f.value, placeholder: f.placeholder || "0", state: state });
    } else if (kind === "textarea") {
      ctrlSpecs = collection.inputSpecs({ box: { w: controlW, h: ctrlH }, size: size, mode: "textarea", value: f.value, placeholder: f.placeholder, state: state });
    } else if (kind === "switch") {
      var swm = size === "large" ? { w: 50, h: 24 } : (size === "small" ? { w: 30, h: 16 } : { w: 40, h: 20 });
      ctrlSpecs = collection.switchSpecs({
        box: { w: swm.w, h: swm.h }, size: size, checked: /^(true|1|on|yes|checked)$/i.test(f.value),
        disabled: disabled
      });
      ctrlY += (ctrlH - swm.h) / 2;
    } else {
      ctrlSpecs = collection.inputSpecs({
        box: { w: controlW, h: ctrlH }, size: size, mode: "text", value: f.value, placeholder: f.placeholder,
        state: state, showPassword: f.kind === "password", passwordVisible: true
      });
    }
    specs = specs.concat(collection.translateSpecs(ctrlSpecs, controlX, ctrlY));
    if (error && f.error) specs.push(collection.textSpec(f.error, controlX, ctrlY + ctrlH + 8, collection.font(12, 400), collection.tc("color-danger")));
    y += (labelPos === "top" ? 30 : 0) + ctrlH + 18;
  }
  return collection.finish(collection.group(specs));
};

collection.tableSize = function (size) {
  var s = String(size || "default");
  if (s === "large") return { rowH: 48, padX: 16, padY: 12, font: 14 };
  if (s === "small") return { rowH: 32, padX: 8, padY: 4, font: 12 };
  return { rowH: 40, padX: 12, padY: 8, font: 14 };
};

collection.renderTable = function (o) {
  var box = o.box;
  var m = collection.tableSize(o.size);
  var columns = collection.clean(o.columns || "Member|Role|Status|Score").split("|").map(function (s) { return s.trim(); });
  if (!columns.length) columns = ["Column"];
  var rowLines = collection.clean(o.rows || "").split("\n").filter(function (s) { return s.trim().length; });
  var rows = rowLines.map(function (line) { return line.split("|").map(function (s) { return s.trim(); }); });
  var showSelection = !!o.showSelection;
  var colCount = columns.length + (showSelection ? 1 : 0);
  var widths = [];
  var specs = [];
  var i, c;
  var selectorW = 44;
  var requested = collection.clean(o.columnWidths || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  var fixed = [];
  for (c = 0; c < columns.length; c++) fixed.push(requested[c] && /^\d/.test(requested[c]) ? parseFloat(requested[c]) : null);
  var fixedSum = fixed.reduce(function (a, b) { return a + (b || 0); }, 0);
  var autoCount = fixed.filter(function (v) { return v === null; }).length;
  var remaining = Math.max(0, box.w - (showSelection ? selectorW : 0) - fixedSum);
  var autoW = autoCount ? remaining / autoCount : 0;
  if (showSelection) widths.push(selectorW);
  for (c = 0; c < columns.length; c++) widths.push(fixed[c] === null ? autoW : fixed[c]);
  var sumW = widths.reduce(function (a, b) { return a + b; }, 0);
  if (!showSelection && sumW > 0 && Math.abs(sumW - box.w) > 0.5 && autoCount === 0) {
    var scale = box.w / sumW;
    for (c = 0; c < widths.length; c++) widths[c] *= scale;
  }
  var aligns = collection.clean(o.columnAlign || "").split(",").map(function (s) { return s.trim().toLowerCase(); });
  var dataCols = columns.length;
  var allCols = (showSelection ? [""] : []).concat(columns);
  var allAligns = (showSelection ? ["center"] : []).concat(columns.map(function (_, idx) { return aligns[idx] || "left"; }));
  var headerH = m.rowH;
  var borderColor = collection.tc("border-color-lighter");
  var headerFont = collection.font(m.font, 600);
  var bodyFont = collection.font(m.font, 400);
  var headerBg = collection.tc("fill-color-blank");
  var bodyBg = collection.tc("fill-color-blank");
  // Header
  specs.push(collection.rect(0, 0, box.w, headerH, 0, collection.tc("fill-color-blank"), null, 0));
  var x = 0;
  var selectionChecked = false;
  for (c = 0; c < colCount; c++) {
    var cw = widths[c];
    if (c === 0 && showSelection) {
      collection.box(specs, x + (cw - 14) / 2, (headerH - 14) / 2, 14, 14, 2, collection.tc("fill-color-blank"), collection.tc("border-color"), 1);
    } else {
      var ci = showSelection ? c - 1 : c;
      var headerText = collection.fitText(allCols[c], headerFont, Math.max(8, cw - 2 * m.padX - (parseInt(o.sortColumn, 10) === ci + 1 ? 16 : 0)));
      var align = allAligns[c];
      var hx = align === "right" ? x + cw - m.padX : (align === "center" ? x + cw / 2 : x + m.padX);
      specs.push(collection.textSpec(headerText, hx, headerH / 2, headerFont, collection.tc("text-color-secondary"), { anchor: align === "right" ? "end" : (align === "center" ? "middle" : "start") }));
      if (parseInt(o.sortColumn, 10) === ci + 1) {
        var sortDir = String(o.sortDirection || "asc");
        specs.push(collection.glyph(sortDir === "desc" ? "SortDown" : "SortUp", x + cw - m.padX - 12, headerH / 2 - 6, 12, (sortDir === "desc" ? collection.tc("color-primary") : collection.tc("text-color-secondary"))));
      }
    }
    x += cw;
  }
  specs.push(collection.line(0, headerH - 0.5, box.w, headerH - 0.5, borderColor, 1));
  if (!rows.length) {
    var eh = 60;
    specs.push(collection.rect(0, headerH, box.w, eh, 0, bodyBg, null, 0));
    specs.push(collection.textSpec(collection.clean(o.emptyText || "No Data"), box.w / 2, headerH + eh / 2, collection.font(14, 400), collection.tc("text-color-secondary"), { anchor: "middle" }));
    var totalHEmpty = headerH + eh;
    if (o.bordered) {
      specs.push(collection.rect(0.5, 0.5, box.w - 1, totalHEmpty - 1, 0, null, borderColor, 1));
      x = 0; for (c = 0; c < widths.length - 1; c++) { x += widths[c]; specs.push(collection.line(x + 0.5, 0, x + 0.5, totalHEmpty, borderColor, 1)); }
    }
    return collection.finish(collection.group(specs));
  }
  var selected = {};
  String(o.selectedRows || "").split(/[;,]/).forEach(function (n) { n = parseInt(n, 10); if (n) selected[n] = true; });
  var currentRow = parseInt(o.currentRow, 10) || 0;
  var hoverRow = parseInt(o.hoverRow, 10) || 0;
  var striped = !!o.striped;
  var y = headerH;
  for (var r = 0; r < rows.length; r++) {
    var rowBg = bodyBg;
    if (currentRow === r + 1) rowBg = collection.tc("color-primary-light-9");
    else if (hoverRow === r + 1) rowBg = collection.tc("fill-color-light");
    else if (striped && r % 2 === 1) rowBg = collection.tc("fill-color-light");
    specs.push(collection.rect(0, y, box.w, m.rowH, 0, rowBg, null, 0));
    x = 0;
    for (c = 0; c < colCount; c++) {
      var wcell = widths[c];
      if (c === 0 && showSelection) {
        var checked = !!selected[r + 1];
        var cbx = x + (wcell - 14) / 2, cby = y + (m.rowH - 14) / 2;
        collection.box(specs, cbx, cby, 14, 14, 2, checked ? collection.tc("color-primary") : collection.tc("fill-color-blank"), checked ? collection.tc("color-primary") : collection.tc("border-color"), 1);
        if (checked) specs.push(collection.glyph("Check", cbx + 1, cby + 1, 12, collection.tc("color-white")));
      } else {
        var dataIndex = c - (showSelection ? 1 : 0);
        var val = rows[r][dataIndex] !== undefined ? rows[r][dataIndex] : "";
        var bAlign = allAligns[c];
        var bx = bAlign === "right" ? x + wcell - m.padX : (bAlign === "center" ? x + wcell / 2 : x + m.padX);
        if (val === "[tag:success]" || val === "[tag:warning]" || val === "[tag:danger]" || val === "[tag:info]" || val === "[tag:primary]") {
          var tp = val.slice(5, -1);
          var tagW = 58;
          collection.box(specs, bx, y + (m.rowH - 24) / 2, tagW, 24, collection.radius(0), collection.tc("color-" + tp + "-light-9"), collection.tc("color-" + tp + "-light-8"), 1);
          specs.push(collection.textSpec(tp.charAt(0).toUpperCase() + tp.slice(1), bx + tagW / 2, y + m.rowH / 2, collection.font(12, 500), collection.tc("color-" + tp), { anchor: "middle" }));
        } else {
          var bodyText = collection.fitText(val, bodyFont, Math.max(6, wcell - 2 * m.padX));
          specs.push(collection.textSpec(bodyText, bx, y + m.rowH / 2, bodyFont, collection.tc("text-color-regular"), { anchor: bAlign === "right" ? "end" : (bAlign === "center" ? "middle" : "start") }));
        }
      }
      x += wcell;
    }
    specs.push(collection.line(0, y + m.rowH - 0.5, box.w, y + m.rowH - 0.5, borderColor, 1));
    y += m.rowH;
  }
  var totalH = y;
  if (o.bordered) {
    specs.push(collection.rect(0.5, 0.5, Math.max(0, box.w - 1), Math.max(0, totalH - 1), 0, null, borderColor, 1));
    x = 0;
    for (c = 0; c < widths.length - 1; c++) {
      x += widths[c];
      specs.push(collection.line(x + 0.5, 0, x + 0.5, totalH, borderColor, 1));
    }
  }
  return collection.finish(collection.group(specs));
};

collection.apply = function (shape, values) {
  for (var name in values) {
    if (!Object.prototype.hasOwnProperty.call(values, name)) continue;
    var value = values[name];
    var def = shape.def && shape.def.propertyMap ? shape.def.propertyMap[name] : null;
    var type = def ? String(def.type || "") : "";
    if (type === "Enum") value = new Enum(String(value));
    else if (type === "Num") value = new Num(Number(value));
    else if (type === "Bool") value = !!value;
    else if (type === "Dimension" && value && typeof value === "object" && !(value instanceof Dimension)) value = new Dimension(Number(value.w), Number(value.h));
    shape.setProperty(name, value);
  }
};

collection.fitButtonWidth = function (shape) {
  var box = shape.getProperty("box");
  var label = collection.clean(shape.getProperty("label") ? shape.getProperty("label").value : "");
  var font = shape.getProperty("textFont");
  var size = shape.getProperty("size") ? shape.getProperty("size").value : (box.h >= 40 ? "large" : (box.h <= 24 ? "small" : "default"));
  var m = collection.buttonMetrics(size);
  var iconSize = shape.getProperty("iconSize") ? shape.getProperty("iconSize").value : m.icon;
  var gap = shape.getProperty("gap") ? shape.getProperty("gap").value : m.gap;
  var padX = shape.getProperty("paddingX") ? shape.getProperty("paddingX").value : m.padX;
  var textW = label.length ? collection.measureTextWidth(label, font) : 0;
  var lead = shape.getProperty("loading") ? !!shape.getProperty("loading").value : false;
  if (shape.getProperty("leadingIcon")) lead = lead || collection.hasImage(shape.getProperty("leadingIcon"));
  var trail = shape.getProperty("trailingIcon") ? collection.hasImage(shape.getProperty("trailingIcon")) : false;
  var parts = (textW > 0 ? 1 : 0) + (lead ? 1 : 0) + (trail ? 1 : 0);
  var content = textW + (lead ? iconSize : 0) + (trail ? iconSize : 0) + gap * Math.max(0, parts - 1);
  var width;
  if (shape.getProperty("circle")) width = box.h;
  else if (!textW && (lead || trail) && parts === 1) width = box.h;
  else width = Math.max(box.h, Math.ceil(content + 2 * padX));
  shape.setProperty("box", new Dimension(width, box.h));
};

collection.fitTagWidth = function (shape) {
  var box = shape.getProperty("box");
  var label = collection.clean(shape.getProperty("label") ? shape.getProperty("label").value : "");
  var size = shape.getProperty("size") ? shape.getProperty("size").value : "default";
  var pad = size === "large" ? 12 : (size === "small" ? 8 : 10);
  var gap = size === "large" ? 8 : (size === "small" ? 4 : 6);
  var iconSize = size === "large" ? 16 : (size === "small" ? 12 : 14);
  var lead = shape.getProperty("leadingIcon") && collection.hasImage(shape.getProperty("leadingIcon"));
  var close = shape.getProperty("closable") && !!shape.getProperty("closable").value;
  var w = Math.max(box.h, Math.ceil(pad + (lead ? iconSize + 5 : 0) + collection.measureTextWidth(label, collection.font(12, 500)) + (close ? gap + 12 : 0) + pad - 1));
  shape.setProperty("box", new Dimension(w, box.h));
};

collection.fitLinkWidth = function (shape) {
  var box = shape.getProperty("box");
  var label = collection.clean(shape.getProperty("label") ? shape.getProperty("label").value : "");
  var lead = shape.getProperty("leadingIcon") && collection.hasImage(shape.getProperty("leadingIcon"));
  var w = Math.max(20, Math.ceil((lead ? 19 : 0) + collection.measureTextWidth(label, collection.font(14, 500))));
  shape.setProperty("box", new Dimension(w, box.h));
};

collection.fitDialogHeight = function (shape) {
  var box = shape.getProperty("box");
  shape.setProperty("box", new Dimension(box.w, Math.ceil(collection.dialogHeight({
    box: box,
    body: shape.getProperty("body") ? shape.getProperty("body").value : "",
    showFooter: shape.getProperty("showFooter") ? !!shape.getProperty("showFooter").value : true
  }))));
};





