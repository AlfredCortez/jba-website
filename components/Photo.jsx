import Image from "next/image";

// Every job photo is 1200 x 1600. Giving the size up front stops the page jumping as photos load.
export default function Photo({ file, alt, position, className = "photo", ...rest }) {
  return (
    <Image
      src={`/photos/${file}.jpg`}
      alt={alt}
      width={1200}
      height={1600}
      className={className}
      style={{ objectPosition: position }}
      {...rest}
    />
  );
}
