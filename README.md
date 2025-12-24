# CrevaNut - Premium Dry Fruits Website

A static website for CrevaNut, a premium dry fruits brand showcasing products with benefits, uses, and recipes.

## Features

- **Homepage**: Hero section, product showcase, brand story, and recipe teasers
- **Product Pages**: Individual pages for each dry fruit with detailed information, health benefits, uses, and recipes
- **Marketplace Links**: Direct links to Amazon, Flipkart, and Meesho for each product
- **Responsive Design**: Mobile-first design that works on all devices
- **Premium Green Theme**: Elegant color scheme with green and gold accents

## Hosting on GitHub Pages

1. **Create a new repository** on GitHub (e.g., `crevanut-website`)

2. **Upload all files** to your repository:
   - index.html
   - styles.css
   - script.js
   - product-premium-almonds.html
   - product-jumbo-cashews.html
   - product-walnut-halves.html
   - product-roasted-pistachios.html
   - All image files (.jpg)

3. **Enable GitHub Pages**:
   - Go to your repository settings
   - Scroll to "Pages" section
   - Under "Source", select "main" branch
   - Click "Save"

4. **Access your site** at: `https://your-username.github.io/crevanut-website/`

## File Structure

```
/
├── index.html                          # Homepage
├── product-premium-almonds.html        # Almonds product page
├── product-jumbo-cashews.html          # Cashews product page
├── product-walnut-halves.html          # Walnuts product page
├── product-roasted-pistachios.html     # Pistachios product page
├── styles.css                          # All styles
├── script.js                           # JavaScript functionality
├── premium-almonds-in-wooden-bowl.jpg
├── jumbo-cashews-in-ceramic-bowl.jpg
├── walnut-halves-on-wooden-surface.jpg
├── roasted-pistachios-in-shell.jpg
├── healthy-energy-balls-recipe.jpg
└── smoothie-bowl-with-nuts.jpg
```

## Customization

### Update Marketplace Links
Edit the `href` attributes in each product page to point to your actual product listings.

### Add More Products
1. Create a new HTML file (e.g., `product-new-item.html`)
2. Copy structure from existing product pages
3. Update content with new product information
4. Add product card to `index.html`

### Change Colors
Modify CSS variables in `styles.css`:
```css
:root {
    --primary: oklch(0.45 0.12 155);  /* Green */
    --secondary: oklch(0.72 0.14 85);  /* Gold */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved © 2025 CrevaNut
