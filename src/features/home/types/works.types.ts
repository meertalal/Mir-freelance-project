export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  imageAlt: string;
  tags: string[];
  country?: string;
  href: string;
}
