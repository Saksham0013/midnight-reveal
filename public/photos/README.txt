DROP YOUR PHOTOS HERE 📸
========================

1. Copy your photos into THIS folder (sansbirth/public/photos/)

2. Name them: photo1.jpg, photo2.jpg, photo3.jpg, photo4.jpg, photo5.jpg
   (or any name you like)

3. Open: sansbirth/src/data/surpriseData.js
   Find the "gallery" section and update the "url" field for each photo:

   Example:
     url: "/photos/photo1.jpg"     ← if file is named photo1.jpg
     url: "/photos/my_selfie.jpg"  ← if file is named my_selfie.jpg

4. To add MORE photos, copy one of the objects and increment the id:
   {
     id: 6,
     url: "/photos/photo6.jpg",
     caption: "",
     subtitle: ""
   },

5. To REMOVE photos, delete that object from the gallery array.

Supported formats: .jpg  .jpeg  .png  .webp  .gif
