import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

interface EditorialBoardMember {
  name: string;
  affiliation: string;
  image: string; // Path to the member's image
}

const editorialBoardData: EditorialBoardMember[] = [
  { name: "Dr D. Vinod Kumar", affiliation: "Bharathidasan University, Trichy", image: "/placeholder.svg" },
  { name: "Dr S. Priya", affiliation: "Subbalakshmi Lakshmipathy College of Science, Madurai", image: "/placeholder.svg" },
  { name: "Dr K. Kaviarasu", affiliation: "Vivekananda College, Kanyakumari", image: "/placeholder.svg" },
  { name: "Dr Prashant Mothe", affiliation: "Adarsh Mahavidyalaya Senior College, Maharashtra", image: "/placeholder.svg" },
  { name: "Dr R. S. Regin Silvest", affiliation: "St. John's College of Arts and Science, Kanyakumari", image: "/placeholder.svg" },
  { name: "Dr S. Murugavel", affiliation: "Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology, Chennai", image: "/placeholder.svg" },
  { name: "Dr M. Ponmuthuramalingam", affiliation: "St. Thomas College of Arts and Science, Chennai", image: "/placeholder.svg" },
  { name: "Dr S.P. Veroneka", affiliation: "Hindustan Institute of Technology and Sciences, Chennai", image: "/placeholder.svg" },
  { name: "Dr S. Rema Devi", affiliation: "KARE", image: "/placeholder.svg" },
  { name: "Dr K. Gurusamy", affiliation: "KARE", image: "/placeholder.svg" },
  { name: "Dr A. Hariharasundan", affiliation: "KARE", image: "/placeholder.svg" },
  { name: "Dr C. Jothi", affiliation: "KARE", image: "/placeholder.svg" },
  { name: "Dr E. V. Ramkumar", affiliation: "KARE", image: "/placeholder.svg" },
  { name: "Dr P. Pandia Rajammal", affiliation: "KARE", image: "/placeholder.svg" },
  { name: "Dr B. R. Aravind", affiliation: "KARE", image: "/placeholder.svg" },
];

export function EditorialBoardSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-8 text-foreground">
          Editorial Board of ICEPHSS'25
        </h2>
        <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
          Meet Our Esteemed Editorial Board Members
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {editorialBoardData.map((member, index) => (
            <Card key={index} className="bg-card border-border shadow-md hover:shadow-lg transition-shadow flex flex-col items-center text-center p-6">
              <Image
                src={member.image}
                alt={member.name}
                width={120}
                height={120}
                className="rounded-full object-cover mb-4 border-2 border-primary"
              />
              <CardHeader className="p-0 mb-2">
                <CardTitle className="text-xl font-semibold text-card-foreground">
                  {member.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-muted-foreground text-sm">
                <p>{member.affiliation}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}