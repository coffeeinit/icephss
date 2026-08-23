import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

interface SpeakerMember {
  name: string;
  affiliation: string;
  image: string; // Path to the member's image
}

interface SpeakerCategory {
  title: string;
  members: SpeakerMember[];
}

const speakersData: SpeakerCategory[] = [
  {
    title: "Keynote Speakers of ICEPHSS'25",
    members: [
      { name: "Dr Ali Sorayyaei Azar", affiliation: "Senior Lecturer, Department of Language and Literacy Education, University of Malaya, Malaysia", image: "/placeholder.svg" },
      { name: "Dr Chahra Beloufa", affiliation: "Faculty of Language Studies, Department of Language Studies, Arab Open University, Saudi Arabia", image: "/placeholder.svg" },
      { name: "Dr T. Marx", affiliation: "Professor, Department of English, Pondicherry University, Pondicherry", image: "/placeholder.svg" },
      { name: "Dr Jasmine Jose", affiliation: "Assistant Professor, Department of English, Nirmala College, Muvattupuzha (Autonomous), Kerala", image: "/placeholder.svg" },
      { name: "Dr J. John Sekar", affiliation: "Former Associate Professor & Head, Department of English, The American College, Madurai", image: "/placeholder.svg" },
    ],
  },
  {
    title: "Advisory Committee of ICEPHSS'25",
    members: [
      { name: "Dr Ali Sorayyaei Azar", affiliation: "University of Malaya, Malaysia", image: "/placeholder.svg" },
      { name: "Dr Chahra Beloufa", affiliation: "Arab Open University, Saudi Arabia", image: "/placeholder.svg" },
      { name: "Dr Nishad Nawaz", affiliation: "Kingdom University, Bahrain", image: "/placeholder.svg" },
      { name: "Dr Sathyaraj Venkatesan", affiliation: "NIT, Trichy", image: "/placeholder.svg" },
      { name: "Dr G. Bhuvaneswari", affiliation: "VIT, Chennai", image: "/placeholder.svg" },
      { name: "Dr S. Vijayakumar", affiliation: "B.S. Abdur Rahman Crescent Institute of Science & Technology, Chennai", image: "/placeholder.svg" },
      { name: "Dr Janaki Bojiah", affiliation: "Thaigarajar School of Management, Madurai", image: "/placeholder.svg" },
      { name: "Dr C. Govindaraj", affiliation: "Periyar University, Salem", image: "/placeholder.svg" },
      { name: "Dr K. Nagamani", affiliation: "SRM, Chennai", image: "/placeholder.svg" },
      { name: "Dr R. Manimozhi", affiliation: "A.D.M. College for Women (Autonomous), Nagapattinam", image: "/placeholder.svg" },
      { name: "Dr Shubhra Jamwal", affiliation: "Govt. College of Education, Jammu", image: "/placeholder.svg" },
      { name: "Dr J. Sobhana Devi", affiliation: "SFR College, Sivakasi", image: "/placeholder.svg" },
      { name: "Dr T. S. Varadharajan", affiliation: "Thaigarajar College (Autonomous), Madurai", image: "/placeholder.svg" },
      { name: "Dr P. Jayakumar", affiliation: "St. Joseph’s College of Engineering, Chennai", image: "/placeholder.svg" },
      { name: "Dr G. Saravana Prabu", affiliation: "The Tamilnadu Dr. Ambedkar Law University, Chennai", image: "/placeholder.svg" },
      { name: "Dr K. Rajesh", affiliation: "Sri Sai Ram Engineering College, Chennai", image: "/placeholder.svg" },
      { name: "Dr Maanini Jayal", affiliation: "St. Francis de Sales College (Autonomous), Bangalore", image: "/placeholder.svg" },
      { name: "Dr Pradeepa", affiliation: "PSGR Krishnammal College for Women, Coimbatore", image: "/placeholder.svg" },
    ],
  },
];

export function SpeakersSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {speakersData.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-16 last:mb-0">
            <h2 className="text-4xl font-bold text-center mb-8 text-foreground">
              {category.title}
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              {category.title.includes("Keynote") ? "Meet Our Keynote Speakers of The Conference" : "Meet Our Esteemed Advisory Committee Members"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {category.members.map((member, memberIndex) => (
                <Card key={memberIndex} className="bg-card border-border shadow-md hover:shadow-lg transition-shadow flex flex-col items-center text-center p-6">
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
        ))}
      </div>
    </section>
  );
}