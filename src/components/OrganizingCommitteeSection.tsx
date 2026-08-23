import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CommitteeMember {
  name: string;
  affiliation: string;
}

interface CommitteeCategory {
  title: string;
  members: CommitteeMember[];
}

const organizingCommitteeData: CommitteeCategory[] = [
  {
    title: "Organizing Committee – English",
    members: [
      { name: "Dr S. Rema Devi", affiliation: "KARE" },
      { name: "Dr K. Gurusamy", affiliation: "KARE" },
      { name: "Dr A. Hariharasundan", affiliation: "KARE" },
      { name: "Dr C. Jothi", affiliation: "KARE" },
      { name: "Dr E. V. Ramkumar", affiliation: "KARE" },
      { name: "Dr P. Pandia Rajammal", affiliation: "KARE" },
      { name: "Dr B. R. Aravind", affiliation: "KARE" },
      { name: "Dr C. Sangeetha", affiliation: "KARE" },
      { name: "Ms. S. Hebsiba", affiliation: "KARE" },
      { name: "Ms. S. Banupriya", affiliation: "KARE" },
      { name: "Ms. Brindha", affiliation: "KARE" },
      { name: "Ms. B. Ahmed Anisha Fathima", affiliation: "KARE" },
      { name: "Mr. N. Devadhas Prabu", affiliation: "KARE" },
      { name: "Ms. S. Lincy Kiruba", affiliation: "KARE" },
      { name: "Ms. P. Esabella", affiliation: "KARE" },
      { name: "Ms. N. Saraswathi", affiliation: "KARE" },
      { name: "Ms. G. Abirami", affiliation: "KARE" },
      { name: "Ms. A. Leela Thomas", affiliation: "KARE" },
    ],
  },
  {
    title: "Organizing Committee – Visual Communication",
    members: [
      { name: "Dr K. Karpaga Sundaram", affiliation: "KARE" },
      { name: "Ms. A. Kanimozhi", affiliation: "KARE" },
      { name: "Mr. K. Prabakar", affiliation: "KARE" },
      { name: "Mr. N. K. Amaljith", affiliation: "KARE" },
    ],
  },
  {
    title: "Organizing Committee – Catering Science and Hotel Management",
    members: [
      { name: "Dr S. Senthil Kumar", affiliation: "KARE" },
      { name: "Mr. J. Prabhu", affiliation: "KARE" },
      { name: "Mr. R. Mayandi", affiliation: "KARE" },
      { name: "Mr. T. R. Vignesh", affiliation: "KARE" },
    ],
  },
  {
    title: "Organizing Committee – Education",
    members: [
      { name: "Dr K. Karthigadevi", affiliation: "KARE" },
      { name: "Dr D. Vanitha", affiliation: "KARE" },
      { name: "Dr S. Thangarasu", affiliation: "KARE" },
      { name: "Ms. K. Umamaheswari", affiliation: "KARE" },
    ],
  },
];

export function OrganizingCommitteeSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
          Organizing Committee of ICEPHSS'25
        </h2>
        <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
          Meet Our Esteemed Organizing Committee Members
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {organizingCommitteeData.map((category, index) => (
            <Card key={index} className="bg-card border-border shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold text-card-foreground border-b pb-4 mb-4">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {category.members.map((member, memberIndex) => (
                    <li key={memberIndex} className="flex items-center space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-medium text-sm">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-medium text-card-foreground">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.affiliation}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}