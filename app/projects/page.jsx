import ClientApp from "../ClientApp";

export const metadata = {
  title: "Projects",
  description:
    "Browse current JJDS Industries project photography across industrial installation, mechanical, structural steel and process pipework works.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | JJDS Industries",
    description:
      "Browse current JJDS Industries project photography across industrial installation, mechanical, structural steel and process pipework works.",
    url: "https://www.jjdsindustries.com.au/projects",
    type: "website",
    images: ["/live-jobs/20261111_072319296_iOS.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | JJDS Industries",
    description:
      "Browse current JJDS Industries project photography across industrial installation, mechanical, structural steel and process pipework works.",
    images: ["/live-jobs/20261111_072319296_iOS.jpg"],
  },
};

export default function ProjectsPage() {
  return <ClientApp path="/projects" />;
}
