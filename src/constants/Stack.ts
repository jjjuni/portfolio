import type { FC, SVGProps } from "react";
import {
  AwsIcon,
  ChromaIcon,
  DockerIcon,
  ExpoIcon,
  ExtensionIcon,
  FastapiIcon,
  FigmaIcon,
  FirebaseIcon,
  FramerMotionIcon,
  GsapIcon,
  JavaIcon,
  MysqlIcon,
  NextjsIcon,
  NginxIcon,
  OpenAIIcon,
  PythonIcon,
  ReactIcon,
  SpringIcon,
  TailwindIcon,
  TanstackIcon,
  TsIcon,
  VercelIcon,
  ZustandIcon,
} from "../assets/svgs";

// tech names as written in the resume; a name without an icon is shown as a text chip
export const STACK_ICONS: Partial<Record<string, FC<SVGProps<SVGSVGElement>>>> =
  {
    React: ReactIcon,
    "React Native": ReactIcon,
    "Next.js": NextjsIcon,
    TypeScript: TsIcon,
    "Tailwind CSS": TailwindIcon,
    "TanStack Query": TanstackIcon,
    Zustand: ZustandIcon,
    Expo: ExpoIcon,
    "Framer Motion": FramerMotionIcon,
    GSAP: GsapIcon,
    Vercel: VercelIcon,
    Figma: FigmaIcon,
    "Chrome Extension": ExtensionIcon,
    Firebase: FirebaseIcon,
    "Firebase Firestore": FirebaseIcon,
    Java: JavaIcon,
    "Spring Boot": SpringIcon,
    Python: PythonIcon,
    FastAPI: FastapiIcon,
    MySQL: MysqlIcon,
    ChromaDB: ChromaIcon,
    Docker: DockerIcon,
    AWS: AwsIcon,
    Nginx: NginxIcon,
    "OpenAI API": OpenAIIcon,
  };

// dark single-color logos (and AWS's dark wordmark) that vanish on the dark project header;
// they turn white there via .logo-on-dark in index.css
export const LIGHTEN_ON_DARK = new Set([
  "Expo",
  "Framer Motion",
  "TanStack Query",
  "Vercel",
  "GSAP",
  "AWS",
  "OpenAI API",
]);
