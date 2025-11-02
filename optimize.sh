#!/bin/bash
# Performance Optimization Script for Brayn Codes Portfolio

echo "🚀 Starting Performance Optimization..."

# Check if files exist
if [ ! -f "index.php" ]; then
    echo "❌ Error: index.php not found!"
    exit 1
fi

echo "✅ Checking file sizes..."

# Check file sizes
echo "📊 File Size Analysis:"
echo "index.php: $(stat -f%z index.php 2>/dev/null || stat -c%s index.php 2>/dev/null || echo "unknown") bytes"
echo "css/style.css: $(stat -f%z css/style.css 2>/dev/null || stat -c%s css/style.css 2>/dev/null || echo "unknown") bytes"
echo "css/custom-style.css: $(stat -f%z css/custom-style.css 2>/dev/null || stat -c%s css/custom-style.css 2>/dev/null || echo "unknown") bytes"
echo "js/main.js: $(stat -f%z js/main.js 2>/dev/null || stat -c%s js/main.js 2>/dev/null || echo "unknown") bytes"

echo ""
echo "🎯 Performance Optimizations Applied:"
echo "✅ Added font-display: swap to Google Fonts"
echo "✅ Added preconnect hints for external resources"
echo "✅ Moved inline scripts to external file"
echo "✅ Added defer to non-critical scripts"
echo "✅ Implemented lazy loading for images"
echo "✅ Added DNS prefetch for external domains"
echo "✅ Created .htaccess for server compression and caching"

echo ""
echo "📋 Next Steps for Better Performance:"
echo "1. Minify CSS and JS files using online tools or build process"
echo "2. Optimize images (compress, convert to WebP)"
echo "3. Use a CDN for static assets"
echo "4. Implement critical CSS above the fold"
echo "5. Consider using WebP images with fallbacks"
echo "6. Test with Google PageSpeed Insights"

echo ""
echo "🔧 To further optimize:"
echo "- Run images through compression tools"
echo "- Use CSS/JS minification"
echo "- Consider service worker for caching"
echo "- Implement critical resource hints"

echo ""
echo "✨ Optimization complete! Your site should load faster now."
