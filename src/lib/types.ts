import type { FragmentOf } from "gql.tada";
import type {
  homePageFragment,
  mediaFragment,
  projectCardFragment,
  textFragment,
} from "./fragments";

export type HomePage = FragmentOf<typeof homePageFragment>;
export type ProjectCard = FragmentOf<typeof projectCardFragment>;
export type Media = FragmentOf<typeof mediaFragment>;
export type Text = FragmentOf<typeof textFragment>;
export type ProjectBlock = Media | Text;
export type ContentfulImage = NonNullable<ProjectCard["thumbnail"]>;
