export type Blog = {
  title: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  slug: string;
};

export const blogs: Blog[] = [
  {
    title: "Joe",
    date: "Mama",
    description: "06-19-2000",
    image: "ph1.jpg",
    imageAlt: "This is just a sample image",
    slug: "joe",
  },
  {
    title: "Chris",
    date: "Breezy",
    description: "06-20-2000",
    image: "ph2.jpg",
    imageAlt: "This is just a sample image",
    slug: "chris",
  },
];

export default blogs;
