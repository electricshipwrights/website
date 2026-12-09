/**
 *
 * @returns
 */
export const homepageQuery = () => {
  return `
  *[_type=="home"][0]{
    ...,
    image {
      ...,
      asset -> {
        ...,
        metadata {
          ...,
        }
      }
    },
  }`;
};

const HOME_ACTIVITIES = `*[_type=="home"][0].activities`;

/**
 *
 * @returns
 */
export const programsQuery = (slug?: string) => {
  if (slug) {
    return `
    *[_type=="program" && slug.current == $slug]{
      ...,
      "iconUrl": icon.asset->url,
      "iconAlt": icon.asset->altText,
      image {
        ...,
        crop,
        hotspot,
        asset -> {
          ...,
          metadata {
            ...
          }
        }
      },
      "activities": ${HOME_ACTIVITIES}[^._id in programs[]._ref]{
        name
      }
    }`;
  }

  return `
  *[_type=="program" && _id in ${HOME_ACTIVITIES}[].programs[]._ref]{
    _id,
    name,
    slug,
    link,
    "hasPage": (defined(link.url) || count(content[_type != "block" || count(children[text != ""]) > 0]) > 0),
  }`;
};

/**
 *
 * @returns
 */
export const activitiesQuery = () => {
  return `
  ${HOME_ACTIVITIES}[]{
    _key,
    name,
    description,
    programs[]-> {
      _id,
      _updatedAt,
      name,
      description,
      slug,
      link,
      "iconUrl": icon.asset->url,
      "iconAlt": icon.asset->altText,
      "hasContent": count(content[_type != "block" || count(children[text != ""]) > 0]) > 0
    }
  }`;
};

/**
 *
 * @returns
 */
export const resourcesQuery = () => {
  return `
  *[_type == "resource" && showOnHomepage == true] | order(name asc) {
    _id,
    name,
    url,
    description,
    "type": type->name,
  }`;
};

export const updatesQuery = () => {
  return `
  *[_type == "update" && program._ref == $programId] | order(date desc) {
    _id,
    title,
    content,
    date,
    link,
  }`;
};

export const allUpdatesQuery = () => {
  return `
  *[_type == "update"] | order(date desc) {
    _id,
    title,
    content,
    date,
    link,
    "programSlug": program->slug.current,
    "programName": program->name,
  }`;
};

export const directoryQuery = () => {
  return `
  *[_type == "person"] {
    _id,
    name,
    image,
    "roles": coalesce(groups[] {
      "role": name,
      "group": group->name
    }, [])
  }`;
};
