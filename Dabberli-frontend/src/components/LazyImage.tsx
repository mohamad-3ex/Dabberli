import { ImgHTMLAttributes, useEffect, useRef, useState } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement>

export default function LazyImage(props: Props) {
  const { src, srcSet, ...rest } = props
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    if ('loading' in HTMLImageElement.prototype) {
      img.loading = 'lazy'
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (src) img.src = src
          if (srcSet) img.srcset = srcSet
          observer.disconnect()
        }
      })
    })

    observer.observe(img)
    return () => observer.disconnect()
  }, [src, srcSet])

  return (
    <img
      ref={imgRef}
      src={isLoaded ? src : undefined}
      srcSet={isLoaded ? srcSet : undefined}
      onLoad={() => setIsLoaded(true)}
      loading="lazy"
      {...rest}
    />
  )
}