// A film can be published by several accounts; show it once and retain its sources.
export function mediaKey(video) {
  return video.mediaId || video.playbackUrl?.match(/\/(?:amplify_video|ext_tw_video)\/(\d+)\//)?.[1] || video.postId || video.id;
}

export function mergeMedia(originals, additions) {
  const records = new Map();
  for (const video of [...originals, ...additions]) {
    const key = mediaKey(video);
    const previous = records.get(key);
    if (previous) {
      previous.relatedSources = [...new Set([...(previous.relatedSources || []), video.source, ...(video.relatedSources || [])])].filter(source => source !== previous.source);
    } else {
      records.set(key, {...video, channel: video.channel || 'black'});
    }
  }
  return [...records.values()].sort((a, b) => b.date.localeCompare(a.date) || b.postId.localeCompare(a.postId));
}
