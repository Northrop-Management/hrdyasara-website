
export type CommunityMember = {
  id: number;
  name: string;
  image: string;
  role?: string;
  imagePosition?: string;
};

export const communityData = {
  label: "OUR PEOPLE",
  heading: "Community",
  description:
    "A community of caregivers, professionals, and changemakers working towards inclusion and belonging.",

  autoplayDelay: 2000,

  members: [
    {
      id: 1,
      name: "Adv Amita V Joseph",
      image: "/about/our-team/community-members/community-member-adv-amita-v-joseph.webp",
    },
    {
      id: 2,
      name: "Gopal Krishna Rao",
      image: "/about/our-team/community-members/community-member-gopal-krishna-rao.webp",
    },
    {
      id: 3,
      name: "Lakshmi S Mahesh",
      image: "/about/our-team/community-members/community-member-lakshmi-s-mahesh.webp",
    },
    {
      id: 4,
      name: "Nijo Johnson",
      image: "/about/our-team/community-members/community-member-nijo-johnson.webp",
    },
    {
      id: 5,
      name: "Pushpa Jena",
      image: "/about/our-team/community-members/community-member-pushpa-jena.webp",
    },
    {
      id: 6,
      name: "Dr. R.K. Sabharwal",
      image: "/about/our-team/community-members/community-member-dr-rk-sabharwal.webp",
    },
    {
      id: 7,
      name: "Dr. Paul",
      image: "/about/our-team/community-members/community-member-dr-paul.webp",
    },
    {
      id: 8,
      name: "Dr. Sangeeta Subudhi",
      image: "/about/our-team/community-members/community-member-dr-sangeeta-subudhi.webp",
    },
    {
      id: 9,
      name: "Dr. Shruthy Muralidharan",
      image: "/about/our-team/community-members/community-member-dr-shruthy-muralidharan.webp",
    },
  ] satisfies CommunityMember[],
};
