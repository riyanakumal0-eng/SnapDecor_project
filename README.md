# SnapDecor – Interactive Room Designer

A beginner-friendly room decorating web application made with HTML, CSS, and Vanilla JavaScript.

## Features
- Responsive Home page
- Upload a JPG, PNG, or WEBP room photo (up to 5 MB)
- Add a colour tint to the room preview
- Add sofa, chair, plant, bed, mirror, and lamp emoji furniture
- Drag furniture around the room
- Select furniture and press Delete/Backspace to remove it
- Clear furniture or reset the room
- Save designs in browser LocalStorage
- View, edit, and delete saved designs

## Folder structure
```text
SnapDecor/
├── index.html
├── designer.html
├── mydesigns.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── designer.js
│   └── storage.js

```

## How to run
1. Extract the SnapDecor folder.
2. Open the folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Use the navigation bar to open Room Designer and My Designs.

## Important notes
- The room photo is previewed locally in your browser; it is not uploaded to a server.
- Saved designs use LocalStorage in the current browser. They are not automatically shared across devices or browsers.
- The colour control applies a transparent tint over the full image. It does not detect and recolour only the walls.
- Furniture pieces are emoji placeholders to keep the project simple. They can be replaced with image assets in a future version.
- The home page hero image and Google Font need an internet connection. The core designer features work locally.
