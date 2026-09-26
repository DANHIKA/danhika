"use client";

import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { TextHighlighter } from "@/components/fancy/text/text-highlighter";

interface Experience {
  company: string;
  position: string;
  period: string;
  responsibilities: string[];
  logo?: string;
}

export default function ExperienceSection() {
  // Function to highlight important technical terms in responsibility descriptions
  const highlightKeywords = (text: string) => {
    // Define important technical terms to highlight
    const keywords = [
      // Core technologies and frameworks
      'JavaScript', 'TypeScript', 'Node.js', 'React', 'React.js', 'React Native', 'Vue.js', 'C#', '.NET', 'PHP',
      'RESTful APIs', 'database schemas', 'secure authentication workflows',

      // Power Platform & Identity
      'Power App', 'Power Automate', 'Dataverse', 'Microsoft Entra ID', 'webhook',

      // Specific technical terms
      'four-table schema', 'license issuance/renewal flows', 'SMS expiry-notification',
      'delivery-callback flows', 'AI-detection integration', 'multi-stage approval workflows',
      'User Acceptance Testing',

      // Platform / project names
      'Pesticides Control Board (PCB)', 'MERA Central Back Office Portal', "ESCOM's New Connection application",
      'Rate My Service', 'EXCO Plus', 'PA Ground', 'Claimly', 'ProcureStream', 'Workstream',
      'Flexxio', 'NiveoCare', 'Art de Pasco',
      'owlplanetshop.com', 'E-commerce platform', 'SmartDrive Car Hire', 'MalawiNest', 'tourism website',
      'excellencejobsmw.com', 'job recruitment platform', 'PayPal', 'PayChangu',
    ];

    // Split text into words and highlight matching keywords
    let result: React.ReactNode[] = [text];
    let keyCounter = 0;
    
    keywords.forEach(keyword => {
      const newResult: React.ReactNode[] = [];
      result.forEach((part) => {
        if (typeof part === 'string') {
          const parts = part.split(new RegExp(`(${keyword})`, 'gi'));
          parts.forEach((str) => {
            if (str.toLowerCase() === keyword.toLowerCase()) {
              newResult.push(
                <TextHighlighter key={`highlight-${keyCounter++}`} highlightColor="hsl(160, 50%, 70%)">
                  {str}
                </TextHighlighter>
              );
            } else {
              newResult.push(str);
            }
          });
        } else {
          newResult.push(part);
        }
      });
      result = newResult;
    });

    return result;
  };

  const experiences: Experience[] = [
    {
      company: "NICO Technologies",
      position: "Business Applications Associate (Intern)",
      period: "Apr 2026 — Sept 2026",
      responsibilities: [
        "Prototyped and presented the Pesticides Control Board (PCB) licensing system — designed the four-table schema, built license issuance/renewal flows, and developed a mobile app for the stakeholder presentation.",
        "Developed the renewal and license-claiming modules for the MERA Central Back Office Portal, and enhanced its new applications, finance and inspection modules; built the SMS expiry-notification and webhook-based delivery-callback flows.",
        "Prototyped and presented ESCOM's New Connection application — a web portal and mobile app including data model, system design and the mobile app built for presentation.",
        "Built Rate My Service, a Power App deployed company-wide across NICO for internal service feedback.",
        "Delivered EXCO Plus and PA Ground, both used company-wide across NICO, covering document submission, AI-detection integration and multi-stage approval workflows.",
        "Developed Claimly, a claims management system for NICO Insurance Zambia, and trained its end users.",
        "Administered SMS communications across systems: built Power Automate flows to send notifications and integrated multiple SMS provider APIs.",
        "Trained and demoed ProcureStream and Workstream to end users, alongside ongoing user administration across business units.",
      ],
    },
    {
      company: "Niveosystems",
      position: "React Developer",
      period: "Jan 2026 — Present",
      responsibilities: [
        "Developed and maintained frontend applications using JavaScript, TypeScript, React and Node.js.",
        "Built Flexxio, a marketplace platform connecting contractors and clients (similar to a job site), used in Sweden.",
        "Redeveloped the frontend of the NiveoCare app and built its front-facing website, used mainly in the DRC.",
        "Delivered Art de Pasco, a client website for an independent artist.",
      ],
    },
    {
      company: "Codetechmw",
      position: "Software Developer",
      period: "May 2023 — Present",
      responsibilities: [
        "Developed and maintained full-stack applications using JavaScript, TypeScript, React, Node.js, Vue.js, PHP, and C# (.NET).",
        "Designed and implemented RESTful APIs, database schemas, and secure authentication workflows.",
        "Worked closely with designers and stakeholders to deliver user-centered solutions.",
        "Built Owl Planet Shop (owlplanetshop.com): E-commerce platform with PayPal and PayChangu payment integration.",
        "Built SmartDrive Car Hire: Vehicle rental system with booking management, payments, and responsive UI.",
        "Built MalawiNest: Tourism platform with dynamic content and improved UI/UX.",
        "Built Excellence Jobs MW: Job recruitment platform with secure data handling.",
      ],
    },
  ];

  return (
    <section id="experience" className="mx-auto min-h-screen w-full max-w-7xl lg:border-x">
      <div className="mx-4 grid grid-cols-1 border-x md:mx-0 md:grid-cols-2 md:border-x-0">
        <div className="space-y-4 px-4 pt-12 pb-4 md:border-r">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-snug text-primary">Experience</h2>
          <p className="text-muted-foreground">
            Here's a timeline of my professional journey and the impactful work I've done at various organizations.
          </p>
        </div>
        <div className="place-items-start pt-12">
          <Accordion defaultValue="item-0" type="single">
            {experiences.map((exp, index) => (
              <AccordionItem
                className="first:border-t last:border-b data-[state=open]:bg-card px-4"
                key={index}
                value={`item-${index}`}
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex gap-4 items-start w-full">
                    {/* Logo */}
                    <div className="flex-shrink-0 mt-0.5">
                      {exp.logo ? (
                        <div className="h-10 w-10 rounded bg-background flex items-center justify-center overflow-hidden">
                          <Image
                            src={exp.logo}
                            alt={exp.company}
                            width={40}
                            height={40}
                            className="object-contain p-1"
                          />
                        </div>
                      ) : (
                        <div className="h-10 w-10 rounded bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                          <span className="text-base font-bold text-primary">
                            {exp.company.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-left">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">
                            {exp.position}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-0.5">
                            @{exp.company}
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground self-start mt-0.5">
                          {exp.period}
                        </p>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pt-0 pb-4">
                  <div className="pl-14 pr-2">
                    <ul className="space-y-3">
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2"
                        >
                          <span className="text-primary/60 mt-1.5 flex-shrink-0">•</span>
                          <span>{highlightKeywords(resp)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
