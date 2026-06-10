import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'AI Agent Pro: Enterprise AI & Software Automation Solution',
  description: 'Discover AI Agent Pro, your leading solution for enterprise AI and software automation. Automate complex workflows, reduce costs, and drive efficiency with immersive 3D visualization and robust security.',
  keywords: ["AI Agent, AI software, automation solution, enterprise AI, workflow automation, operational efficiency, B2B AI, machine learning, artificial intelligence, software solution, 3D visualization"],
  openGraph: {
    "title": "AI Agent Pro: Enterprise AI & Software Automation Solution",
    "description": "Discover AI Agent Pro, your leading solution for enterprise AI and software automation. Automate complex workflows, reduce costs, and drive efficiency with immersive 3D visualization and robust security.",
    "url": "https://www.aiagentpro.com",
    "siteName": "AI Agent Pro",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/3d-rendering-futuristic-laptop_23-2151004300.jpg",
        "alt": "AI Agent Pro dashboard with automation tasks"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AI Agent Pro: Enterprise AI & Software Automation Solution",
    "description": "Discover AI Agent Pro, your leading solution for enterprise AI and software automation. Automate complex workflows, reduce costs, and drive efficiency with immersive 3D visualization and robust security.",
    "images": [
      "http://img.b2bpic.net/free-photo/3d-rendering-futuristic-laptop_23-2151004300.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
