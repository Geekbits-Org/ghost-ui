// Map common text and spacing decisions to the same roles in every generated
// stylesheet. Keep a literal fallback for themes installed before these tokens.
const { token } = require('./component-defaults');
const sizes = {
  '11px': 'text-label', '11.5px': 'text-label', '12px': 'text-label', '12.5px': 'text-meta',
  '13px': 'text-meta', '13.5px': 'text-small', '14px': 'text-small',
  '14.5px': 'text-compact', '15px': 'text-compact', '15.5px': 'text-body', '16px': 'text-body'
};
const weights = {400:'regular', 500:'medium', 600:'semibold', 650:'strong', 700:'bold', 800:'heavy'};
const spacing = {4:1, 8:2, 12:3, 16:4, 20:5, 24:6, 28:7, 32:8, 40:10, 48:12, 56:14, 64:16};

// Only transform complete literal declarations. Leave SVG dimensions, borders,
// icon positioning, media conditions, calculations and existing var() calls alone.
function sharedStyles(css) {
  return css.replace(/(^|[;{])(\s*)([a-z-]+)\s*:\s*([^;{}]+?)(?=\s*[;}])/gm, (all, start, ws, prop, value) => {
    let next;
    // The installed scale controls rhythm. On a theme without the new
    // tokens preserve the original value, including fractional pixel sizes.
    if (prop === 'font-size' && sizes[value]) next = 'var(--ghcn-' + sizes[value] + ', ' + value + ')';
    if (prop === 'font-weight' && weights[value]) next = token('weight-' + weights[value]);
    if (prop === 'line-height' && ['1.4','1.5','1.6'].includes(value)) {
      next = token({'1.4':'leading-compact', '1.5':'leading-body', '1.6':'leading-relaxed'}[value]);
    }
    if (/^(?:(?:row-|column-)?gap|(?:margin|padding)(?:-block|-inline)?(?:-start|-end|-top|-bottom|-left|-right)?)$/.test(prop)
        && /^(?:(?:\d+px|0|auto)\s*)+$/.test(value)) {
      next = value.replace(/\b(\d+)px\b/g, (size, px) => spacing[px] ? token('space-' + spacing[px]) : size);
    }
    return next && next !== value ? start + ws + prop + ': ' + next : all;
  });
}

module.exports = { sharedStyles };
