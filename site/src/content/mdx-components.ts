import type { MDXComponents } from "mdx/types";
import SmartLink from "../components/SmartLink/SmartLink";
import EntryTypesSchema from "../components/EntryTypesSchema/EntryTypesSchema";
import InlineCode from "../components/InlineCode/InlineCode";
import ZoomImage, { MarkedImage, Marker, NoZoom } from "../components/ZoomImage/ZoomImage";
import MissingImage from "../components/MissingImage/MissingImage";
import BeaconBuilder from "../components/BeaconBuilder/BeaconBuilder";
import DocsOverview from "../components/DocsOverview/DocsOverview";
import HomeHero from "../components/HomeHero/HomeHero";
import HomeSection from "../components/HomeSection/HomeSection";
import HomeButtons from "../components/HomeButtons/HomeButtons";
import StandardBadge from "../components/StandardBadge/StandardBadge";
import { Pillars, Pillar } from "../components/Pillars/Pillars";
import { Toolbox, ToolCard } from "../components/Toolbox/Toolbox";
import Citation from "../components/Citation/Citation";
import NewsletterBand from "../components/NewsletterBand/NewsletterBand";
import LaptopRow from "../components/LaptopRow/LaptopRow";
import CodeBlock from "../components/CodeBlock/CodeBlock";
import Callout from "../components/Callout/Callout";
import EventCard from "../components/EventCard/EventCard";
import Card from "../components/Card/Card";
import CardGrid from "../components/CardGrid/CardGrid";
import Banner from "../components/Banner/Banner";
import { H2, H3, Heading } from "../components/Heading/Heading";
import { Columns, Column } from "../components/Columns/Columns";
import { Flow, FlowStep } from "../components/Flow/Flow";
import { Ecosystem, EcosystemItem } from "../components/Ecosystem/Ecosystem";
import { Capabilities, Capability } from "../components/Capabilities/Capabilities";
import ExploreLinks from "../components/ExploreLinks/ExploreLinks";
import Checklist from "../components/Checklist/Checklist";
import { ProcessCards, ProcessCard } from "../components/ProcessCards/ProcessCards";
import { LinkCards, LinkCard } from "../components/LinkCards/LinkCards";
import { StepsOverview, Step } from "../components/StepsOverview/StepsOverview";
import { JumpCards, JumpCard } from "../components/JumpCards/JumpCards";
import SectionHeading from "../components/SectionHeading/SectionHeading";
import { Pipeline, PipelineColumn, PipelineStack, PipelineItem, PipelineJoin, PipelineNote } from "../components/Pipeline/Pipeline";
import Ticks from "../components/Ticks/Ticks";
import Example from "../components/Example/Example";
import Video from "../components/Video/Video";
import { ModeCards, ModeCard, ModeLabel } from "../components/ModeCards/ModeCards";
import MethodBadge from "../components/MethodBadge/MethodBadge";
import { MethodCards, MethodCard } from "../components/MethodCards/MethodCards";
import SignupDialog from "../components/SignupForm/SignupDialog";
import LogoGrid from "../components/LogoGrid/LogoGrid";
import { LogoRow, Logo } from "../components/LogoRow/LogoRow";
import { Releases, Release } from "../components/Releases/Releases";
import ProductTeaser from "../components/ProductTeaser/ProductTeaser";
import { EndpointDirectory, EndpointGroup, Endpoints, Endpoint } from "../components/EndpointDirectory/EndpointDirectory";

/**
 * What MDX content can use.
 * - Lower-case keys replace the HTML that Markdown produces (links, code blocks).
 * - Capitalised keys are components authors can write as tags, e.g. <Callout>.
 */
export const mdxComponents: MDXComponents = {
  a: SmartLink,
  img: ZoomImage,
  EntryTypesSchema,
  code: InlineCode,
  MarkedImage,
  MissingImage,
  BeaconBuilder,
  DocsOverview,
  HomeHero,
  HomeSection,
  HomeButtons,
  StandardBadge,
  Pillars,
  Pillar,
  Toolbox,
  ToolCard,
  Citation,
  NewsletterBand,
  LaptopRow,
  NoZoom,
  Marker,
  pre: CodeBlock,
  CodeBlock,
  h2: H2,
  h3: H3,
  Heading,
  Callout,
  EventCard,
  Card,
  CardGrid,
  Banner,
  Columns,
  Column,
  Flow,
  FlowStep,
  Ecosystem,
  EcosystemItem,
  Capabilities,
  Capability,
  ExploreLinks,
  Checklist,
  ProcessCards,
  ProcessCard,
  LinkCards,
  LinkCard,
  StepsOverview,
  Step,
  JumpCards,
  JumpCard,
  SectionHeading,
  Example,
  Video,
  ModeCards,
  ModeCard,
  ModeLabel,
  Ticks,
  Pipeline,
  PipelineColumn,
  PipelineStack,
  PipelineItem,
  PipelineJoin,
  PipelineNote,
  MethodBadge,
  MethodCards,
  MethodCard,
  EndpointDirectory,
  EndpointGroup,
  Endpoints,
  Endpoint,
  ProductTeaser,
  Releases,
  Release,
  LogoGrid,
  LogoRow,
  Logo,
  SignupDialog,
};
