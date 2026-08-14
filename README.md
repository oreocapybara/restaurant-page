# **Tiyangge**: A restaurant page to practice bundling using webpack

![Home Page](./src/assets/home.png)
![Menu Page](./src/assets/menu.png)
![Contact Page](./src/assets/contact.png)

## Folder Structure

```
project-restaurant-page/
├── src/
│   ├── assets/             # Images, fonts, and menu item photos
│   │   ├── fonts/          # Custom heading/body fonts
│   │   └── items/          # Individual menu item images
│   ├── pages/
│   │   ├── home/           # Home page markup + styles
│   │   ├── menu/           # Menu page markup, styles, item data, swiper logic
│   │   └── contact/        # Contact page markup + styles
│   ├── createComponent.js  # Helper for building DOM components
│   ├── swiper.js           # Swiper.js carousel setup
│   ├── global.css          # Shared/global styles
│   ├── template.html       # HTML template used by webpack
│   └── index.js            # App entry point
├── webpack.config.js       # Webpack build/dev config
├── package.json            # Dependencies and scripts
└── README.md
```

## Bundler (Webpack)

- Webpack was used to bundle all the different files together by building a depency graph.
- It basically creates one file based off different files from development.
- It reduces file sizes through optimizing code into a more compacted format

## Scripts

`npm run dev`: bundles the project files, runs the dev server (localhost:8080) and watches for changes;

## Swiper.js
Used for item navigation and pagination
