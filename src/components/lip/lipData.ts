import { COUNTRY_CODES } from "@/data/countryCodes";

import heroOverviewImg from "@/assets/lip/lip-hero-overview.jpg";
import heroLectureImg from "@/assets/lip/lip-hero-lecture.jpg";
import heroRegistrationImg from "@/assets/gilp-gallery-11.jpg";
import heroWhoAttendsImg from "@/assets/lip/lip-hero-who-attends.jpg";
import heroDetailsImg from "@/assets/lip/lip-hero-details.jpg";
import heroTestimonialsImg from "@/assets/gilp_cohort_1.jpg";
import windowRoomImg from "@/assets/lip/lip-window-room.jpg";
import peerGroupImg from "@/assets/lip/lip-peer-group.jpg";

import cambridgeChapelImg from "@/assets/cambridge_7.jpg";
import cambridgeCourtyardImg from "@/assets/cohort_building.jpg";
import cambridgeSkylineImg from "@/assets/cambridge.jpg";
import classroomDiscussionImg from "@/assets/glip_final_classroom.jpg";
import dayThreeWorkshopImg from "@/assets/gilp_day03_classroom.jpg";
import day01ArrivalImg from "@/assets/gilp_day01_arrival.jpg";
import guyDozaImg from "@/assets/gilp_guy_doza_session.jpg";
import day04LordsImg from "@/assets/gilp_day04_lords.jpg";
import day05DinnerImg from "@/assets/gilp_day05_dinner.jpg";
import notebookActionImg from "@/assets/gilp_welcome_pack_table.jpg";
import quoteParticipantImg from "@/assets/people/tendai_nzonzo.jpg";

import facultyJaideepImg from "@/assets/faculty-jaideep.jpg";
import facultyLionelImg from "@/assets/faculty-lionel.jpg";
import facultyRaghavendraImg from "@/assets/faculty-raghavendra.jpg";
import facultyEdenImg from "@/assets/faculty-eden.jpg";
import facultyShashaImg from "@/assets/faculty-shasha.jpg";

export type LipTabId =
  | "overview"
  | "learning"
  | "who-attends"
  | "faculty"
  | "details"
  | "testimonials"
  | "registration";

export const LIP_TABS: { id: LipTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "learning", label: "Learning" },
  { id: "who-attends", label: "Who attends" },
  { id: "faculty", label: "Faculty and speakers" },
  { id: "details", label: "Programme details" },
  { id: "testimonials", label: "Testimonials" },
  { id: "registration", label: "Registration" },
];

export const LIP_IMAGES = {
  heroOverview: heroOverviewImg,
  heroLecture: heroLectureImg,
  heroRegistration: heroRegistrationImg,
  heroWhoAttends: heroWhoAttendsImg,
  heroFaculty: cambridgeCourtyardImg,
  heroDetails: heroDetailsImg,
  heroTestimonials: heroTestimonialsImg,
  heroLearning: dayThreeWorkshopImg,
  cambridgeChapel: cambridgeChapelImg,
  cambridgeSkyline: cambridgeSkylineImg,
  windowRoom: windowRoomImg,
  peerGroup: peerGroupImg,
  quoteParticipant: quoteParticipantImg,
  classroomDiscussion: classroomDiscussionImg,
  dayThreeWorkshop: dayThreeWorkshopImg,
  notebookAction: notebookActionImg,
};

export const LIP_COUNTRIES: string[] = [
  ...Array.from(new Set(COUNTRY_CODES.map((c) => c.country))).sort((a, b) => a.localeCompare(b)),
  "Other",
];

export const OVERVIEW_PILLARS = [
  {
    title: "Find your next growth opportunity",
    description:
      "Challenge assumptions, understand customer needs and develop resource-efficient business models.",
  },
  {
    title: "Make better technology decisions",
    description:
      "Evaluate focused AI opportunities, investment priorities and responsible implementation.",
  },
  {
    title: "Lead innovation into action",
    description:
      "Strengthen strategic judgement, stakeholder influence and the path from experimentation to scale.",
  },
];

export const GILP_STATS = [
  { value: "45", label: "Senior leaders" },
  { value: "10+", label: "Countries represented" },
  { value: "2", label: "Completed cohorts" },
];

export const LEARNING_PILLARS = [
  {
    title: "Evidence-based insights",
    description: "Draw on the latest research in frugal innovation, AI, strategy and leadership.",
  },
  {
    title: "Application to your context",
    description: "Work on a challenge from your own organisation with faculty and peer feedback.",
  },
  {
    title: "Diverse perspectives",
    description:
      "Learn from business, policy and industry leaders with deep emerging-market experience.",
  },
];

export const INTEGRATED_THEMES = [
  {
    number: "01",
    title: "Leading through complexity",
    description: "Understand global forces shaping business, markets and society.",
  },
  {
    number: "02",
    title: "Frugal innovation & new business models",
    description:
      "Identify opportunities, challenge assumptions and design resource-efficient solutions.",
  },
  {
    number: "03",
    title: "Frugal AI & digital transformation",
    description:
      "Explore practical applications of AI that create measurable value without unnecessary complexity.",
  },
  {
    number: "04",
    title: "Strategy, finance & governance",
    description: "Make disciplined investment decisions and build organisational resilience.",
  },
  {
    number: "05",
    title: "Customer-centric innovation & global growth",
    description:
      "Develop offerings and business models that can scale across markets and income levels.",
  },
  {
    number: "06",
    title: "Leadership communication & change",
    description:
      "Strengthen influence, stakeholder engagement and the ability to mobilise people behind change.",
  },
];

export const FIVE_DAY_JOURNEY = [
  {
    day: "DAY 01",
    title: "Step outside the everyday.",
    description:
      "Arrive in Cambridge, connect deeply, and begin an immersive leadership journey.",
    topics: ["Leadership", "Perspective", "Peer Learning"],
    image: day01ArrivalImg,
    alt: "Delegates arriving and connecting in Cambridge",
  },
  {
    day: "DAY 02",
    title: "Understand the forces reshaping leadership.",
    description:
      "Explore the forces reshaping leadership through technology, economics, innovation and debate.",
    topics: ["AI", "Economics", "Innovation"],
    image: guyDozaImg,
    alt: "Interactive session on technology, economics and innovation",
  },
  {
    day: "DAY 03",
    title: "Governance. Strategy. Brand.",
    description:
      "Dive into governance, strategy and branding through practical frameworks and reflection.",
    topics: ["Governance", "Strategy", "Branding"],
    image: dayThreeWorkshopImg,
    alt: "Executive classroom session on governance, strategy and branding",
  },
  {
    day: "DAY 04",
    title: "Beyond classroom teaching.",
    description:
      "Experience leadership beyond campus through sport, policy, communication and shared insight.",
    topics: ["Sport", "Policy", "Communication"],
    image: day04LordsImg,
    alt: "Delegates visiting Lord's Cricket Ground",
  },
  {
    day: "DAY 05",
    title: "From leadership to global opportunity.",
    description:
      "Translate learning into global opportunity, wellbeing, innovation and lasting impact.",
    topics: ["Wellbeing", "Innovation", "Global Impact"],
    image: day05DinnerImg,
    alt: "Closing formal dinner in Cambridge",
  },
];

export const HOW_YOU_LEARN = [
  {
    title: "Interactive faculty sessions",
    description: "Cutting-edge research and real-world examples.",
  },
  {
    title: "Your own organisation's challenge",
    description: "Apply frameworks to a live business issue.",
  },
  {
    title: "Peer learning",
    description: "Facilitated discussion with a diverse cohort.",
  },
  {
    title: "External perspectives",
    description: "Engage with leaders from business, government and other sectors.",
  },
  {
    title: "Reflection and action planning",
    description: "Translate learning into a 90-day plan.",
  },
];

export const LEARNING_FACULTY = [
  {
    name: "Professor Jaideep Prabhu",
    role: "Programme Director",
    institution: "Cambridge Judge Business School",
    image: facultyJaideepImg,
  },
  {
    name: "Professor Lionel Paolella",
    role: "Strategy and organisations",
    institution: "",
    image: facultyLionelImg,
  },
  {
    name: "Professor Raghavendra Rau",
    role: "Corporate finance",
    institution: "",
    image: facultyRaghavendraImg,
  },
  {
    name: "Professor Eden Yin",
    role: "Strategy and innovation",
    institution: "",
    image: facultyEdenImg,
  },
  {
    name: "Professor Shasha Lu",
    role: "Marketing and customer behaviour",
    institution: "",
    image: facultyShashaImg,
  },
];

export const WHO_ATTENDS_ROLES = [
  {
    title: "CEOs & senior executives",
    description:
      "Leaders responsible for organisational performance, growth and long-term strategy in complex markets.",
  },
  {
    title: "Founders & scaling entrepreneurs",
    description:
      "Entrepreneurs building and scaling innovative businesses with ambition for significant market impact.",
  },
  {
    title: "Family-business leaders",
    description:
      "Next-generation and existing family-business leaders driving modernisation, growth and lasting impact.",
  },
  {
    title: "Innovation & strategy leaders",
    description:
      "Leaders setting innovation agendas, exploring new business models and driving strategic change.",
  },
  {
    title: "Digital transformation decision-makers",
    description:
      "Executives leading digital, data or technology transformation across business units or institutions.",
  },
  {
    title: "High-potential institutional leaders",
    description:
      "Senior leaders in government, development, healthcare, education and social enterprises driving large-scale positive change.",
  },
];

export const SHARED_MINDSET = [
  {
    title: "Responsibility for strategic decisions",
    description: "They lead teams, businesses or institutions and are accountable for results.",
  },
  {
    title: "A live business or institutional challenge",
    description: "They are working on real growth, innovation or transformation priorities.",
  },
  {
    title: "Interest in practical AI and frugal innovation",
    description:
      "They want to understand how to apply new ideas and technologies in their context.",
  },
  {
    title: "Ambition to scale across markets",
    description:
      "They are looking to expand impact, enter new markets or unlock new sources of growth.",
  },
  {
    title: "Openness to peer learning and global perspectives",
    description:
      "They value learning from diverse peers and are open to new ideas, experiences and ways of thinking.",
  },
];

export const FIT_CRITERIA = [
  {
    title: "You lead a team, business or strategic function",
    description: "You have significant responsibility for people, performance or impact.",
  },
  {
    title: "You are navigating growth, innovation or transformation",
    description: "You are working on a live business or institutional challenge.",
  },
  {
    title: "You want ideas that can be applied in your context",
    description:
      "You are looking for practical insights, not just theory, that can be adapted to your market and realities.",
  },
  {
    title: "You value learning with experienced peers",
    description:
      "You want to learn from and with a diverse group of senior leaders from across sectors and countries.",
  },
  {
    title: "You are ready to turn insight into action",
    description:
      "You are committed to applying what you learn to create real impact in your organisation or broader ecosystem.",
  },
];

export const FACULTY_PILLARS = [
  {
    title: "Research with relevance",
    description:
      "Examine ideas that speak to growth, customer value and innovation under constraints.",
  },
  {
    title: "Dialogue with practitioners",
    description:
      "Explore how business leaders turn decisions into action across different operating environments.",
  },
  {
    title: "Your challenge in the room",
    description:
      "Use discussion and reflection to question assumptions and sharpen your next steps.",
  },
];

export const PREVIOUS_GILP_CONTRIBUTORS = [
  { name: "Lionel Paolella", topic: "Strategy and organisations" },
  { name: "Eden Yin", topic: "Marketing and brand strategy" },
  { name: "Elizabeth Osta", topic: "Frugal AI" },
  { name: "Guy Doza", topic: "Communication and influence" },
];

export const PROGRAMME_SPECS = [
  { label: "Format", value: "Proposed five-day, in-person programme" },
  { label: "Location", value: "Cambridge, UK" },
  { label: "Next cohort", value: "Proposed 2027 · Dates to be announced" },
  { label: "Programme Director", value: "Professor Jaideep Prabhu" },
  { label: "Programme fee", value: "To be announced" },
];

export const PARTICIPATION_FAQS = [
  {
    question: "What will the fee include?",
    answer:
      "Tuition, accommodation, meals and other inclusions will be itemised when the fee is announced.",
  },
  {
    question: "What about travel and accommodation?",
    answer:
      "Arrival guidance and accommodation information will be shared with the confirmed programme details.",
  },
  {
    question: "Will I receive a certificate?",
    answer:
      "Certificate arrangements and the issuing organisation will be stated before enrolment opens.",
  },
  {
    question: "How do I apply?",
    answer:
      "Register your interest now. GEL will share the application process when dates and arrangements are confirmed.",
  },
];

const WEB_APP_URL =
  "https://script.google.com/a/macros/globaledulab.com/s/AKfycbwFWaaFqS7pIyVDntxvE7aBjmbk3T3VdSnURITnYyiSsJAydbx-_dIIo77MPuIvk2MMbg/exec";

export interface LipInterestPayload {
  fullName: string;
  email: string;
  phoneCode?: string;
  phone?: string;
  organisation: string;
  role: string;
  country: string;
  challenge?: string;
  wantsDiscussion?: boolean;
  sourceTab: string;
}

const ADMIN_NOTIFICATION_EMAILS = [
  "admin@globaledulab.com",
  "Suyash@globaledulab.com",
  "akshay@globaledulab.com",
  "khushboo@globaledulab.com",
];

/**
 * Submits a Leading Innovation Programme registration-of-interest enquiry
 * to the existing GEL Apps Script endpoint.
 */
export async function submitLipInterest(payload: LipInterestPayload): Promise<void> {
  const nameParts = payload.fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || payload.fullName.trim();
  const lastName = nameParts.slice(1).join(" ") || "-";

  const response = await fetch(WEB_APP_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      formType: "ApplyNow",
      fullName: payload.fullName.trim(),
      firstName,
      lastName,
      email: payload.email.trim(),
      phoneCode: payload.phoneCode?.trim() || "",
      phone: payload.phone?.trim() || "",
      organisation: payload.organisation.trim(),
      designation: payload.role.trim(),
      country: payload.country.trim(),
      challenge: payload.challenge?.trim() || "",
      wantsDiscussion: Boolean(payload.wantsDiscussion),
      programmes: ["Leading Innovation Programme (LIP)"],
      programmeName: "Leading Innovation Programme (LIP)",
      programmeDates: "1–5 June 2027",
      programmeLocation: "Cambridge, UK",
      sendConfirmationEmail: true,
      notifyEmails: ADMIN_NOTIFICATION_EMAILS,
      message: [
        `Country: ${payload.country}`,
        payload.challenge ? `Challenge: ${payload.challenge}` : "",
        payload.wantsDiscussion ? "Requested 1:1 discussion about programme fit." : "",
      ]
        .filter(Boolean)
        .join(" | "),
      sourcePage: `Leading Innovation Programme (${payload.sourceTab})`,
    }),
  });

  if (!response.ok) {
    throw new Error("Submission failed");
  }
  const result = await response.json();
  if (result.result !== "success") {
    throw new Error("Submission failed");
  }
}
