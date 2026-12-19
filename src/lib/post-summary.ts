/** Plain, serializable post data that can safely be passed to client islands. */
export interface PostSummary {
  id: string;
  number: number;
  title: string;
  description: string;
  author: string;
  /** ISO 8601 date string. */
  publishDate: string;
  image: { src: string; alt: string };
  tags: string[];
  related: string[];
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
