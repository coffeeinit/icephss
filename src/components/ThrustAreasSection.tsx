import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ThrustArea {
  title: string;
  topics: string[];
}

const thrustAreasData: ThrustArea[] = [
  {
    title: "Digital Humanities",
    topics: [
      "Digital Humanities and Technology Integration",
      "Humanities in the Digital Age",
      "Artificial Intelligence and Society",
      "E-learning and Virtual Reality in Education",
      "Digital Storytelling and Media",
    ],
  },
  {
    title: "Globalization",
    topics: [
      "Social and Cultural Transformations",
      "Globalization and Cultural Identity",
      "Media and Communication in a Changing World",
      "Migration and Diaspora Studies",
      "Ecological Preservation and Sustainability",
    ],
  },
  {
    title: "Education",
    topics: [
      "Education, Pedagogy, and Curriculum Development",
      "Innovative Pedagogical Practices",
      "Role of Humanities in STEM Education",
      "Blended and Online Learning",
      "Equity, Diversity, and Inclusion in Education",
    ],
  },
  {
    title: "Socioeconomic",
    topics: [
      "Socioeconomic and Political Dynamics",
      "Politics and Governance in the 21st Century",
      "Economic Inequality and Social Justice",
      "Human Rights and Social Policy",
      "Social Entrepreneurship and Sustainable Development",
    ],
  },
  {
    title: "Critical Theories",
    topics: [
      "Critical Theories and Methodologies",
      "Postmodern and Postcolonial Studies",
      "Feminist and Gender Studies",
      "Cultural Studies",
      "Philosophical Thought and Ethics",
    ],
  },
  {
    title: "Literature",
    topics: [
      "Literature and Linguistics",
      "Contemporary Literary Criticism",
      "Linguistic Innovation and Communication",
      "Multilingualism and Language Policy",
      "Translation and Interpretation Studies",
    ],
  },
  {
    title: "History",
    topics: [
      "Historical Perspectives and Heritage Preservation",
      "Reinterpreting Historical Narratives",
      "Heritage Conservation and Cultural Memory",
      "Interdisciplinary Approaches to History",
      "Collective Memory and Identity Formation",
    ],
  },
  {
    title: "Film and Media",
    topics: [
      "Film and Media Studies",
      "Evolving Cinematic Narratives",
      "Globalization of Film and Media",
      "Media Representation and Social Impact",
      "Media Literacy and Critical Consumption",
    ],
  },
  {
    title: "Food Culture",
    topics: [
      "Culinary Arts and Cultural Heritage",
      "Food, Health, and Society",
      "Nutrition and Well-being",
      "Sustainable Food Practices",
    ],
  },
];

export function ThrustAreasSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-8 text-foreground">
          Thrust Areas of ICEPHSS'25
        </h2>
        <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
          Explore the various interdisciplinary themes and topics to be discussed at the conference.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {thrustAreasData.map((area, index) => (
            <Card key={index} className="bg-card border-border shadow-md hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold text-card-foreground border-b pb-4 mb-4">
                  {area.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {area.topics.map((topic, topicIndex) => (
                    <Badge key={topicIndex} variant="secondary" className="text-sm px-3 py-1 font-medium">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}