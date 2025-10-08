# Extraer imágenes de street view

Ir al lugar deseado en street view, abrir la consola y ejecutar el comando

```
(()=>{const c=document.querySelector('canvas');if(!c)return console.error('No canvas');const u=window.location.href,h=btoa(u).slice(0,10),t=new Date().toISOString().replace(/[:.-]/g,''),l=document.createElement('a');l.href=c.toDataURL('image/png');l.download=`${h}_${t}.png`;document.body.appendChild(l);l.click();document.body.removeChild(l);})(); 
```

# optimizar imágenes para web (ffmpeg)

```
for img in optimize/*.{png,jpg}; do
  ffmpeg -i "$img" -vf "scale='min(1920,iw)':-2" -quality 85 "img/$(basename "${img%.*}").webp"
done
```