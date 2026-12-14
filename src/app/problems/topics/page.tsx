import type { Metadata } from "next";
import { TopicsHub } from "./topics-hub";

export const metadata: Metadata = {
  title: "DSA Topics — Browse Problems by Topic | WohoCode",
  description: "Browse WohoCode problems by DSA topic — Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, Sorting, and more. Structured sets to master each concept.",
};

export default function TopicsPage() {
  return <TopicsHub />;
}
