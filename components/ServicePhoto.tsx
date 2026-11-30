type ServicePhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
};

export function ServicePhoto({ src, alt, sizes, priority = false }: ServicePhotoProps) {
  const responsiveBase = src.replace(/\.jpg$/, '');

  return <picture className="service-photo-picture">
    <source
      type="image/webp"
      srcSet={`${responsiveBase}-640.webp 640w, ${responsiveBase}-1200.webp 1200w, ${responsiveBase}-1600.webp 1600w`}
      sizes={sizes}
    />
    <img
      src={src}
      alt={alt}
      width="1600"
      height="1067"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  </picture>;
}
