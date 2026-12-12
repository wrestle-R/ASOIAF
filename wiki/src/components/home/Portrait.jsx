let observer;

// Keep the request window small even on browsers that lazy-load several
// screens ahead. The featured strip is hidden on phones and never intersects.
function observePortrait(image) {
  if (!image) return;
  if (!window.IntersectionObserver) {
    image.src = image.dataset.src;
    return;
  }
  observer ??= new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      observer.unobserve(target);
      target.src = target.dataset.src;
    }
  }, { rootMargin: "240px 0px" });
  observer.observe(image);
  return () => observer.unobserve(image);
}

async function revealPortrait({ currentTarget: image }) {
  try {
    await image.decode();
    image.classList.add("is-ready");
  } catch {
    // Keep the initial in place if the image can't be decoded.
  }
}

export function Portrait({ src, name }) {
  return (
    <div className="portrait" data-initial={name.charAt(0)} aria-hidden="true">
      {src && (
        <img
          key={src}
          ref={observePortrait}
          data-src={src}
          decoding="async"
          alt=""
          onLoad={revealPortrait}
        />
      )}
    </div>
  );
}
