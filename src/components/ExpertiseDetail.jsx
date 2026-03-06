import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { findExpertiseBySlug } from '../data/expertiseData';

const getYouTubeEmbedUrl = (url) => {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace('www.', '');

    if (host === 'youtu.be') {
      const id = parsedUrl.pathname.split('/').filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsedUrl.pathname === '/watch') {
        const id = parsedUrl.searchParams.get('v');
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }

      if (parsedUrl.pathname.startsWith('/shorts/')) {
        const id = parsedUrl.pathname.split('/shorts/')[1];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }

      if (parsedUrl.pathname.startsWith('/embed/')) {
        return url;
      }
    }
  } catch {
    return null;
  }

  return null;
};

const getAutoPlayEmbedUrl = (url) => {
  try {
    const parsedUrl = new URL(url);
    const videoId = parsedUrl.pathname.split('/').filter(Boolean).pop();

    parsedUrl.searchParams.set('autoplay', '1');
    parsedUrl.searchParams.set('mute', '1');
    parsedUrl.searchParams.set('loop', '1');
    parsedUrl.searchParams.set('playsinline', '1');
    parsedUrl.searchParams.set('modestbranding', '1');
    parsedUrl.searchParams.set('rel', '0');
    parsedUrl.searchParams.set('controls', '1');

    if (videoId) {
      parsedUrl.searchParams.set('playlist', videoId);
    }

    return parsedUrl.toString();
  } catch {
    return url;
  }
};

const renderVideo = (video) => {
  const embedUrl = video.embedUrl || getYouTubeEmbedUrl(video.url || '');

  if (embedUrl) {
    const autoPlayEmbedUrl = getAutoPlayEmbedUrl(embedUrl);

    return (
      <iframe
        title={video.title}
        src={autoPlayEmbedUrl}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
      className="h-full w-full object-cover"
      src={video.url}
    >
      Your browser does not support the video tag.
    </video>
  );
};

const getPublicAssetPath = (basePath, fileName) => {
  const normalizedBasePath = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  const encodedFileName = fileName
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');

  return `${normalizedBasePath}/${encodedFileName}`;
};

const ExpertiseDetail = ({ slug }) => {
  const expertise = findExpertiseBySlug(slug);
  const hasImageGallery = Boolean(expertise?.imageManifest && expertise?.imageBasePath);
  const [galleryImages, setGalleryImages] = useState([]);
  const [isGalleryLoading, setIsGalleryLoading] = useState(false);
  const [galleryLoadFailed, setGalleryLoadFailed] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    if (!hasImageGallery) {
      return undefined;
    }

    Promise.resolve().then(() => {
      if (isCancelled) {
        return;
      }
      setIsGalleryLoading(true);
      setGalleryLoadFailed(false);
    });

    fetch(expertise.imageManifest)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load image manifest.');
        }
        return response.json();
      })
      .then((payload) => {
        if (isCancelled) {
          return;
        }
        const imageList = Array.isArray(payload.images) ? payload.images : [];
        setGalleryImages(imageList);
      })
      .catch(() => {
        if (isCancelled) {
          return;
        }
        setGalleryImages([]);
        setGalleryLoadFailed(true);
      })
      .finally(() => {
        if (!isCancelled) {
          setIsGalleryLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [expertise?.imageManifest, hasImageGallery]);

  const galleryRows = useMemo(() => {
    if (galleryImages.length === 0) {
      return [];
    }

    const selectedImages = galleryImages.slice(0, 90);

    if (selectedImages.length === 0) {
      return [];
    }

    while (selectedImages.length < 90) {
      selectedImages.push(
        selectedImages[selectedImages.length % Math.max(galleryImages.length, 1)]
      );
    }

    return [
      selectedImages.slice(0, 30),
      selectedImages.slice(30, 60),
      selectedImages.slice(60, 90),
    ];
  }, [galleryImages]);

  if (!expertise) {
    return (
      <section className="pt-36 pb-24 min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <a
            href="./#expertise"
            className="inline-flex items-center gap-2 text-[#cbb998] hover:text-[#f3f1ec] transition-colors"
          >
            <ArrowLeft size={18} /> Back to Expertise
          </a>
          <h1 className="mt-10 font-display text-4xl md:text-5xl font-bold text-[#f3f1ec]">
            Expertise Category Not Found
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-400">
            Please return to the expertise section and choose a valid category.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-36 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <a
          href="./#expertise"
          className="inline-flex items-center gap-2 text-[#cbb998] hover:text-[#f3f1ec] transition-colors"
        >
          <ArrowLeft size={18} /> Back to Expertise
        </a>

        <h1 className="mt-8 font-display text-4xl md:text-6xl font-bold leading-tight text-[#f3f1ec]">
          {expertise.title}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#cbb998] to-[#e2d2b4]">
            Proof of Work
          </span>
        </h1>

        <p className="mt-6 max-w-3xl text-lg text-zinc-300">
          {expertise.summary}
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {expertise.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-zinc-800 bg-[#141414] p-6"
            >
              <p className="text-3xl font-display font-bold text-[#f3f1ec]">{metric.value}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">{metric.label}</p>
            </div>
          ))}
        </div>

        {Array.isArray(expertise.authenticProofs) && expertise.authenticProofs.length > 0 ? (
          <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {expertise.authenticProofs.map((proof, index) => (
                <article
                  key={`${proof.title}-${index}`}
                  className="overflow-hidden rounded-[1.35rem] border border-[#cbb998]/20 bg-gradient-to-b from-[#191815] via-[#131313] to-[#101011] shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
                >
                  {proof.image ? (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={proof.image}
                        alt={proof.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                      {proof.tag ? (
                        <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#f3f1ec] backdrop-blur">
                          {proof.tag}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <div className="p-5">
                    <h3 className="text-lg font-display font-semibold text-[#f3f1ec]">{proof.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{proof.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {Array.isArray(expertise.videos) && expertise.videos.length > 0 ? (
          <div className="mt-16">
            <p className="text-xs uppercase tracking-[0.25em] text-[#cbb998]">Video Proofs</p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {expertise.videos.slice(0, 3).map((video, index) => (
                <article
                  key={`${video.title}-${index}`}
                  className="group relative mx-auto w-full max-w-sm overflow-hidden rounded-[1.4rem] border border-[#cbb998]/25 bg-gradient-to-b from-[#1f1d19] via-[#141414] to-[#0f0f10] shadow-[0_24px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#cbb998]/10 to-transparent"></div>
                  <div className="relative aspect-[2/3] overflow-hidden bg-black">
                    {renderVideo(video)}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20"></div>
                    <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#f3f1ec] backdrop-blur">
                      Tap to unmute
                    </span>
                  </div>
                  <div className="relative p-5">
                    <h3 className="text-lg font-display font-semibold text-[#f3f1ec]">{video.title}</h3>
                    {video.detail ? (
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{video.detail}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {hasImageGallery ? (
          <div className="mt-16">
            <p className="text-xs uppercase tracking-[0.25em] text-[#cbb998]">Review Gallery</p>

            {isGalleryLoading ? (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div
                    key={`skeleton-${index}`}
                    className="aspect-[4/5] animate-pulse rounded-2xl border border-zinc-800 bg-[#171717]"
                  />
                ))}
              </div>
            ) : null}

            {galleryLoadFailed ? (
              <p className="mt-6 rounded-2xl border border-amber-300/25 bg-amber-100/10 p-4 text-sm text-amber-100">
                Could not load the review gallery. Please confirm
                <code className="mx-1 font-semibold">public/amazon_reviews/manifest.json</code>
                exists and includes an
                <code className="mx-1 font-semibold">images</code>
                array.
              </p>
            ) : null}

            {!isGalleryLoading && !galleryLoadFailed && galleryImages.length > 0 ? (
              <div className="mt-6 rounded-[1.6rem] border border-[#cbb998]/30 bg-gradient-to-b from-[#1b1813] via-[#141414] to-[#101012] p-4 md:p-6 shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
                <div className="space-y-4">
                  {galleryRows.map((row, rowIndex) => (
                    <div
                      key={`gallery-row-${rowIndex}`}
                      className="relative overflow-hidden rounded-[1.2rem] border border-zinc-800 bg-[#0b0b0c]"
                    >
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(203,185,152,0.16),transparent_58%)]"></div>
                      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0b0b0c] to-transparent sm:w-24"></div>
                      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0b0b0c] to-transparent sm:w-24"></div>

                      <div
                        className={`relative flex w-max gap-4 px-3 py-4 sm:gap-5 sm:px-4 ${
                          rowIndex === 1 ? 'gallery-flow-left' : 'gallery-flow-right'
                        }`}
                        style={{ animationDuration: `${Math.max(row.length * 4.5, 140)}s` }}
                      >
                        {[...row, ...row].map((fileName, imageIndex) => (
                          <figure
                            key={`${fileName}-${rowIndex}-${imageIndex}`}
                            className="group shrink-0 overflow-hidden rounded-2xl border border-[#cbb998]/20 bg-[#111111] shadow-[0_16px_30px_rgba(0,0,0,0.45)]"
                          >
                            <img
                              src={getPublicAssetPath(expertise.imageBasePath, fileName)}
                              alt={`Amazon review screenshot ${rowIndex * 30 + (imageIndex % 30) + 1}`}
                              loading="lazy"
                              decoding="async"
                              className="h-40 w-72 object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:h-44 sm:w-80 md:h-48 md:w-96"
                            />
                          </figure>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

      </div>
    </section>
  );
};

export default ExpertiseDetail;
