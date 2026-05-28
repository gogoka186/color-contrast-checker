/**
 * Color Contrast Checker - WCAG 2.1 compliance library
 * Calculates contrast ratios and checks accessibility standards
 */

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(color1, color2) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) {
    throw new Error('Invalid hex color format');
  }
  
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  return (lighter + 0.05) / (darker + 0.05);
}

function checkWCAG(color1, color2, level = 'AA', size = 'normal') {
  const ratio = getContrastRatio(color1, color2);
  
  const thresholds = {
    'AA': { normal: 4.5, large: 3 },
    'AAA': { normal: 7, large: 4.5 }
  };
  
  const threshold = thresholds[level][size];
  
  return {
    ratio: ratio,
    pass: ratio >= threshold,
    level: level,
    size: size,
    threshold: threshold
  };
}

function checkAllLevels(color1, color2) {
  return {
    AA: {
      normal: checkWCAG(color1, color2, 'AA', 'normal'),
      large: checkWCAG(color1, color2, 'AA', 'large')
    },
    AAA: {
      normal: checkWCAG(color1, color2, 'AAA', 'normal'),
      large: checkWCAG(color1, color2, 'AAA', 'large')
    }
  };
}

module.exports = {
  getContrastRatio,
  checkWCAG,
  checkAllLevels,
  hexToRgb,
  getLuminance
};
// v2
// fix
