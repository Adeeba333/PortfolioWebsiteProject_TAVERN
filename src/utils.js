export function resizeImage(file,max=800,quality=0.7){
    return new Promise((resolve,reject)=>{
        const url = URL.createObjectURL(file)
        const img = new Image()
        img.onload = () => {
            const scale = Math.min(1, max / Math.max(img(img.width, img.height)) )
            const c = document.createElement('canvas')
            c.width = Math.round(img.width * scale)
            c.height = Math.round(img.height * scale)
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
            URL.revokeObjectURL(url)
            resolve(c.toDataURL('image/jpeg', quality))
        }
        img.onerror = () => {URL.revokeObjectURL(url);
            reject(new Error('Not an image'))
        }
        img.src = url
    })
}