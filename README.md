# BionanoLab Website

A modern, professional website for the BionanoLab research group focused on biomaterials and nanotechnology.

## Features

- Responsive design that works on desktop, tablet, and mobile devices
- Modern UI with smooth animations and hover effects
- Interactive navigation and content filtering
- Contact form (requires backend implementation for actual submission)
- Research highlights section
- Team members showcase
- Publications listing with filtering

## Getting Started

1. Clone this repository or download the files
2. Open `index.html` in your web browser to view the website
3. Customize the content and images to match your lab's information

## Customization

### Updating Content

Edit the `index.html` file to update text content, links, and structure. The main sections are:

- Hero section
- About section
- Research focus
- Lab members
- Publications
- Teaching
- News
- Contact information

### Changing Colors

The color scheme can be easily modified in the `styles.css` file by changing the CSS variables at the top:

```css
:root {
    --primary-color: #1a76d2;
    --primary-light: #4e95e6;
    --primary-dark: #0d47a1;
    --accent-color: #ff9e43;
    /* other color variables */
}
```

### Images

Replace the placeholder images in the `images` folder with your own:

- `hero-bg.jpg` - Background for the hero section
- `lab-work.jpg` - Image for the about section
- `research-highlight.jpg` - Image for the featured research
- `pi.jpg` - Photo of the principal investigator

### Adding Team Members

Add more team members by following the format in the members section of `index.html`.

## Requirements

- No server-side processing is required for the basic website functionality
- Modern web browser that supports CSS Grid, Flexbox, and ES6 JavaScript

## Additional Notes

- The contact form is currently set up to show a success message but doesn't actually send data. You'll need to implement server-side processing to enable actual form submission.
- The publication filter is set up for years 2021-2023, which you can modify as needed.

## License

This template is free to use for academic and research purposes.

## Image Credits

For the demo version of this website, placeholder images should be replaced with your actual laboratory images. 