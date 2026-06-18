/* @ds-bundle: {"format":3,"namespace":"BrandEssenceDesignSystem_bfb85d","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"SpotImage","sourcePath":"components/brand/SpotImage.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"FloatingButton","sourcePath":"components/buttons/FloatingButton.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"6c7fab67c292","components/brand/SpotImage.jsx":"169b620634e2","components/buttons/Button.jsx":"f268c7194d67","components/buttons/FloatingButton.jsx":"2dfb3bcb3914","components/buttons/IconButton.jsx":"8c6a6620888b","components/core/Card.jsx":"3d579008dd53","components/core/Eyebrow.jsx":"16cd302df1b2","components/core/Tag.jsx":"0f8bb5c31e7e","ui_kits/website/Collaborations.jsx":"3e44cb858622","ui_kits/website/ContactDialog.jsx":"af5c7391e67c","ui_kits/website/CtaFooter.jsx":"46ba335346fd","ui_kits/website/Founder.jsx":"51a2f4554a60","ui_kits/website/Hero.jsx":"85f701fcb2e5","ui_kits/website/SiteNav.jsx":"94128ed404d8"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BrandEssenceDesignSystem_bfb85d = window.BrandEssenceDesignSystem_bfb85d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Brand Essence logotype.
 * A rounded geometric wordmark — "brand essence" — with a circular mark
 * echoing the logo's circle. This is the signature logotype; never set
 * headlines in this font.
 */
function Logo({
  variant = "ink",
  size = 24,
  showMark = true,
  wordmark = "essence",
  lead = "brand",
  style,
  ...rest
}) {
  const tones = {
    ink: {
      text: "var(--ink)",
      mark: "var(--essence-orange)"
    },
    paper: {
      text: "var(--paper)",
      mark: "var(--essence-orange)"
    },
    mono: {
      text: "currentColor",
      mark: "currentColor"
    }
  };
  const tone = tones[variant] || tones.ink;
  const markSize = Math.round(size * 0.62);
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: `${Math.round(size * 0.34)}px`,
      fontFamily: "var(--font-logo)",
      fontWeight: 700,
      fontSize: `${size}px`,
      lineHeight: 1,
      letterSpacing: "-0.01em",
      color: tone.text,
      userSelect: "none",
      ...style
    }
  }, rest), showMark && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: `${markSize}px`,
      height: `${markSize}px`,
      borderRadius: "50%",
      background: tone.mark,
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      opacity: 0.85
    }
  }, lead), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, " ", wordmark)));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/SpotImage.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SpotImage — the Brand Essence photography treatment.
 * The image arrives true black & white; on first scroll-into-view the
 * orange "essence" floods in (grayscale → full colour over ~600ms).
 * Source photos must already carry exactly ONE element in #D74D28.
 * Respects prefers-reduced-motion (shows revealed immediately).
 *
 * With no `src` it renders an editorial placeholder block with a single
 * orange accent shape, so layouts read correctly before real photos land.
 */
function SpotImage({
  src,
  alt = "",
  ratio = "4 / 5",
  radius = "var(--radius-md)",
  credit,
  reveal = true,
  accent = "corner",
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(!reveal);
  React.useEffect(() => {
    if (!reveal) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      });
    }, {
      threshold: 0.35
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reveal]);
  const accentPos = {
    corner: {
      right: "8%",
      bottom: "10%",
      width: "34%",
      height: "30%"
    },
    center: {
      left: "50%",
      top: "50%",
      width: "26%",
      height: "26%",
      transform: "translate(-50%,-50%)"
    },
    side: {
      left: "10%",
      top: "22%",
      width: "22%",
      height: "52%"
    }
  }[accent] || {};
  return /*#__PURE__*/React.createElement("figure", _extends({
    ref: ref,
    style: {
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: ratio,
      borderRadius: radius,
      overflow: "hidden",
      background: "linear-gradient(135deg, var(--grey-700), var(--grey-300))"
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      filter: shown ? "grayscale(0)" : "grayscale(1)",
      transition: "filter var(--duration-reveal) var(--ease-standard)"
    }
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 14px, rgba(0,0,0,0.05) 14px 28px)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      ...accentPos,
      borderRadius: accent === "corner" ? "var(--radius-sm)" : "var(--radius-pill)",
      background: shown ? "var(--essence-orange)" : "var(--grey-500)",
      transition: "background var(--duration-reveal) var(--ease-standard)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: "12px",
      top: "12px",
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.82)"
    }
  }, alt || "B&W image"))), credit && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-caption)",
      color: "var(--caption-grey)",
      letterSpacing: "0.04em"
    }
  }, credit));
}
Object.assign(__ds_scope, { SpotImage });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SpotImage.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — fully rounded pill control.
 * Primary = orange fill / white text. Secondary = ink outline.
 * Ghost = quiet text. Hover lifts subtly; focus shows an orange ring.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  onInk = false,
  iconBefore,
  iconAfter,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const sizes = {
    sm: {
      padding: "8px 18px",
      fontSize: "0.875rem"
    },
    md: {
      padding: "12px 26px",
      fontSize: "1rem"
    },
    lg: {
      padding: "16px 34px",
      fontSize: "1.0625rem"
    }
  };
  const palettes = {
    primary: {
      base: {
        background: "var(--essence-orange)",
        color: "var(--paper)",
        border: "1px solid var(--essence-orange)"
      },
      hover: {
        background: "var(--signal-orange)",
        borderColor: "var(--signal-orange)"
      }
    },
    secondary: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
        border: `1px solid ${onInk ? "rgba(255,255,255,0.4)" : "var(--ink)"}`
      },
      hover: onInk ? {
        background: "rgba(255,255,255,0.08)"
      } : {
        background: "var(--ink)",
        color: "var(--paper)"
      }
    },
    ghost: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
        border: "1px solid transparent"
      },
      hover: {
        color: "var(--essence-orange)"
      }
    }
  };
  const p = palettes[variant] || palettes.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-2)",
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      lineHeight: 1,
      borderRadius: "var(--radius-pill)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      transform: hover && !disabled ? "translateY(-1px)" : "none",
      boxShadow: focus ? "var(--focus-shadow)" : "none",
      transition: "background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
      ...sizes[size],
      ...p.base,
      ...(hover && !disabled ? p.hover : null),
      ...style
    }
  }, rest), iconBefore, children, iconAfter);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/FloatingButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FloatingButton — the circular white control with a soft shadow,
 * echoing the logo's circle (the mockup's back-arrow / back-to-top).
 * Floats fixed bottom-right by default.
 */
function FloatingButton({
  children = "↑",
  "aria-label": ariaLabel = "Back to top",
  fixed = true,
  size = 56,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      position: fixed ? "fixed" : "relative",
      right: fixed ? "var(--space-8)" : undefined,
      bottom: fixed ? "var(--space-8)" : undefined,
      width: size,
      height: size,
      borderRadius: "50%",
      border: "none",
      background: "var(--paper)",
      color: hover ? "var(--essence-orange)" : "var(--ink)",
      fontSize: size * 0.36,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: focus ? "var(--shadow-float), var(--focus-shadow)" : "var(--shadow-float)",
      transform: hover ? "translateY(-2px)" : "none",
      transition: "transform var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
      zIndex: 50,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { FloatingButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/FloatingButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — a square-ish rounded control carrying a single glyph/icon.
 * Quiet by default; primary fills orange. Always pass an aria-label.
 */
function IconButton({
  children,
  variant = "ghost",
  size = "md",
  onInk = false,
  disabled = false,
  "aria-label": ariaLabel,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const dims = {
    sm: 36,
    md: 44,
    lg: 52
  }[size] || 44;
  const palettes = {
    primary: {
      base: {
        background: "var(--essence-orange)",
        color: "var(--paper)"
      },
      hover: {
        background: "var(--signal-orange)"
      }
    },
    outline: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
        border: `1px solid ${onInk ? "rgba(255,255,255,0.4)" : "var(--hairline)"}`
      },
      hover: {
        borderColor: "var(--essence-orange)",
        color: "var(--essence-orange)"
      }
    },
    ghost: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)"
      },
      hover: {
        color: "var(--essence-orange)"
      }
    }
  };
  const p = palettes[variant] || palettes.ghost;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: dims,
      height: dims,
      borderRadius: "var(--radius-pill)",
      border: "1px solid transparent",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      fontSize: dims * 0.42,
      boxShadow: focus ? "var(--focus-shadow)" : "none",
      transition: "background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
      ...p.base,
      ...(hover && !disabled ? p.hover : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — an editorial surface with a hairline edge and soft shadow.
 * Clean and quiet; rounded with --radius-md, never a coloured border.
 */
function Card({
  children,
  padded = true,
  hover = false,
  style,
  ...rest
}) {
  const [lift, setLift] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => hover && setLift(true),
    onMouseLeave: () => hover && setLift(false),
    style: {
      background: "var(--surface-card)",
      border: "var(--border-hairline-rule)",
      borderRadius: "var(--radius-md)",
      boxShadow: lift ? "var(--shadow-lift)" : "var(--shadow-sm)",
      padding: padded ? "var(--space-6)" : 0,
      transform: lift ? "translateY(-2px)" : "none",
      transition: "box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)",
      overflow: "hidden",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow — mono, tracked, caption-grey label with a short orange tick.
 * Used above section openers and to label collaborators like exhibition plates.
 */
function Eyebrow({
  children,
  tick = true,
  tone = "default",
  style,
  ...rest
}) {
  const color = tone === "onInk" ? "var(--grey-300)" : "var(--caption-grey)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-3)",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-caption)",
      letterSpacing: "var(--tracking-eyebrow)",
      textTransform: "uppercase",
      color,
      ...style
    }
  }, rest), tick && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "22px",
      height: "2px",
      background: "var(--essence-orange)",
      flex: "none"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — a small rounded pill label (company tag, category).
 * Quiet by default; `accent` fills it orange for the rare emphasis.
 */
function Tag({
  children,
  variant = "outline",
  style,
  ...rest
}) {
  const variants = {
    outline: {
      background: "transparent",
      color: "var(--ink)",
      border: "1px solid var(--hairline)"
    },
    solid: {
      background: "var(--ink)",
      color: "var(--paper)",
      border: "1px solid var(--ink)"
    },
    accent: {
      background: "var(--essence-orange)",
      color: "var(--paper)",
      border: "1px solid var(--essence-orange)"
    },
    ghost: {
      background: "var(--grey-100)",
      color: "var(--text-muted)",
      border: "1px solid transparent"
    }
  };
  const v = variants[variant] || variants.outline;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "4px 12px",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-caption)",
      letterSpacing: "0.04em",
      lineHeight: 1.4,
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Collaborations.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// CollaborationBlock — large B&W image (with reveal) + mono eyebrow + display name
// + role line + note. Alternates image-left / image-right down the page.
function CollaborationBlock({
  company,
  name,
  line,
  tag,
  flip,
  accent
}) {
  const {
    Eyebrow,
    SpotImage,
    Tag
  } = window.BrandEssenceDesignSystem_bfb85d;
  const image = /*#__PURE__*/React.createElement(SpotImage, {
    alt: name,
    accent: accent || "corner",
    ratio: "5 / 4",
    credit: `Collaboration — ${company}`
  });
  const text = /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      maxWidth: "44ch"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, `Collaboration — ${company}`), /*#__PURE__*/React.createElement("h3", {
    className: "display-l"
  }, name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-body-lg)",
      color: "var(--text-body)",
      textWrap: "pretty"
    }
  }, line), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, null, tag)));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
      gap: "var(--space-12)",
      alignItems: "center"
    }
  }, flip ? /*#__PURE__*/React.createElement(React.Fragment, null, text, image) : /*#__PURE__*/React.createElement(React.Fragment, null, image, text));
}

// Collaborations — three peer associations, alternating sides (no 01/02/03 ranking).
function Collaborations() {
  const {
    Eyebrow
  } = window.BrandEssenceDesignSystem_bfb85d;
  const blocks = [{
    company: "Kochi Metro Rail",
    name: "E. Sreedharan",
    line: "“The Metro Man of India.” A visionary we've been privileged to work with.",
    tag: "Kochi Metro Rail Limited",
    accent: "side"
  }, {
    company: "V-Guard",
    name: "Kochouseph Chittilappilly",
    line: "Founder, V-Guard Industries — who built a trusted name in electrical & home solutions.",
    tag: "V-Guard Industries",
    accent: "corner"
  }, {
    company: "Synthite",
    name: "Synthite Industries",
    line: "We added aesthetics to the world of aromas and colours. South India's leader in spice extracts, oils & natural colours.",
    tag: "Synthite Industries",
    accent: "center"
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "collaborations",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-16)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      maxWidth: "40ch"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Trusted by"), /*#__PURE__*/React.createElement("h2", {
    className: "display-l"
  }, "The people and companies we've helped ", /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, "stand out"), ".")), blocks.map((b, i) => /*#__PURE__*/React.createElement(CollaborationBlock, _extends({
    key: b.name
  }, b, {
    flip: i % 2 === 1
  })))));
}
window.CollaborationBlock = CollaborationBlock;
window.Collaborations = Collaborations;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Collaborations.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactDialog.jsx
try { (() => {
// ContactDialog — the "Start a project" action. A quiet editorial modal.
function ContactDialog({
  open,
  onClose
}) {
  const {
    Button,
    IconButton,
    Eyebrow
  } = window.BrandEssenceDesignSystem_bfb85d;
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    if (open) setSent(false);
  }, [open]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Start a project",
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 60,
      background: "var(--scrim-ink)",
      backdropFilter: "blur(3px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "var(--gutter)",
      animation: "be-fade var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: "var(--paper)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-lift)",
      width: "min(520px, 100%)",
      padding: "var(--space-8)",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "var(--space-4)",
      right: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    "aria-label": "Close",
    onClick: onClose
  }, "\u2715")), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      paddingBlock: "var(--space-6)",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tick: false,
    style: {
      justifyContent: "center"
    }
  }, "Message received"), /*#__PURE__*/React.createElement("h3", {
    className: "display-l",
    style: {
      fontSize: "2rem"
    }
  }, "Thank you."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--text-muted)"
    }
  }, "We'll be in touch within two working days."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: onClose
  }, "Close"))) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Start a project"), /*#__PURE__*/React.createElement("h3", {
    className: "display-l",
    style: {
      fontSize: "2rem"
    }
  }, "Let's make you ", /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, "stand out"), "."), /*#__PURE__*/React.createElement(Field, {
    label: "Name",
    placeholder: "Your name"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Email",
    placeholder: "you@company.com",
    type: "email"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "About the project",
    placeholder: "A line or two\u2026",
    textarea: true
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    iconAfter: /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true"
    }, "\u2192")
  }, "Send enquiry"))));
}
function Field({
  label,
  placeholder,
  type = "text",
  textarea
}) {
  const base = {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-body-sm)",
    color: "var(--ink)",
    background: "var(--paper)",
    border: "var(--border-hairline-rule)",
    borderRadius: "var(--radius-md)",
    padding: "12px 14px",
    width: "100%",
    outline: "none"
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-caption)",
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      color: "var(--caption-grey)"
    }
  }, label), textarea ? /*#__PURE__*/React.createElement("textarea", {
    rows: 3,
    placeholder: placeholder,
    style: {
      ...base,
      resize: "vertical"
    }
  }) : /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    style: base
  }));
}
window.ContactDialog = ContactDialog;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactDialog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CtaFooter.jsx
try { (() => {
// CtaFooter — big closing line + primary CTA, then the footer.
function CtaFooter({
  onStart
}) {
  const {
    Eyebrow,
    Button,
    Logo
  } = window.BrandEssenceDesignSystem_bfb85d;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    id: "cta",
    className: "section",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Start a project"), /*#__PURE__*/React.createElement("h2", {
    className: "display-xl",
    style: {
      maxWidth: "18ch"
    }
  }, "Let's begin the journey of success, ", /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, "together"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      marginTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onStart,
    iconAfter: /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true"
    }, "\u2192")
  }, "Start a project"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    onClick: onStart
  }, "hello@brandessence.global")))), /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--ink)",
      color: "var(--grey-300)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-6)",
      justifyContent: "space-between",
      alignItems: "center",
      paddingBlock: "var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "paper",
    size: 24
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-caption)",
      letterSpacing: "0.06em",
      color: "var(--grey-500)"
    }
  }, "We craft brands that stand out.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-8)",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-caption)",
      letterSpacing: "0.04em"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#cta",
    style: {
      color: "var(--grey-300)",
      textDecoration: "none"
    }
  }, "Instagram"), /*#__PURE__*/React.createElement("a", {
    href: "#cta",
    style: {
      color: "var(--grey-300)",
      textDecoration: "none"
    }
  }, "LinkedIn"), /*#__PURE__*/React.createElement("a", {
    href: "#cta",
    style: {
      color: "var(--grey-300)",
      textDecoration: "none"
    }
  }, "Contact"))), /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      borderTop: "1px solid rgba(255,255,255,0.08)",
      paddingBlock: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      color: "var(--grey-500)"
    }
  }, "\xA9 2026 Brand Essence Global \xB7 Kochi, India"))));
}
window.CtaFooter = CtaFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CtaFooter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Founder.jsx
try { (() => {
// Founder — distinct from the collaboration rhythm. Set on Ink to signal
// "the person behind the studio." Large orange "25" figure.
function Founder() {
  const {
    Eyebrow,
    SpotImage
  } = window.BrandEssenceDesignSystem_bfb85d;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink)",
      color: "var(--text-on-ink)"
    },
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,0.8fr) minmax(0,1fr)",
      gap: "var(--space-12)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(SpotImage, {
    alt: "Prasad Yogi, CEO",
    accent: "side",
    ratio: "4 / 5",
    credit: "Prasad Yogi \u2014 Brand Essence Global"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "onInk"
  }, "The Founder"), /*#__PURE__*/React.createElement("h2", {
    className: "display-l",
    style: {
      color: "var(--paper)"
    }
  }, "Prasad Yogi"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-body-lg)",
      color: "var(--grey-300)"
    }
  }, "CEO, Brand Essence Global \u2014 leading with vision, creating with impact."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--space-4)",
      marginTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "clamp(4rem, 9vw, 7rem)",
      lineHeight: 0.9,
      color: "var(--signal-orange)",
      letterSpacing: "-0.03em"
    }
  }, "25"), /*#__PURE__*/React.createElement("span", {
    style: {
      maxWidth: "22ch",
      color: "var(--grey-300)",
      fontSize: "var(--text-body-md)"
    }
  }, "years of expertise across photography, hospitality and branding.")))));
}
window.Founder = Founder;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Founder.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
// Hero — full viewport. Large statement with one word in orange + editorial B&W image.
function Hero({
  onStart
}) {
  const {
    Eyebrow,
    SpotImage,
    Button
  } = window.BrandEssenceDesignSystem_bfb85d;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      paddingTop: 76
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.85fr)",
      gap: "var(--space-12)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "We craft brands that stand out"), /*#__PURE__*/React.createElement("h1", {
    className: "display-xl"
  }, "We serve clients who value their customers \u2014 because", " ", /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, "trust"), " is everything."), /*#__PURE__*/React.createElement("p", {
    className: "lead",
    style: {
      maxWidth: "46ch"
    }
  }, "Brand Essence Global \u2014 a photographer-led studio crafting brands with vision, clarity and impact."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      marginTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: onStart,
    iconAfter: /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true"
    }, "\u2192")
  }, "Start a project"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary",
    onClick: () => window.scrollToId("collaborations")
  }, "See our work"))), /*#__PURE__*/React.createElement(SpotImage, {
    alt: "Editorial portrait",
    accent: "center",
    ratio: "4 / 5",
    credit: "The Essence reveal \u2014 one element in orange"
  })));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteNav.jsx
try { (() => {
// SiteNav — minimal: logo left, single CTA right.
// Transparent over the hero; gains a white background on scroll.
function SiteNav({
  onStart
}) {
  const {
    Logo,
    Button
  } = window.BrandEssenceDesignSystem_bfb85d;
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 40,
      background: scrolled ? "var(--paper)" : "transparent",
      borderBottom: scrolled ? "var(--border-hairline-rule)" : "1px solid transparent",
      transition: "background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: 76
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "ink",
    size: 24
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: onStart,
    iconAfter: /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true"
    }, "\u2192")
  }, "Start a project")));
}
window.SiteNav = SiteNav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteNav.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.SpotImage = __ds_scope.SpotImage;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.FloatingButton = __ds_scope.FloatingButton;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Tag = __ds_scope.Tag;

})();
