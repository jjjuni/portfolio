import { createElement, type FC, type SVGProps } from "react";

// these icons embed multi-MB bitmaps, so they ship as small webp files instead of inlined SVG
const rasterIcon =
  (src: string): FC<SVGProps<SVGSVGElement>> =>
  ({ className, width = 100, height = 100, "aria-label": label }) =>
    createElement("img", { src, alt: label ?? "", className, width, height });

export { default as GithubHoverIcon } from "./github_hover_icon.svg?react";
export { default as GithubIcon } from "./github_icon.svg?react";

export { default as KIISIcon } from "./kiis_icon.svg?react";
export { default as OpensourceIcon } from "./opensource_icon.svg?react";
export { default as SKUnivIcon } from "./skuniv_icon.svg?react";
export { default as UMCIcon } from "./umc_icon.svg?react";

export { default as EmailIcon } from "./email_icon.svg?react";
export { default as PinIcon } from "./pin_icon.svg?react";

export { default as AwsIcon } from "./aws_icon.svg?react";
export { default as ChromaIcon } from "./chroma_icon.svg?react";
export { default as DockerIcon } from "./docker_icon.svg?react";
export { default as ExpoIcon } from "./expo_icon.svg?react";
export { default as FastapiIcon } from "./fastapi_icon.svg?react";
export { default as FigmaIcon } from "./figma_icon.svg?react";
export { default as FirebaseIcon } from "./firebase_icon.svg?react";
export { default as GitactionIcon } from "./gitaction_icon.svg?react";
export { default as GsapIcon } from "./gsap_icon.svg?react";
export { default as JavaIcon } from "./java_icon.svg?react";
export { default as JsIcon } from "./javascript_icon.svg?react";
export { default as MongodbIcon } from "./mongodb_icon.svg?react";
export { default as MysqlIcon } from "./mysql_icon.svg?react";
export { default as NextjsIcon } from "./nextjs_icon.svg?react";
export { default as NginxIcon } from "./nginx_icon.svg?react";
export { default as NpmIcon } from "./npm_icon.svg?react";
export { default as OpenAIIcon } from "./openai_icon.svg?react";
export { default as PythonIcon } from "./python_icon.svg?react";
export { default as ReactIcon } from "./react_icon.svg?react";
export { default as SpringIcon } from "./spring_icon.svg?react";
export { default as TailwindIcon } from "./tailwind_icon.svg?react";
export { default as TsIcon } from "./typescript_icon.svg?react";
export { default as VercelIcon } from "./vercel_icon.svg?react";

export { default as ExtensionIcon } from "./extension_icon.svg?react";
export { default as OnestoreIcon } from "./onestore_icon.svg?react";
export { default as YoutubeIcon } from "./youtube_icon.svg?react";

export { default as ColbrushIcon } from "./colbrush_icon.svg?react";
export { default as EmotreeIcon } from "./emotree_icon.svg?react";
export { default as PharmquestIcon } from "./pharmquest_icon.svg?react";
export { default as SodosiroIcon } from "./sodosiro_icon.svg?react";
export { default as TravloomIcon } from "./travloom_icon.svg?react";

export { default as EmailDockIcon } from "./email_dock_icon.svg?react";
export { default as LinkedinIcon } from "./linkedin_icon.svg?react";
export { default as VelogIcon } from "./velog_icon.svg?react";
export { default as SkillsIcon } from "./skills_icon.svg?react";
export const FolderDockIcon = rasterIcon("/icons/folder_dock_icon.webp");
export const OnierIcon = rasterIcon("/icons/onier_icon.webp");
export const PortfolioIcon = rasterIcon("/icons/portfolio_icon.webp");
// favicon of bf-market.com
export { default as BfMarketIcon } from "./bfmarket_icon.svg?react";
export { default as TanstackIcon } from "./tanstack_icon.svg?react";
export const ZustandIcon = rasterIcon("/icons/zustand_icon.webp");
export { default as FramerMotionIcon } from "./framer_motion_icon.svg?react";
