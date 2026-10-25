type ProjectType = {
  id?: string | number;
  title?: string;
  desc?: string;
  image?: string;
  parts?: string[];
  [key: string]: unknown;
};

type LabelDesc = {
  label: string;
  desc: ReactNode;
};

type AwardItem = {
  icon: ReactNode;
  title: string;
  result: string;
};

type DevelopmentItem = {
  key: string;
  summary: string;
  title: string;
  desc: string;
  img?: string;
};

type TroubleSolution = {
  trouble: string;
  cause?: string;
  solution: string;
  outcome?: { title: string; desc: string };
};

type TroubleShootingItem = {
  label?: string;
  desc: TroubleSolution[];
};

type Link = {
  icon: ReactNode;
  link: string;
};

type ProjectDetail = {
  title: string;
  background: string;
  logo: ReactNode;
  desc: string;
  // tech names; see STACK_ICONS
  skills: string[];
  links: Link[];
  period: string;
  team: string;
  parts: string[];

  intro: ReactNode;

  award?: AwardItem[];

  development: DevelopmentItem[];
  developmentLabel?: string;

  troubleShooting: TroubleShootingItem[];

  imageLabel?: string;
  images?: string[];
};
