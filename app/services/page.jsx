import ClientApp from "../ClientApp";

export const metadata = {
  title: "Services",
  description:
    "Explore all 16 JJDS Industries service lines across mechanical installation, structural steel, process pipework, shutdowns, maintenance and industrial plant delivery.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | JJDS Industries",
    description:
      "Explore all 16 JJDS Industries service lines across mechanical installation, structural steel, process pipework, shutdowns and industrial plant delivery.",
    url: "https://www.jjdsindustries.com.au/services",
    type: "website",
    images: ["/live-jobs/20261111_072319296_iOS.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | JJDS Industries",
    description:
      "Explore all 16 JJDS Industries service lines across mechanical installation, structural steel, process pipework, shutdowns and industrial plant delivery.",
    images: ["/live-jobs/20261111_072319296_iOS.jpg"],
  },
};

export default function ServicesPage() {
  return <ClientApp path="/services" />;
}
