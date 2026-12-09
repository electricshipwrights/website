import { PortableTextBlock } from "next-sanity";
import { sanityFetch } from "./live";
import {
  activitiesQuery,
  allUpdatesQuery,
  directoryQuery,
  homepageQuery,
  programsQuery,
  resourcesQuery,
  updatesQuery,
} from "./queries";
import {
  PortableTextMarkDefinition,
  ArbitraryTypedObject,
  PortableTextSpan,
  PortableTextBlockStyle,
  PortableTextListItemType,
} from "@portabletext/types";

export type Homepage = {
  title: string;
  description: string;
  _updatedAt: Date;
};

type HomepageResponse = { data: Homepage };

export async function fetchHomepage(): Promise<HomepageResponse> {
  const data = await sanityFetch<Homepage>({ query: homepageQuery() });

  return { data };
}


export type Program = {
  _updatedAt: string;
  _id: string;
  name: string;
  description: string;
  slug: {
    current?: string;
  };
  content?:
    | PortableTextBlock<
        PortableTextMarkDefinition,
        ArbitraryTypedObject | PortableTextSpan,
        PortableTextBlockStyle,
        PortableTextListItemType
      >[]
    | undefined;
  image?: {
    crop?: { top: number; bottom: number; left: number; right: number };
    hotspot?: { x: number; y: number; width: number; height: number };
    asset?: {
      _ref?: string;
      url?: string;
      metadata?: {
        dimensions?: { width: number; height: number };
      };
    };
  };
  link?: { url: string; title?: string };
  activities?: Array<Pick<Activity, "name">>;
  iconUrl?: string;
  iconAlt?: string;
  hasContent?: boolean;
  hasPage?: boolean;
};

type Programs = Array<Program>;

type ProgramsResponse = { data: Programs };

export async function fetchPrograms(): Promise<ProgramsResponse> {
  const data = await sanityFetch<Programs>({ query: programsQuery() });

  return { data };
}

export async function fetchProgram(slug: string): Promise<ProgramsResponse> {
  const data = await sanityFetch<Programs>({ query: programsQuery(slug), params: { slug } });

  return { data };
}

type Activity = {
  _key: string;
  name: string;
  description: string;
  programs: Array<Program | null> | null;
};

type Activities = Array<Activity> | null;

type ActivitiesResponse = { data: Activities };

export async function fetchActivities(): Promise<ActivitiesResponse> {
  const data = await sanityFetch<Activities>({ query: activitiesQuery() });

  return { data };
}

type DirectoryResponse = {
  data: Directory;
};

type Directory = Array<DirectoryPerson>;

export type DirectoryPerson = {
  _id: string;
  name: string;
  roles: Array<{
    role: string | null;
    group: string | null;
  }>;
};

export async function fetchDirectory(): Promise<DirectoryResponse> {
  const data = await sanityFetch<Directory>({ query: directoryQuery() });

  return { data };
}

export type Resource = {
  _id: string;
  name: string;
  url: string;
  description?: string;
  type?: string;
};

type ResourcesResponse = { data: Array<Resource> };

export async function fetchResources(): Promise<ResourcesResponse> {
  const data = await sanityFetch<Array<Resource>>({ query: resourcesQuery() });

  return { data };
}

export type Update = {
  _id: string;
  title: string;
  date: string;
  content?: Program["content"];
  link?: Array<{ url: string; title?: string }>;
};

type UpdatesResponse = { data: Array<Update> };

export async function fetchUpdates(programId: string): Promise<UpdatesResponse> {
  const data = await sanityFetch<Array<Update>>({ query: updatesQuery(), params: { programId } });

  return { data };
}

export type UpdateWithProgram = Update & {
  programSlug?: string;
  programName?: string;
};

export async function fetchAllUpdates(): Promise<{ data: Array<UpdateWithProgram> }> {
  const data = await sanityFetch<Array<UpdateWithProgram>>({ query: allUpdatesQuery() });

  return { data };
}
