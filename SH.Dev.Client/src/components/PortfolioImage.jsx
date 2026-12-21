import { useState } from "react";
import { getFileUrl } from "../utils/fileUrl";

function PortfolioImage({ src, alt, className, fallback = <span>SH</span> }) {
  const [failedUrl, setFailedUrl] = useState("");

  const imageUrl = getFileUrl(src);

  if (!imageUrl || failedUrl === imageUrl) {
    return fallback;
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={className}
      onError={() => setFailedUrl(imageUrl)}
    />
  );
}

export default PortfolioImage;
