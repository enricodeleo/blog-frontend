/**
 * Rank candidates by shared tags, then same main category, then most recent.
 * Posts with nothing in common are left out.
 */
export function pickRelatedPosts(post, candidates, limit = 2) {
  const tags = new Set(post.tags || [])
  const mainCategory = post.categories?.[0]

  return candidates
    .filter(candidate => candidate.path !== post.path)
    .map(candidate => ({
      candidate,
      sharedTags: (candidate.tags || []).filter(tag => tags.has(tag)).length,
      sameCategory: (candidate.categories || []).includes(mainCategory) ? 1 : 0
    }))
    .filter(({ sharedTags, sameCategory }) => sharedTags || sameCategory)
    .sort((a, b) =>
      b.sharedTags - a.sharedTags
      || b.sameCategory - a.sameCategory
      || b.candidate.date.localeCompare(a.candidate.date)
    )
    .slice(0, limit)
    .map(({ candidate }) => candidate)
}
