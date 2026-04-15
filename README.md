# Your Outfit Store

## How to add/edit outfits

Open the file: `src/outfits.js`

Each outfit looks like this:

```
{
  id: 7,                          ← give it the next number
  name: "My New Outfit",          ← the outfit name
  vibe: "Casual",                 ← a short tag (shows on the card)
  image: "https://i.imgur.com/your-image.jpg",  ← photo URL
  items: [
    {
      name: "White T-Shirt",      ← item name
      brand: "Nike",              ← brand
      price: "£29.99",            ← price
      link: "https://affiliate-link.com",  ← YOUR AFFILIATE LINK
      emoji: "👕",                ← an emoji for the item
    },
  ],
},
```

## How to upload outfit photos

1. Go to imgur.com
2. Click "New Post"
3. Upload your photo
4. Right-click the image → "Copy image address"
5. Paste that URL into the "image" field above

## How to update your live site

After editing outfits.js on GitHub:
1. Go to your repo on github.com
2. Click on src/outfits.js
3. Click the pencil icon to edit
4. Make your changes
5. Click "Commit changes"
6. Vercel auto-updates your site in ~30 seconds
