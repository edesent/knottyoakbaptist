export type ChurchEvent = {
  title: string;
  when: string;
  dayLabel: string;
  dateLabel?: string;
  description: string;
  contact?: string;
  recurring?: boolean;
  flyer?: string;
  link?: string;
  linkLabel?: string;
  bgIcon?: string;
};

// Placeholder events — wire up to Google Sheets later by replacing `getEvents()`.
// To publish: File → Share → Publish to web → CSV, then fetch + parse here.
export async function getEvents(): Promise<ChurchEvent[]> {
  return [
    {
      title: "Christmas Concert",
      when: "Sunday, December 20 · 6:00 PM",
      dayLabel: "20",
      dateLabel: "Dec",
      description:
        "Come celebrate the birth of our Savior with an evening of Christmas music. Bring the whole family!",
    },
    {
      title: "Christmas Eve Service",
      when: "Thursday, December 24 · 7:00 PM",
      dayLabel: "24",
      dateLabel: "Dec",
      description:
        "Join us as we worship and remember the birth of our Lord Jesus Christ. Everyone is welcome!",
    },
    {
      title: "New Year's Eve Prayer Meeting",
      when: "Thursday, December 31 · 6:00 PM",
      dayLabel: "31",
      dateLabel: "Dec",
      description:
        "Come pray in the new year with us. After we pray together, stay for food, fellowship, and games for the whole family!",
    },
    {
      title: "Men's Bible Study",
      when: "Tuesdays · 6:30 PM",
      dayLabel: "Tue",
      description:
        "All men are welcome to join our weekly Bible study, a time for the Word, prayer, and fellowship.",
      contact: "Pastor Justin · (401) 212-7233",
      recurring: true,
      bgIcon: "📖",
    },
    {
      title: "Ladies Bible Study",
      when: "Tuesdays · 6:30 PM",
      dayLabel: "Tue",
      description:
        "All ladies are welcome. We open the Bible, pray, and spend time together. Come as you are.",
      contact: "Crystal Martin · (401) 226-5856",
      recurring: true,
      bgIcon: "🌷",
    },
  ];
}
