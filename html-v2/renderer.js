(function () {
  const data = window.PENCIL_NODE_RESTORE_DATA;
  const nodes = data.nodes || {};
  const variables = Object.fromEntries(
    Object.entries(data.variables || {}).map(([key, spec]) => [key, spec.value])
  );

  const iconPaths = {
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    "arrow-right-left": '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    "badge-check": '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.78 4.78 4 4 0 0 1-6.74 0 4 4 0 0 1-4.78-4.78 4 4 0 0 1 0-6.75Z"/><path d="m9 12 2 2 4-4"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    "circle-dashed": '<path d="M10.1 2.18a10 10 0 0 1 3.8 0"/><path d="M17.6 3.72a10 10 0 0 1 2.68 2.68"/><path d="M21.82 10.1a10 10 0 0 1 0 3.8"/><path d="M20.28 17.6a10 10 0 0 1-2.68 2.68"/><path d="M13.9 21.82a10 10 0 0 1-3.8 0"/><path d="M6.4 20.28a10 10 0 0 1-2.68-2.68"/><path d="M2.18 13.9a10 10 0 0 1 0-3.8"/><path d="M3.72 6.4A10 10 0 0 1 6.4 3.72"/>',
    "file-check": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    "file-output": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M10 15h6"/><path d="m13 12 3 3-3 3"/>',
    "file-search": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7"/><path d="M14 2v6h6"/><circle cx="15" cy="15" r="3"/><path d="m17.5 17.5 3.5 3.5"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    "lock-keyhole": '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/>',
    "package-check": '<path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><path d="M3.29 7 12 12l8.71-5"/><path d="M12 22V12"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-4 2 3 5 4 7 4h2"/>',
    signature: '<path d="m21 17-2 2-2-2"/><path d="M19 19V5"/><path d="M7 17c3-7 4-7 5-7s.5 3 1 5c.5 2 2.5 2 4 2"/><path d="M3 21c3-1 6-1 9-1"/>',
    square: '<rect width="18" height="18" x="3" y="3" rx="2"/>',
    "square-check": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
    timer: '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
    "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H3v14h2"/><path d="M15 18H9"/><path d="M19 18h2v-5l-3-5h-4"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function variable(value) {
    if (typeof value === "string" && value.startsWith("$")) {
      return variables[value.slice(1)] || value;
    }
    return value;
  }

  function px(value) {
    return typeof value === "number" ? `${value}px` : value;
  }

  function sizingKeyword(value, name) {
    return typeof value === "string" && value.startsWith(name);
  }

  function cssSize(value) {
    if (value == null) return null;
    if (typeof value === "number") return `${value}px`;
    if (sizingKeyword(value, "fill_container")) return null;
    if (sizingKeyword(value, "fit_content")) return "fit-content";
    return value;
  }

  function effectiveLayout(node) {
    if (node.layout === "horizontal" || node.layout === "vertical") return node.layout;
    if (node.layout === "none") return null;
    const children = (node.children || []).filter(enabled);
    if (children.length && children.every((child) => child.x == null && child.y == null)) return "horizontal";
    return null;
  }

  function cssAlign(value) {
    if (value === "center") return "center";
    if (value === "end") return "flex-end";
    if (value === "space_between") return "space-between";
    if (value === "space_around") return "space-around";
    return "flex-start";
  }

  function paddingCss(value) {
    value = variable(value);
    if (value == null) return null;
    if (!Array.isArray(value)) return px(value);
    if (value.length === 2) return `${px(value[1])} ${px(value[0])}`;
    if (value.length === 4) return value.map(px).join(" ");
    return null;
  }

  function make(node, className) {
    const el = document.createElement("div");
    el.className = `pen-node ${className || ""}`.trim();
    el.dataset.nodeId = node.id || "";
    el.dataset.nodeName = node.name || "";
    return el;
  }

  function enabled(node) {
    return node.enabled !== false;
  }

  function hexToRgba(hex) {
    if (typeof hex !== "string" || !hex.startsWith("#")) return hex;
    let h = hex.slice(1);
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    if (h.length === 6) return `#${h}`;
    if (h.length === 8) {
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      const a = parseInt(h.slice(6, 8), 16) / 255;
      return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(4))})`;
    }
    return hex;
  }

  function color(value) {
    return hexToRgba(variable(value));
  }

  function imageUrl(url) {
    if (!url) return "";
    if (url.includes("photo-1545289883-61015a0c0d4e")) return "assets/photo-1545289883-61015a0c0d4e.jpg";
    if (url.includes("photo-1683119926882-407840fccb56")) return "assets/photo-1683119926882-407840fccb56.jpg";
    if (url.includes("photo-1741655262435-4890ab9918fa")) return "assets/photo-1741655262435-4890ab9918fa.jpg";
    if (url.includes("generated-1778379618283")) return "assets/generated-1778379618283.png";
    if (url.startsWith("./images/")) return `assets/${url.split("/").pop()}`;
    if (url.startsWith("images/")) return `assets/${url.split("/").pop()}`;
    if (url.startsWith("pixel_restore_assets/")) return `assets/${url.split("/").pop()}`;
    return url;
  }

  function gradientCss(fill) {
    const stops = (fill.colors || []).map((stop) => `${color(stop.color)} ${(stop.position || 0) * 100}%`).join(", ");
    if (fill.gradientType === "radial") return `radial-gradient(circle, ${stops})`;
    const deg = typeof fill.rotation === "number" ? fill.rotation + 180 : 180;
    return `linear-gradient(${deg}deg, ${stops})`;
  }

  function fillCss(fill) {
    fill = variable(fill);
    if (!fill) return null;
    if (Array.isArray(fill)) {
      const layers = fill.map(fillCss).filter(Boolean);
      return layers.length ? layers.join(", ") : null;
    }
    if (typeof fill === "string") return color(fill);
    if (fill.type === "color") return color(fill.color);
    if (fill.type === "gradient") return gradientCss(fill);
    if (fill.type === "image") return `url("${imageUrl(fill.url)}")`;
    return null;
  }

  function setBox(el, node, positioned = true) {
    if (positioned) {
      el.style.left = px(node.x || 0);
      el.style.top = px(node.y || 0);
    }
    const width = cssSize(node.width);
    const height = cssSize(node.height);
    if (width != null) el.style.width = width;
    if (height != null) el.style.height = height;
    if (node.opacity != null) el.style.opacity = node.opacity;
    if (node.rotation != null) {
      el.style.transformOrigin = "0 0";
      el.style.transform = `rotate(${-node.rotation}deg)`;
    }
  }

  function cornerRadius(value) {
    value = variable(value);
    if (Array.isArray(value)) return value.map(px).join(" ");
    return px(value);
  }

  function applyFill(el, node) {
    const fill = node.fill;
    if (!fill) return;
    const css = fillCss(fill);
    if (!css) return;
    const first = Array.isArray(fill) ? fill[0] : fill;
    if (first && typeof first === "object" && first.type === "image") {
      el.style.backgroundImage = css;
      el.style.backgroundRepeat = "no-repeat";
      el.style.backgroundPosition = "center";
      el.style.backgroundSize = first.mode === "fit" ? "contain" : first.mode === "stretch" ? "100% 100%" : "cover";
    } else {
      el.style.background = css;
    }
  }

  function applyStroke(el, node) {
    const stroke = node.stroke;
    if (!stroke || !stroke.fill) return;
    const thickness = typeof stroke.thickness === "object" ? 1 : variable(stroke.thickness || 1);
    el.style.border = `${thickness}px solid ${color(stroke.fill)}`;
  }

  function applyEffect(el, node) {
    const effects = Array.isArray(node.effect) ? node.effect : [node.effect].filter(Boolean);
    const shadows = [];
    for (const effect of effects) {
      if (!effect || effect.enabled === false) continue;
      if (effect.type === "shadow") {
        const inset = effect.shadowType === "inner" ? "inset " : "";
        const x = effect.offset?.x || 0;
        const y = effect.offset?.y || 0;
        shadows.push(`${inset}${x}px ${y}px ${effect.blur || 0}px ${effect.spread || 0}px ${color(effect.color || "#000000")}`);
      }
    }
    if (shadows.length) el.style.boxShadow = shadows.join(", ");
  }

  function applyShape(el, node) {
    setBox(el, node);
    applyFill(el, node);
    applyStroke(el, node);
    applyEffect(el, node);
    if (node.cornerRadius != null) el.style.borderRadius = cornerRadius(node.cornerRadius);
    if (node.clip) el.style.overflow = "hidden";
  }

  function applyFlexLayout(el, node, childPairs) {
    const layout = effectiveLayout(node);
    if (!layout) return;
    el.style.display = "flex";
    el.style.flexDirection = layout === "vertical" ? "column" : "row";
    el.style.gap = px(variable(node.gap || 0));
    el.style.justifyContent = cssAlign(node.justifyContent);
    el.style.alignItems = cssAlign(node.alignItems);
    const padding = paddingCss(node.padding);
    if (padding) el.style.padding = padding;

    for (const { node: child, el: childEl } of childPairs) {
      childEl.style.position = "relative";
      childEl.style.left = "auto";
      childEl.style.top = "auto";
      childEl.style.flex = "0 0 auto";
      if (layout === "horizontal") {
        if (sizingKeyword(child.width, "fill_container")) {
          childEl.style.flex = "1 1 0";
          childEl.style.width = "0px";
        }
        if (sizingKeyword(child.height, "fill_container")) childEl.style.height = "100%";
      } else {
        if (sizingKeyword(child.width, "fill_container")) childEl.style.width = "100%";
        if (sizingKeyword(child.height, "fill_container")) {
          childEl.style.flex = "1 1 0";
          childEl.style.height = "0px";
        }
      }
    }
  }

  function mergeNode(base, patch) {
    const children = base.children;
    Object.assign(base, patch);
    if (children && !patch.children) base.children = children;
    return base;
  }

  function applyDescendants(node, descendants) {
    const patch = descendants && descendants[node.id];
    if (patch) mergeNode(node, patch);
    for (const child of node.children || []) applyDescendants(child, descendants);
  }

  function renderText(node) {
    const el = make(node, "pen-text");
    el.textContent = node.content || "";
    setBox(el, node);
    el.style.color = color(node.fill || "#ffffff");
    el.style.fontFamily = `"${variable(node.fontFamily || "PingFang SC")}", "Microsoft YaHei", sans-serif`;
    el.style.fontSize = px(variable(node.fontSize || 12));
    el.style.fontWeight = variable(node.fontWeight || "400");
    el.style.fontStyle = variable(node.fontStyle || "normal");
    el.style.lineHeight = String(variable(node.lineHeight || 1.25));
    if (node.letterSpacing != null) el.style.letterSpacing = px(variable(node.letterSpacing));
    if (node.textAlign) el.style.textAlign = node.textAlign;
    if (node.textGrowth === "auto" || node.width == null) {
      el.style.width = "max-content";
      el.style.whiteSpace = "nowrap";
    }
    if (node.textAlignVertical === "middle" || node.textAlign === "center") {
      el.style.display = "flex";
      if (node.textAlignVertical === "middle") el.style.alignItems = "center";
      if (node.textAlign === "center") el.style.justifyContent = "center";
    }
    return el;
  }

  function renderLine(node) {
    const el = make(node, "pen-line");
    setBox(el, node);
    const stroke = node.stroke || {};
    const thickness = typeof stroke.thickness === "object" ? 1 : variable(stroke.thickness || 1);
    const strokeColor = color(stroke.fill || "#ffffff");
    if ((node.height || 0) === 0) {
      el.style.height = "0";
      el.style.borderTop = `${thickness}px solid ${strokeColor}`;
    } else if ((node.width || 0) === 0) {
      el.style.width = "0";
      el.style.borderLeft = `${thickness}px solid ${strokeColor}`;
    } else {
      const len = Math.hypot(node.width, node.height);
      const angle = Math.atan2(node.height, node.width) * 180 / Math.PI;
      el.style.width = `${len}px`;
      el.style.height = "0";
      el.style.borderTop = `${thickness}px solid ${strokeColor}`;
      el.style.transformOrigin = "0 0";
      el.style.transform = `rotate(${angle}deg)`;
    }
    return el;
  }

  function renderEllipse(node) {
    const el = make(node, "pen-ellipse");
    applyShape(el, node);
    el.style.borderRadius = "9999px";
    if (node.innerRadius != null) {
      el.style.background = "transparent";
      const stroke = node.stroke || {};
      const thickness = stroke.thickness || Math.round((node.width || 0) * (1 - node.innerRadius) / 2);
      el.style.border = `${thickness}px solid ${color(stroke.fill || node.fill || "#ffffff")}`;
    }
    return el;
  }

  function renderPath(node) {
    const wrap = make(node, "pen-path");
    setBox(wrap, node);
    const viewBox = node.viewBox || [0, 0, node.width || 1, node.height || 1];
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "pen-svg");
    svg.setAttribute("viewBox", viewBox.join(" "));
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("preserveAspectRatio", "none");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", node.geometry || "");
    path.setAttribute("fill", fillCss(node.fill) || "none");
    if (node.fillRule) path.setAttribute("fill-rule", node.fillRule);
    if (node.stroke) {
      path.setAttribute("stroke", color(node.stroke.fill || "#ffffff"));
      path.setAttribute("stroke-width", node.stroke.thickness || 1);
      path.setAttribute("stroke-linejoin", node.stroke.join || "miter");
      path.setAttribute("stroke-linecap", node.stroke.cap || "butt");
    }
    svg.appendChild(path);
    wrap.appendChild(svg);
    applyEffect(wrap, node);
    return wrap;
  }

  function renderIcon(node) {
    const el = make(node, "pen-icon");
    setBox(el, node);
    el.style.color = color(node.fill || "#ffffff");
    const paths = iconPaths[node.iconFontName] || iconPaths.square;
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
    return el;
  }

  function renderRef(node) {
    const target = nodes[node.ref];
    const wrapper = make(node, "pen-ref");
    setBox(wrapper, node);
    if (!target) return wrapper;
    const expanded = clone(target);
    applyDescendants(expanded, node.descendants || {});
    for (const child of expanded.children || []) {
      const childEl = renderNode(child);
      if (childEl) wrapper.appendChild(childEl);
    }
    return wrapper;
  }

  function renderFrame(node, rootPositioned = true) {
    const el = make(node, `pen-${node.type}`);
    setBox(el, node, rootPositioned);
    applyFill(el, node);
    applyStroke(el, node);
    applyEffect(el, node);
    if (node.cornerRadius != null) el.style.borderRadius = cornerRadius(node.cornerRadius);
    if (node.clip) el.style.overflow = "hidden";
    const childPairs = [];
    for (const child of node.children || []) {
      const childEl = renderNode(child);
      if (childEl) {
        el.appendChild(childEl);
        childPairs.push({ node: child, el: childEl });
      }
    }
    applyFlexLayout(el, node, childPairs);
    return el;
  }

  function renderNode(node) {
    if (!node || !enabled(node)) return null;
    if (node.type === "ref") return renderRef(node);
    if (node.type === "text") return renderText(node);
    if (node.type === "line") return renderLine(node);
    if (node.type === "ellipse") return renderEllipse(node);
    if (node.type === "path") return renderPath(node);
    if (node.type === "icon_font") return renderIcon(node);
    if (node.type === "frame" || node.type === "rectangle") return renderFrame(node);
    return null;
  }

  function renderRoot(id) {
    const node = nodes[id];
    const root = document.createElement("section");
    root.className = "restore-root";
    root.dataset.nodeId = id;
    root.style.width = px(node?.width || 1920);
    root.style.height = px(node?.height || 1080);
    if (!node) return root;
    const content = node.type === "frame" || node.type === "rectangle" ? renderFrame(node, false) : renderNode(node);
    if (content) {
      content.style.left = "0px";
      content.style.top = "0px";
      root.appendChild(content);
    }
    return root;
  }

  function mountCapture(id) {
    const node = nodes[id];
    document.body.className = "capture";
    document.documentElement.style.setProperty("--capture-w", px(node?.width || 1920));
    document.documentElement.style.setProperty("--capture-h", px(node?.height || 1080));
    document.body.appendChild(renderRoot(id));
  }

  function mountGallery() {
    document.body.className = "gallery";
    const topbar = document.createElement("header");
    topbar.className = "topbar";
    topbar.innerHTML = `<div><h1>Node IDs 1:1 HTML Restore</h1><p>DOM/CSS/SVG rendering from .pen nodes. No exported page screenshots are embedded.</p></div><a href="?node=${data.renderIds[0]}">打开首个节点捕获页</a>`;
    document.body.appendChild(topbar);
    const list = document.createElement("main");
    list.className = "gallery-list";
    for (const id of data.renderIds) {
      const node = nodes[id];
      if (!node) continue;
      const card = document.createElement("section");
      card.className = "node-card";
      card.style.setProperty("--node-w", px(node.width || 1920));
      const bar = document.createElement("div");
      bar.className = "node-bar";
      bar.innerHTML = `<span>${id} / ${node.type} / ${node.name || ""} / ${node.width || "auto"}×${node.height || "auto"}</span><a href="?node=${id}">1:1 捕获页</a>`;
      card.appendChild(bar);
      card.appendChild(renderRoot(id));
      list.appendChild(card);
    }
    document.body.appendChild(list);
  }

  const params = new URLSearchParams(location.search);
  const requested = params.get("node");
  if (requested) mountCapture(requested);
  else mountGallery();
})();
